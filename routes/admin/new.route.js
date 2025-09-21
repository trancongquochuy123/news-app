const express = require('express');
const router = express.Router();
const newsController = require('../../controllers/admin/new.controller');

// List all news
router.get('/', newsController.index);

// Show create form
router.get('/new', newsController.create);

// Create new news
router.post('/', newsController.store);

// Show edit form
router.get('/:id/edit', newsController.edit);

// Update news
router.put('/:id', newsController.update);

// Delete news
router.delete('/:id', newsController.delete);

module.exports = router;
