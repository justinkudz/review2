import { useState, useMemo, useEffect } from 'react';
import { motion, useSpring, useMotionValueEvent } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export default function WastedTimeCalculator() {
  const [distance, setDistance] = useState(38);
  const [hourlyRate, setHourlyRate] = useState(50);
  const [filterEnabled, setFilterEnabled] = useState(false);
  const fuelCostPerMile = 0.45;

  // Calculate initial cost
  const initialCost = (38 * fuelCostPerMile) + ((38 / 40) * 2 * 50);
  const [displayCost, setDisplayCost] = useState(Math.round(initialCost * 100) / 100);

  // Calculate cost
  const calculatedCost = useMemo(() => {
    if (filterEnabled) return 0;
    const fuelCost = distance * fuelCostPerMile;
    const timeCost = (distance / 40) * 2 * hourlyRate; // 40mph average, round trip
    return fuelCost + timeCost;
  }, [distance, hourlyRate, filterEnabled]);

  // Animated value for cost display
  const spring = useSpring(calculatedCost, {
    stiffness: 100,
    damping: 20
  });

  useMotionValueEvent(spring, 'change', (latest) => {
    setDisplayCost(Math.round(latest * 100) / 100);
  });

  useEffect(() => {
    spring.set(calculatedCost);
  }, [calculatedCost, spring]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-gray-900 p-6 md:p-8 rounded-xl shadow-lg border border-gray-800"
    >
      <h2 className="text-2xl md:text-3xl font-bold mb-2 text-white">
        Wasted Time Calculator
      </h2>
      <p className="text-sm text-gray-400 mb-8">
        Calculate the cost of visiting a lead who ghosts you or has no budget
      </p>

      {/* Input Sliders */}
      <div className="space-y-6 mb-8">
        {/* Round Trip Distance */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="block text-sm font-semibold text-gray-300">
              Round Trip Distance (Miles)
            </label>
            <span className="text-lg font-bold text-purple-400">
              {distance} miles
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            step="1"
            value={distance}
            onChange={(e) => setDistance(parseInt(e.target.value))}
            className="slider"
            disabled={filterEnabled}
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>0 miles</span>
            <span>100 miles</span>
          </div>
          <div className="text-xs text-purple-400 mt-1 text-center">
            Default: 38 miles
          </div>
        </div>

        {/* Hourly Rate */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="block text-sm font-semibold text-gray-300">
              Your Hourly Rate (£)
            </label>
            <span className="text-lg font-bold text-purple-400">
              £{hourlyRate}
            </span>
          </div>
          <input
            type="range"
            min="20"
            max="100"
            step="5"
            value={hourlyRate}
            onChange={(e) => setHourlyRate(parseInt(e.target.value))}
            className="slider"
            disabled={filterEnabled}
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>£20</span>
            <span>£100</span>
          </div>
        </div>

        {/* Fuel & Wear Cost (Fixed) */}
        <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
          <div className="flex justify-between items-center">
            <span className="text-sm font-semibold text-gray-300">
              Fuel & Wear Cost
            </span>
            <span className="text-lg font-bold text-gray-400">
              £{fuelCostPerMile.toFixed(2)}/mile
            </span>
          </div>
        </div>
      </div>

      {/* Cost Display */}
      <div className="mb-8">
        <motion.div
          className={`rounded-xl p-8 text-center border-2 transition-all duration-500 ${
            filterEnabled 
              ? 'bg-green-900/30 border-green-600/50' 
              : 'bg-red-900/30 border-red-600/50'
          }`}
          animate={filterEnabled ? { scale: [1, 1.02, 1] } : {}}
          transition={{ duration: 0.3 }}
        >
          <div className={`text-sm font-semibold mb-2 uppercase tracking-wider ${
            filterEnabled ? 'text-green-400' : 'text-red-400'
          }`}>
            Cost of One Tyre Kicker
          </div>
          <motion.div
            className={`text-5xl md:text-6xl font-black calculation-display ${
              filterEnabled ? 'text-green-500' : 'text-red-500'
            }`}
            key={displayCost}
            animate={filterEnabled ? { scale: [1, 1.1, 1] } : {}}
            transition={{ duration: 0.5 }}
          >
            £{displayCost.toFixed(2)}
          </motion.div>
        </motion.div>
      </div>

      {/* Pre-Qualification Filter Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setFilterEnabled(!filterEnabled)}
        className={`
          w-full py-4 px-6 rounded-lg font-bold text-white transition-all
          ${filterEnabled 
            ? 'bg-green-600 hover:bg-green-700' 
            : 'animated-gradient-button'
          }
        `}
      >
        {filterEnabled ? 'Filter Active ✓' : 'Turn on Pre-Qualification Filter'}
      </motion.button>

      {/* Success Badge */}
      {filterEnabled && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 flex items-center gap-2 bg-green-900/30 border border-green-600/50 rounded-lg p-4"
        >
          <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
          <span className="text-green-400 font-semibold">
            Tyre Kicker Filtered Automatically
          </span>
        </motion.div>
      )}
    </motion.div>
  );
}

