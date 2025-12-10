import { useState } from 'react';
import ChatBot from './components/ChatBot';
import { movies } from './data/movies';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Calendar, Film } from 'lucide-react';

function App() {
  const [recommendations, setRecommendations] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  // Simple simulated keyword matching (No API Key needed)
  const handleMoodAnalysis = (moodInput) => {
    setIsSearching(true);
    setRecommendations([]); // clear previous

    setTimeout(() => {
      const lowerInput = moodInput.toLowerCase();

      // Basic filtered logic
      const filtered = movies.filter(movie => {
        return movie.mood.some(m => lowerInput.includes(m.toLowerCase())) ||
          movie.genre.some(g => lowerInput.includes(g.toLowerCase())) ||
          movie.description.toLowerCase().includes(lowerInput);
      });

      // If no matches, return random selection or all
      setRecommendations(filtered.length > 0 ? filtered : movies.slice(0, 3));
      setIsSearching(false);
    }, 1500); // 1.5s delay to simulate "thinking"
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white font-sans selection:bg-purple-500/30 overflow-x-hidden">
      <header className="fixed top-0 left-0 right-0 z-50 p-6 flex justify-between items-center max-w-7xl mx-auto w-full backdrop-blur-sm bg-neutral-950/50 border-b border-white/5">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent cursor-pointer" onClick={() => window.location.reload()}>
          MovieMind AI
        </h1>
        <nav>
          <button className="px-4 py-2 hover:text-purple-400 transition-colors text-sm font-medium">Login</button>
        </nav>
      </header>

      <main className="pt-32 pb-20 px-4 max-w-6xl mx-auto flex flex-col items-center min-h-screen">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] -z-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/40 via-neutral-950 to-neutral-950 blur-3xl opacity-50 pointer-events-none"></div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12 space-y-4"
        >
          <div className="inline-block px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-medium text-purple-300 mb-2">
            ✨ AI-Powered Movie Recommendations
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Your Mood. <br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Our Mission.
            </span>
          </h1>
          <p className="text-lg text-neutral-400 max-w-lg mx-auto leading-relaxed">
            Tell us how you feel. We'll handle the popcorn-worthy picks.
          </p>
        </motion.div>

        <ChatBot onMoodAnalysis={handleMoodAnalysis} />

        {/* Recommendations Section */}
        <div className="w-full mt-16">
          <AnimatePresence>
            {isSearching && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-10"
              >
                <p className="text-purple-400 animate-pulse">Curating your playlist...</p>
              </motion.div>
            )}

            {!isSearching && recommendations.length > 0 && (
              <motion.div
                initial="hidden"
                animate="show"
                variants={{
                  hidden: { opacity: 0 },
                  show: {
                    opacity: 1,
                    transition: {
                      staggerChildren: 0.1
                    }
                  }
                }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {recommendations.map((movie) => (
                  <motion.div
                    key={movie.id}
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      show: { opacity: 1, y: 0 }
                    }}
                    className="group bg-neutral-900 border border-white/10 rounded-2xl overflow-hidden hover:border-purple-500/50 transition-all hover:shadow-2xl hover:shadow-purple-900/20"
                  >
                    <div className="aspect-[2/3] overflow-hidden relative">
                      <img
                        src={movie.image}
                        alt={movie.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          e.target.src = "https://via.placeholder.com/500x750?text=No+Poster";
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent opacity-80" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-xl font-bold mb-1">{movie.title}</h3>
                        <div className="flex gap-2 text-xs text-neutral-300">
                          <span>{movie.year}</span>
                          <span>•</span>
                          <span>{movie.genre.join(', ')}</span>
                        </div>
                      </div>
                    </div>
                    <div className="p-4">
                      <p className="text-sm text-neutral-400 line-clamp-3 mb-4">
                        {movie.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {movie.mood.map(m => (
                          <span key={m} className="px-2 py-1 bg-white/5 rounded-md text-xs text-neutral-300 border border-white/5">
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </main>
    </div>
  )
}

export default App;
