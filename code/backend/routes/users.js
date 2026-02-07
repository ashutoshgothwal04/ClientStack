const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect } = require('../middleware/auth');

// Get User Profile
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.status(200).json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Add Bookmark
router.post('/:id/bookmarks', protect, async (req, res) => {
  try {
    const { propertyId } = req.body;

    let user = await User.findById(req.user.id);

    if (user.bookmarks.includes(propertyId)) {
      return res.status(400).json({ success: false, message: 'Already bookmarked' });
    }

    user.bookmarks.push(propertyId);
    await user.save();

    res.status(200).json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Remove Bookmark
router.delete('/:id/bookmarks/:propertyId', protect, async (req, res) => {
  try {
    let user = await User.findById(req.user.id);

    user.bookmarks = user.bookmarks.filter((bookmark) => bookmark.toString() !== req.params.propertyId);
    await user.save();

    res.status(200).json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
