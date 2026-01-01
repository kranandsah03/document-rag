const express = require('express');
const {
  askQuestion,
  getQueryHistory,
  getQueryById,
  deleteQuery
} = require('../controllers/queryController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/ask', authMiddleware, askQuestion);
router.get('/history', authMiddleware, getQueryHistory);
router.get('/:queryId', authMiddleware, getQueryById);
router.delete('/:queryId', authMiddleware, deleteQuery);

module.exports = router;
