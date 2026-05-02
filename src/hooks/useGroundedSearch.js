import { useState } from 'react';
import { genAI } from '../lib/gemini';

export default function useGroundedSearch() {
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const searchFact = async (query) => {
    setIsLoading(true);
    setError(null);
    try {
      const model = genAI.getGenerativeModel(
        {
          model: "gemini-2.5-flash",
          tools: [
            {
              google_search: {}
            }
          ],
          safetySettings: [
            { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
            { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
            { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
            { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
          ],
          systemInstruction: "You are a neutral election fact checker for Indian elections. Only report verified public information from ECI affidavits, official government records, and credible news sources. Never express opinions. Always cite sources. Respond strictly in JSON format. The JSON should be an array of objects, where each object has three keys: 'claim' (the reported claim), 'evidence' (what public records show), and 'source' (the source URL or citation)."
        }
      );

      // We explicitly ask for JSON output
      const result = await model.generateContent({
        contents: [{ role: "user", parts: [{ text: query }] }],
      });

      const responseText = result.response.text();

      try {
        // The response may be wrapped in ```json ... ``` fences
        const jsonMatch = responseText.match(/```json\s*([\s\S]*?)```/);
        const jsonString = jsonMatch ? jsonMatch[1].trim() : responseText.trim();
        const parsedResults = JSON.parse(jsonString);
        setResults(Array.isArray(parsedResults) ? parsedResults : [parsedResults]);
      } catch (parseError) {
        console.error("Failed to parse JSON response:", parseError);
        console.error("Raw response:", responseText);
        setError("Failed to parse the fact checker response. Please try again.");
      }
    } catch (err) {
      console.error("Error in useGroundedSearch:", err);
      setError(err.message || "An error occurred while fetching facts.");
    } finally {
      setIsLoading(false);
    }
  };

  const clearResults = () => {
    setResults([]);
    setError(null);
  };

  return { results, isLoading, error, searchFact, clearResults };
}
