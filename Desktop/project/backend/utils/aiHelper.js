const { GoogleGenerativeAI } = require("@google/generative-ai");

const generateAnswer = async (question, documentTexts) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error('GEMINI_API_KEY environment variable is not set');
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const combinedText = documentTexts
      .map((doc) => `Document: ${doc.name}\n${doc.text}`)
      .join('\n\n---\n\n');
      
    const systemPrompt = `You are a helpful assistant that answers questions based on provided documents. 
Always base your answers strictly on the document content. 
If the answer is not found in the documents, say "I couldn't find relevant information in the provided documents."
When answering, be specific about which document(s) contain the information.`;

    const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

    const prompt = `${systemPrompt}\n\nBased on the following documents, please answer this question: ${question}\n\n${combinedText}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return text;
  } catch (error) {
    console.error('Gemini API error:', error);
    throw new Error(`Gemini API error: ${error.message}`);
  }
};

const findRelevantExcerpts = (documentTexts, question, answer) => {
  const references = [];
  const questionKeywords = question.toLowerCase().split(/\s+/);

  documentTexts.forEach((doc) => {
    const text = doc.text.toLowerCase();
    let relevanceScore = 0;

    // Calculate relevance score based on keyword matches
    questionKeywords.forEach((keyword) => {
      const regex = new RegExp(keyword, 'gi');
      const matches = text.match(regex);
      if (matches) {
        relevanceScore += matches.length;
      }
    });

    if (relevanceScore > 0) {
      // Find relevant excerpt
      const textLower = doc.text.toLowerCase();
      let startIdx = 0;
      let maxScore = 0;

      for (let i = 0; i < textLower.length - 200; i++) {
        const excerpt = textLower.substring(i, i + 200);
        let score = 0;
        questionKeywords.forEach((keyword) => {
          if (excerpt.includes(keyword)) score++;
        });
        if (score > maxScore) {
          maxScore = score;
          startIdx = i;
        }
      }

      const excerpt = doc.text.substring(startIdx, startIdx + 250).trim();

      references.push({
        documentName: doc.name,
        excerpt: excerpt,
        relevanceScore: relevanceScore
      });
    }
  });

  // Sort by relevance and return top 3
  return references.sort((a, b) => b.relevanceScore - a.relevanceScore).slice(0, 3);
};

module.exports = { generateAnswer, findRelevantExcerpts };
