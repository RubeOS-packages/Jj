import { GoogleGenAI } from "@google/genai";
import { Coordinates, PlaceResult } from '../types';

// Initialize Gemini Client
// NOTE: The API key must be available in process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const searchNearbyPlaces = async (
  query: string, 
  location?: Coordinates
): Promise<PlaceResult[]> => {
  try {
    const model = 'gemini-2.5-flash';
    
    // Configure tools
    const tools = [{ googleMaps: {} }];
    
    // Configure retrieval config if location is available
    const toolConfig = location ? {
      retrievalConfig: {
        latLng: {
          latitude: location.latitude,
          longitude: location.longitude
        }
      }
    } : undefined;

    const contents = location 
      ? `Find ${query} near my current location.`
      : `Find ${query}.`;

    const response = await ai.models.generateContent({
      model,
      contents,
      config: {
        tools,
        toolConfig,
        systemInstruction: "You are a helpful assistant that finds places using Google Maps. Always ensure you trigger the googleMaps tool to find real results.",
      },
    });

    const candidates = response.candidates;
    if (!candidates || candidates.length === 0) {
      return [];
    }

    const groundingChunks = candidates[0].groundingMetadata?.groundingChunks;
    if (!groundingChunks) {
      return [];
    }

    // Extract map results
    const places: PlaceResult[] = [];

    groundingChunks.forEach(chunk => {
      if (chunk.web?.uri && chunk.web?.title) {
         places.push({
            title: chunk.web.title,
            uri: chunk.web.uri
         });
      }
      // Often maps grounding returns specific map chunks, but sometimes they are strictly inside web chunks depending on the query type
      // We inspect the specific structure for maps grounding if available (less documented in the provided guide but safe to check generic structure)
      // Based on guidelines: "This includes groundingChunks.maps.uri..."
      // @ts-ignore - dynamic check for maps property which might exist on specific response types
      if (chunk.maps) {
         // @ts-ignore
         const mapData = chunk.maps;
         if (mapData.uri && mapData.title) {
            places.push({
               title: mapData.title,
               uri: mapData.uri,
            });
         }
      }
    });

    // Deduplicate based on URI
    const uniquePlaces = places.filter((place, index, self) =>
      index === self.findIndex((t) => (
        t.uri === place.uri
      ))
    );

    return uniquePlaces;

  } catch (error) {
    console.error("Gemini Search Error:", error);
    throw error;
  }
};