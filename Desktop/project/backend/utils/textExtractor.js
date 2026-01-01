const pdfParse = require('pdf-parse');
const fs = require('fs').promises;

const extractTextFromFile = async (filePath, fileType) => {
  try {
    if (fileType === 'text') {
      const content = await fs.readFile(filePath, 'utf-8');
      return content;
    } else if (fileType === 'pdf') {
      const dataBuffer = await fs.readFile(filePath);
      const data = await pdfParse(dataBuffer);
      return data.text;
    }
  } catch (error) {
    throw new Error(`Text extraction failed: ${error.message}`);
  }
};

module.exports = { extractTextFromFile };
