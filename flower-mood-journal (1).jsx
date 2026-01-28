import React, { useState, useEffect } from 'react';
import { Flower2, Sparkles, CloudRain, Sun, Zap, Heart } from 'lucide-react';

const FlowerMoodJournal = () => {
  const [entries, setEntries] = useState([]);
  const [selectedMood, setSelectedMood] = useState(null);
  const [note, setNote] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [loading, setLoading] = useState(true);

  const moods = [
    { name: 'Happy', flower: '🌻', color: 'bg-yellow-100 border-yellow-300', icon: Sun },
    { name: 'Calm', flower: '🌸', color: 'bg-pink-100 border-pink-300', icon: Flower2 },
    { name: 'Sweet', flower: '🍓', color: 'bg-red-100 border-red-300', icon: Heart },
    { name: 'Energetic', flower: '🍊', color: 'bg-orange-100 border-orange-300', icon: Zap },
    { name: 'Grateful', flower: '🍒', color: 'bg-rose-100 border-rose-300', icon: Heart },
    { name: 'Peaceful', flower: '🌼', color: 'bg-blue-100 border-blue-300', icon: Sparkles },
  ];

  useEffect(() => {
    loadEntries();
  }, []);

  const loadEntries = async () => {
    try {
      const result = await window.storage.get('mood-entries');
      if (result && result.value) {
        setEntries(JSON.parse(result.value));
      }
    } catch (error) {
      console.log('No previous entries found');
    } finally {
      setLoading(false);
    }
  };

  const saveEntry = async () => {
    if (!selectedMood) return;

    const newEntry = {
      id: Date.now(),
      mood: selectedMood,
      note: note,
      date: new Date().toLocaleDateString(),
      timestamp: Date.now()
    };

    const updatedEntries = [newEntry, ...entries];
    setEntries(updatedEntries);

    try {
      await window.storage.set('mood-entries', JSON.stringify(updatedEntries));
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2000);
      setSelectedMood(null);
      setNote('');
    } catch (error) {
      console.error('Failed to save entry:', error);
    }
  };

  const getMoodData = (moodName) => {
    return moods.find(m => m.name === moodName);
  };

  const todayEntry = entries.find(e => e.date === new Date().toLocaleDateString());

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-7xl mb-4 animate-bounce">🌸</div>
          <div className="text-2xl font-bold text-transparent bg-gradient-to-r from-rose-600 to-orange-500 bg-clip-text">
            Growing your garden...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50 p-4 md:p-8">
      {/* Decorative Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-10 left-10 text-6xl animate-pulse">🌸</div>
        <div className="absolute top-32 right-20 text-5xl animate-pulse" style={{animationDelay: '1s'}}>🍓</div>
        <div className="absolute bottom-20 left-1/4 text-7xl animate-pulse" style={{animationDelay: '2s'}}>🍊</div>
        <div className="absolute bottom-40 right-1/3 text-6xl animate-pulse" style={{animationDelay: '1.5s'}}>🍒</div>
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12 pt-8">
          <div className="inline-block mb-4">
            <div className="flex items-center gap-3 text-6xl mb-2">
              <span className="animate-bounce" style={{animationDelay: '0s'}}>🌸</span>
              <span className="animate-bounce" style={{animationDelay: '0.2s'}}>🍓</span>
              <span className="animate-bounce" style={{animationDelay: '0.4s'}}>🍊</span>
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-pink-600 via-rose-500 to-orange-500 bg-clip-text text-transparent mb-3">
            Mood Garden
          </h1>
          <p className="text-xl text-rose-600 font-medium">How are you blooming today?</p>
        </div>

        {/* Today's Entry */}
        {!todayEntry ? (
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-10 mb-10 border border-pink-100">
            <h2 className="text-3xl font-bold text-transparent bg-gradient-to-r from-rose-600 to-orange-500 bg-clip-text mb-8">
              Pick your mood
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-5 mb-8">
              {moods.map((mood) => {
                const Icon = mood.icon;
                return (
                  <button
                    key={mood.name}
                    onClick={() => setSelectedMood(mood.name)}
                    className={`${mood.color} border-2 rounded-2xl p-8 transition-all duration-300 hover:scale-105 hover:shadow-xl ${
                      selectedMood === mood.name ? 'ring-4 ring-rose-400 scale-105 shadow-xl' : ''
                    }`}
                  >
                    <div className="text-6xl mb-3 transform transition-transform hover:rotate-12">
                      {mood.flower}
                    </div>
                    <div className="font-bold text-gray-700 flex items-center justify-center gap-2 text-lg">
                      <Icon size={18} />
                      {mood.name}
                    </div>
                  </button>
                );
              })}
            </div>

            {selectedMood && (
              <div className="space-y-5 animate-fade-in">
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Optional: What made you feel this way today?..."
                  className="w-full p-5 border-2 border-pink-200 rounded-2xl focus:border-rose-400 focus:outline-none focus:ring-4 focus:ring-rose-100 resize-none transition-all"
                  rows="4"
                />
                <button
                  onClick={saveEntry}
                  className="w-full bg-gradient-to-r from-rose-500 to-orange-500 hover:from-rose-600 hover:to-orange-600 text-white font-bold py-4 rounded-2xl transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02] text-lg"
                >
                  Plant Today's Bloom 🌱✨
                </button>
              </div>
            )}

            {showSuccess && (
              <div className="mt-6 bg-gradient-to-r from-green-100 to-emerald-100 border-2 border-green-400 rounded-2xl p-5 text-center text-green-800 font-bold text-lg animate-fade-in">
                ✨ Your bloom has been planted in the garden! 🌸
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-10 mb-10 text-center border border-pink-100">
            <div className="text-8xl mb-6 animate-bounce">{getMoodData(todayEntry.mood)?.flower}</div>
            <h2 className="text-3xl font-bold text-transparent bg-gradient-to-r from-rose-600 to-orange-500 bg-clip-text mb-3">
              Today's Bloom
            </h2>
            <p className="text-rose-600 text-xl mb-3 font-medium">You're feeling {todayEntry.mood.toLowerCase()}</p>
            {todayEntry.note && (
              <p className="text-gray-700 italic mt-6 p-6 bg-gradient-to-br from-pink-50 to-orange-50 rounded-2xl border border-pink-200 text-lg">
                "{todayEntry.note}"
              </p>
            )}
            <p className="text-sm text-gray-500 mt-6 font-medium">Come back tomorrow to add another bloom! 🌸</p>
          </div>
        )}

        {/* Garden Display */}
        {entries.length > 0 && (
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-10 border border-pink-100">
            <h2 className="text-3xl font-bold text-transparent bg-gradient-to-r from-rose-600 to-orange-500 bg-clip-text mb-8">
              Your Emotional Garden
            </h2>
            
            {/* Flower Garden Grid */}
            <div className="flex flex-wrap gap-4 mb-10 p-8 bg-gradient-to-br from-pink-100 via-rose-100 to-orange-100 rounded-2xl min-h-[250px] border-2 border-pink-200 shadow-inner">
              {entries.map((entry) => (
                <div
                  key={entry.id}
                  className="group relative"
                  title={`${entry.mood} - ${entry.date}`}
                >
                  <div className="text-5xl transform transition-all duration-300 hover:scale-150 hover:rotate-12 cursor-pointer drop-shadow-lg">
                    {getMoodData(entry.mood)?.flower}
                  </div>
                </div>
              ))}
            </div>

            {/* Garden Stats */}
            <div className="mb-8 text-center">
              <div className="inline-block bg-gradient-to-r from-rose-100 to-orange-100 rounded-2xl px-8 py-4 border-2 border-pink-200">
                <p className="text-2xl font-bold text-transparent bg-gradient-to-r from-rose-600 to-orange-600 bg-clip-text">
                  🌺 {entries.length} blooms planted
                </p>
              </div>
            </div>

            {/* Recent Entries */}
            <div className="space-y-4">
              <h3 className="font-bold text-rose-700 mb-5 text-xl">Recent Blooms</h3>
              {entries.slice(0, 7).map((entry) => {
                const moodData = getMoodData(entry.mood);
                return (
                  <div
                    key={entry.id}
                    className={`${moodData?.color} border-2 rounded-2xl p-5 flex items-start gap-5 hover:shadow-lg transition-all duration-300 hover:scale-[1.02]`}
                  >
                    <div className="text-4xl">{moodData?.flower}</div>
                    <div className="flex-1">
                      <div className="font-bold text-gray-800 text-lg">{entry.mood}</div>
                      <div className="text-sm text-gray-600 font-medium">{entry.date}</div>
                      {entry.note && (
                        <div className="text-sm text-gray-700 mt-3 italic leading-relaxed">"{entry.note}"</div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FlowerMoodJournal;