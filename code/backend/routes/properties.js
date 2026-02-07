const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Property = require('../models/Property');
const { protect, authorize } = require('../middleware/auth');

// Get All Properties with Filters
router.get('/', async (req, res) => {
  try {
    const {
      city,
      propertyType,
      minPrice,
      maxPrice,
      bedrooms,
      amenities,
      search,
      page = 1,
      limit = 12,
    } = req.query;

    let filter = { isActive: true };

    if (city) filter['location.city'] = { $regex: city, $options: 'i' };
    if (propertyType) filter.propertyType = propertyType;
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = parseInt(minPrice);
      if (maxPrice) filter.price.$lte = parseInt(maxPrice);
    }
    if (bedrooms) filter.bedrooms = parseInt(bedrooms);
    if (amenities) {
      filter.amenities = { $in: amenities.split(',') };
    }
    if (search) {
      filter.$text = { $search: search };
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const properties = await Property.find(filter)
      .populate('owner', 'name email phoneNumber')
      .limit(parseInt(limit))
      .skip(skip)
      .sort({ createdAt: -1 });

    const total = await Property.countDocuments(filter);

    res.status(200).json({
      success: true,
      count: properties.length,
      total,
      pages: Math.ceil(total / parseInt(limit)),
      data: properties,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get Single Property
router.get('/:id', async (req, res) => {
  try {
    const property = await Property.findById(req.params.id)
      .populate('owner', 'name email phoneNumber address')
      .populate('reviews.user', 'name profileImage');

    if (!property) {
      return res.status(404).json({ success: false, message: 'Property not found' });
    }

    res.status(200).json({ success: true, data: property });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Create Property (Owner Only)
router.post(
  '/',
  protect,
  authorize('owner', 'admin'),
  [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('description').trim().notEmpty().withMessage('Description is required'),
    body('propertyType').isIn(['apartment', 'house', 'room', 'villa', 'studio', 'cottage']),
    body('price').isInt({ min: 0 }).withMessage('Valid price is required'),
    body('bedrooms').isInt({ min: 1 }).withMessage('Bedrooms must be at least 1'),
    body('bathrooms').isInt({ min: 1 }).withMessage('Bathrooms must be at least 1'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    try {
      const { title, description, propertyType, price, bedrooms, bathrooms, squareFeet, location, amenities } = req.body;

      const property = await Property.create({
        title,
        description,
        propertyType,
        price,
        bedrooms,
        bathrooms,
        squareFeet,
        location,
        amenities: amenities || [],
        owner: req.user.id,
      });

      await property.populate('owner', 'name email');

      res.status(201).json({ success: true, data: property });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
);

// Update Property (Owner Only)
router.put(
  '/:id',
  protect,
  authorize('owner', 'admin'),
  async (req, res) => {
    try {
      let property = await Property.findById(req.params.id);

      if (!property) {
        return res.status(404).json({ success: false, message: 'Property not found' });
      }

      if (property.owner.toString() !== req.user.id && req.user.role !== 'admin') {
        return res.status(403).json({ success: false, message: 'Not authorized to update this property' });
      }

      property = await Property.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      }).populate('owner', 'name email');

      res.status(200).json({ success: true, data: property });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
);

// Delete Property (Owner Only)
router.delete(
  '/:id',
  protect,
  authorize('owner', 'admin'),
  async (req, res) => {
    try {
      const property = await Property.findById(req.params.id);

      if (!property) {
        return res.status(404).json({ success: false, message: 'Property not found' });
      }

      if (property.owner.toString() !== req.user.id && req.user.role !== 'admin') {
        return res.status(403).json({ success: false, message: 'Not authorized to delete this property' });
      }

      await Property.findByIdAndDelete(req.params.id);

      res.status(200).json({ success: true, message: 'Property deleted successfully' });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
);

// Get Properties by Owner
router.get('/owner/:ownerId', async (req, res) => {
  try {
    const properties = await Property.find({ owner: req.params.ownerId, isActive: true });
    res.status(200).json({ success: true, data: properties });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
