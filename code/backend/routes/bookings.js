const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Booking = require('../models/Booking');
const Property = require('../models/Property');
const { protect, authorize } = require('../middleware/auth');

// Get User's Bookings
router.get('/', protect, async (req, res) => {
  try {
    const { role } = req.query;

    let filter = {};
    if (role === 'tenant') {
      filter.tenant = req.user.id;
    } else if (role === 'owner') {
      filter.owner = req.user.id;
    }

    const bookings = await Booking.find(filter)
      .populate('property')
      .populate('tenant', 'name email phoneNumber')
      .populate('owner', 'name email phoneNumber')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, data: bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Create Booking
router.post(
  '/',
  protect,
  [
    body('propertyId').notEmpty().withMessage('Property ID is required'),
    body('checkInDate').isISO8601().withMessage('Valid check-in date is required'),
    body('checkOutDate').isISO8601().withMessage('Valid check-out date is required'),
    body('numberOfGuests').isInt({ min: 1 }).withMessage('Number of guests must be at least 1'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    try {
      const { propertyId, checkInDate, checkOutDate, numberOfGuests } = req.body;

      const property = await Property.findById(propertyId);
      if (!property) {
        return res.status(404).json({ success: false, message: 'Property not found' });
      }

      // Calculate total price
      const checkIn = new Date(checkInDate);
      const checkOut = new Date(checkOutDate);
      const nights = Math.ceil((checkOut - checkIn) / (1000 * 3600 * 24));
      const totalPrice = property.price * nights;

      const booking = await Booking.create({
        property: propertyId,
        tenant: req.user.id,
        owner: property.owner,
        checkInDate,
        checkOutDate,
        numberOfGuests,
        totalPrice,
      });

      await booking.populate('property').populate('tenant', 'name email').populate('owner', 'name email');

      res.status(201).json({ success: true, data: booking });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
);

// Update Booking Status (Owner Only)
router.put(
  '/:id/status',
  protect,
  authorize('owner', 'admin'),
  [body('status').isIn(['confirmed', 'rejected', 'completed', 'cancelled'])],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    try {
      let booking = await Booking.findById(req.params.id);

      if (!booking) {
        return res.status(404).json({ success: false, message: 'Booking not found' });
      }

      if (booking.owner.toString() !== req.user.id && req.user.role !== 'admin') {
        return res.status(403).json({ success: false, message: 'Not authorized to update this booking' });
      }

      booking = await Booking.findByIdAndUpdate(
        req.params.id,
        { status: req.body.status },
        { new: true }
      ).populate('property').populate('tenant', 'name email');

      res.status(200).json({ success: true, data: booking });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
);

// Cancel Booking
router.delete('/:id', protect, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    if (booking.tenant.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to cancel this booking' });
    }

    booking.status = 'cancelled';
    booking.cancellationDate = new Date();
    await booking.save();

    res.status(200).json({ success: true, message: 'Booking cancelled successfully', data: booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
