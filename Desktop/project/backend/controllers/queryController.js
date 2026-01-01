const Query = require('../models/Query');
const Document = require('../models/Document');
const { generateAnswer, findRelevantExcerpts } = require('../utils/aiHelper');

const askQuestion = async (req, res) => {
  try {
    const { question } = req.body;
    const userId = req.userId;

    if (!question || question.trim() === '') {
      return res.status(400).json({ message: 'Question is required' });
    }

    // Get all documents for the user
    const documents = await Document.find({ userId });

    if (documents.length === 0) {
      return res.status(400).json({ message: 'No documents available to search' });
    }

    // Prepare document texts for AI
    const documentTexts = documents.map((doc) => ({
      id: doc._id,
      name: doc.originalFileName,
      text: doc.extractedText
    }));

    // Generate answer using AI
    let answer;
    try {
      answer = await generateAnswer(question, documentTexts);
    } catch (aiError) {
      console.error('AI generation failed:', aiError);
      return res.status(500).json({ 
        message: 'Failed to generate answer from AI',
        error: aiError.message 
      });
    }

    // Find relevant excerpts
    const references = findRelevantExcerpts(documentTexts, question, answer);

    // Create reference objects with document IDs
    const referencesWithIds = references.map((ref) => {
      const doc = documents.find((d) => d.originalFileName === ref.documentName);
      return {
        documentId: doc?._id,
        documentName: ref.documentName,
        excerpt: ref.excerpt,
        relevanceScore: ref.relevanceScore
      };
    });

    // Save query to database
    const query = new Query({
      userId,
      question,
      answer,
      references: referencesWithIds
    });

    await query.save();

    res.status(201).json({
      message: 'Answer generated successfully',
      query: {
        id: query._id,
        question: query.question,
        answer: query.answer,
        references: query.references,
        createdAt: query.createdAt
      }
    });
  } catch (error) {
    console.error('Ask question error:', error);
    res.status(500).json({ message: 'Error generating answer', error: error.message });
  }
};

const getQueryHistory = async (req, res) => {
  try {
    const userId = req.userId;
    const queries = await Query.find({ userId }).sort({ createdAt: -1 });

    res.status(200).json({
      queries,
      total: queries.length
    });
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving query history', error: error.message });
  }
};

const getQueryById = async (req, res) => {
  try {
    const { queryId } = req.params;
    const userId = req.userId;

    const query = await Query.findOne({ _id: queryId, userId });
    if (!query) {
      return res.status(404).json({ message: 'Query not found' });
    }

    res.status(200).json({ query });
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving query', error: error.message });
  }
};

const deleteQuery = async (req, res) => {
  try {
    const { queryId } = req.params;
    const userId = req.userId;

    const query = await Query.findOneAndDelete({ _id: queryId, userId });
    if (!query) {
      return res.status(404).json({ message: 'Query not found' });
    }

    res.status(200).json({ message: 'Query deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting query', error: error.message });
  }
};

module.exports = { askQuestion, getQueryHistory, getQueryById, deleteQuery };
