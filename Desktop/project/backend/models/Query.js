const mongoose = require('mongoose');

const answerSchema = new mongoose.Schema({
  text: String,
  documentId: mongoose.Schema.Types.ObjectId,
  excerptStart: Number,
  excerptEnd: Number
});

const querySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  question: {
    type: String,
    required: true
  },
  answer: {
    type: String,
    required: true
  },
  references: [{
    documentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Document'
    },
    documentName: String,
    excerpt: String,
    relevanceScore: Number
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Query', querySchema);
