import React, { useState, useEffect } from 'react';
import { searchNearbyPlaces } from '../services/geminiService';
import { PlaceResult, Coordinates } from '../types';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const SearchOverlay: React.FC<SearchOverlayProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<PlaceResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [location, setLocation] = useState<Coordinates | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        (err) => {
          console.warn("Geolocation denied or failed", err);
        }
      );
    }
  }, [isOpen]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setError(null);
    setResults([]);

    try {
      const places = await searchNearbyPlaces(query, location);
      setResults(places);
      if (places.length === 0) {
         setError("No results found. Try a different term.");
      }
    } catch (err) {
      setError("Failed to search. Please check your connection.");
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex justify-between items-center p-6 border-b border-white/10">
        <h2 className="text-xl font-light text-white tracking-wider">SEARCH AROUND</h2>
        <button 
          onClick={onClose}
          className="text-white/60 hover:text-white transition-colors p-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      </div>

      {/* Search Input */}
      <div className="p-6">
        <form onSubmit={handleSearch} className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Find restaurants, cafes..."
            className="w-full bg-transparent border-b-2 border-white/20 py-4 text-2xl text-white placeholder-white/30 focus:outline-none focus:border-white transition-colors font-light"
            autoFocus
          />
          <button 
            type="submit" 
            disabled={isLoading}
            className="absolute right-0 top-4 text-white/80 hover:text-white disabled:opacity-50"
          >
            {isLoading ? (
               <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            )}
          </button>
        </form>
      </div>

      {/* Results */}
      <div className="flex-1 overflow-y-auto p-6 no-scrollbar">
        {error && <div className="text-red-400 text-sm font-mono mt-4">{error}</div>}
        
        <div className="space-y-4">
          {results.map((place, idx) => (
            <a 
              key={idx} 
              href={place.uri} 
              target="_blank" 
              rel="noopener noreferrer"
              className="block group"
            >
              <div className="border border-white/10 p-4 rounded-lg hover:bg-white/5 transition-all">
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-medium text-white group-hover:text-indigo-300 transition-colors">{place.title}</h3>
                  <svg className="w-4 h-4 text-white/30 group-hover:text-white transform group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                </div>
                <p className="text-xs text-white/50 mt-2 font-mono truncate">{place.uri}</p>
              </div>
            </a>
          ))}
        </div>
        
        {results.length === 0 && !isLoading && !error && (
          <div className="flex flex-col items-center justify-center h-40 text-white/20">
            <p className="font-light">Enter a query to start searching</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchOverlay;