import { useState, useEffect } from "react";

export default function App() {
  const totalDays = 108;

  // Load from localStorage if available
  const [checked, setChecked] = useState(() => {
    const saved = localStorage.getItem("dayTracker");
    return saved ? JSON.parse(saved) : Array(totalDays).fill(false);
  });

  // Save to localStorage whenever checked changes
  useEffect(() => {
    localStorage.setItem("dayTracker", JSON.stringify(checked));
  }, [checked]);

  const toggleCheck = (index) => {
    const newChecked = [...checked];
    newChecked[index] = !newChecked[index];
    setChecked(newChecked);
  };

  const resetAll = () => {
    setChecked(Array(totalDays).fill(false));
    localStorage.removeItem("dayTracker");
  };

  return (
    <div className="min-h-screen flex flex-col items-center p-6 bg-gradient-to-br from-yellow-100 via-orange-200 to-pink-200 relative">
      {/* Decorative subtle pattern */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/white-diamond.png')] opacity-20 pointer-events-none"></div>

      <h1 className="text-3xl font-bold mb-6 relative z-10 text-gray-800 drop-shadow-md">
        God or What ❤️💚💙
      </h1>

      <div className="grid grid-cols-6 gap-6 relative z-10 bg-white/70 p-6 rounded-2xl shadow-xl backdrop-blur-sm">
        {Array.from({ length: totalDays }, (_, i) => (
          <div key={i} className="flex flex-col items-center">
            <input
              type="checkbox"
              checked={checked[i]}
              onChange={() => toggleCheck(i)}
              className="w-6 h-6 accent-green-600"
            />
            <span className="text-sm mt-1 font-medium text-gray-700">{i + 1}</span>
          </div>
        ))}
      </div>

      <button
        onClick={resetAll}
        className="mt-6 px-4 py-2 rounded-xl bg-red-500 text-white font-semibold shadow-md hover:bg-red-600 transition relative z-10"
      >
        Reset All
      </button>
    </div>
  );
}
