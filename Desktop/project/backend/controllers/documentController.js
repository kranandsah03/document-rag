const Document = require('../models/Document');
const { extractTextFromFile } = require('../utils/textExtractor');
const fs = require('fs').promises;

const uploadDocument = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file provided' });
    }

    const userId = req.userId;
    const { originalname, path, mimetype, size } = req.file;

    // Determine file type
    let fileType = 'text';
    if (mimetype === 'application/pdf') {
      fileType = 'pdf';
    }

    // Extract text from file
    let extractedText;
    try {
      extractedText = await extractTextFromFile(path, fileType);
    } catch (error) {
      // Delete uploaded file if extraction fails
      await fs.unlink(path).catch(() => {});
      return res.status(400).json({ 
        message: 'Failed to extract text from document',
        error: error.message 
      });
    }

    // Save document record to database
    const document = new Document({
      userId,
      originalFileName: originalname,
      filePath: path,
      fileType,
      fileSize: size,
      extractedText,
      processingStatus: 'completed',
      processedAt: new Date()
    });

    await document.save();

    res.status(201).json({
      message: 'Document uploaded and processed successfully',
      document: {
        id: document._id,
        originalFileName: document.originalFileName,
        fileType: document.fileType,
        uploadedAt: document.uploadedAt,
        processingStatus: document.processingStatus
      }
    });
  } catch (error) {
    // Clean up uploaded file on error
    if (req.file?.path) {
      await fs.unlink(req.file.path).catch(() => {});
    }
    res.status(500).json({ message: 'Upload error', error: error.message });
  }
};

const getDocuments = async (req, res) => {
  try {
    const userId = req.userId;
    const documents = await Document.find({ userId }).select('-extractedText');
    
    res.status(200).json({
      documents,
      total: documents.length
    });
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving documents', error: error.message });
  }
};

const getDocumentById = async (req, res) => {
  try {
    const { documentId } = req.params;
    const userId = req.userId;

    const document = await Document.findOne({ _id: documentId, userId });
    if (!document) {
      return res.status(404).json({ message: 'Document not found' });
    }

    res.status(200).json({ document });
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving document', error: error.message });
  }
};

const deleteDocument = async (req, res) => {
  try {
    const { documentId } = req.params;
    const userId = req.userId;

    const document = await Document.findOneAndDelete({ _id: documentId, userId });
    if (!document) {
      return res.status(404).json({ message: 'Document not found' });
    }

    // Delete file from filesystem
    await fs.unlink(document.filePath).catch(() => {});

    res.status(200).json({ message: 'Document deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting document', error: error.message });
  }
};

module.exports = { uploadDocument, getDocuments, getDocumentById, deleteDocument };
