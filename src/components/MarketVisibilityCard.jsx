import { useState, useMemo, useEffect } from 'react';
import { motion, useSpring, useMotionValueEvent } from 'framer-motion';
import { AlertTriangle, TrendingUp, Users, Activity, Moon, ArrowRight, Filter, CheckCircle } from 'lucide-react';

export default function MarketVisibilityCard() {
  const [isReactivated, setIsReactivated] = useState(false);
  const [displayReach, setDisplayReach] = useState(0);

  const reachSpring = useSpring(0, { stiffness: 100, damping: 20 });

  useMotionValueEvent(reachSpring, 'change', (latest) => {
    setDisplayReach(Math.round(latest));
  });

  useEffect(() => {
    if (isReactivated) {
      reachSpring.set(3000);
    } else {
      reachSpring.set(0);
      setDisplayReach(0);
    }
  }, [isReactivated, reachSpring]);

  const competitors = [
    {
      name: 'Oakspan',
      followers: 156,
      isActive: true,
      label: 'Small but Active',
      lastPost: 'Recent'
    },
    {
      name: 'Cedar Garden Rooms (You)',
      followers: 2900,
      isActive: isReactivated,
      label: isReactivated ? 'Re-Activated' : 'System Dormant',
      lastPost: 'April 2025'
    }
  ];

  // Audience dominance data
  const audienceData = [
    { name: 'Oakspan', followers: 156, percentage: 5, color: 'gray' },
    { name: 'Clydebuilt', followers: 620, percentage: 20, color: 'gray' },
    { name: 'Cedar (You)', followers: 2900, percentage: 100, color: 'purple' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-gray-900 p-6 md:p-8 rounded-xl shadow-lg border border-gray-800"
    >
      <h2 className="text-2xl md:text-3xl font-bold mb-2 text-white">
        Market Visibility
      </h2>
      <p className="text-sm text-gray-400 mb-8">
        See how your competitors are performing while you're offline
      </p>

      {/* Competitor Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {competitors.map((competitor, index) => {
          const isClient = competitor.name.includes('Cedar');
          const maxFollowers = 3000; // For scaling the bar
          const barWidth = (competitor.followers / maxFollowers) * 100;
          
          return (
            <motion.div
              key={competitor.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className={`
                p-6 rounded-lg border-2 transition-all duration-300
                ${isClient 
                  ? 'border-purple-600/50 bg-purple-900/10 hover:border-purple-600' 
                  : 'border-gray-700 bg-gray-800/50 hover:border-gray-600'
                }
              `}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-white">{competitor.name}</h3>
                <span className={`
                  text-xs px-2 py-1 rounded font-semibold
                  ${competitor.isActive 
                    ? 'bg-green-900/50 text-green-400 border border-green-600/50' 
                    : 'bg-red-900/50 text-red-400 border border-red-600/50'
                  }
                `}>
                  {competitor.label}
                </span>
              </div>

              {/* Activity Pulse */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <Activity className="w-3 h-3" />
                    Activity Pulse
                  </span>
                  <span className="text-xs text-gray-500">
                    Last Post: {competitor.lastPost}
                  </span>
                </div>
                <div className="relative h-12 bg-gray-800 rounded border border-gray-700 overflow-hidden">
                  {competitor.isActive ? (
                    // Active Pulse - Heartbeat pattern
                    <svg className="w-full h-full" viewBox="0 0 200 48" preserveAspectRatio="none">
                      <motion.path
                        d="M 0,24 Q 20,10 40,24 T 80,24 T 120,24 T 160,24 T 200,24"
                        stroke="#22c55e"
                        strokeWidth="2"
                        fill="none"
                        initial={{ pathLength: 0 }}
                        animate={{ 
                          pathLength: [0, 1, 1],
                          opacity: [0.5, 1, 0.5]
                        }}
                        transition={{ 
                          duration: 2, 
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      />
                      <motion.path
                        d="M 0,24 Q 20,38 40,24 T 80,24 T 120,24 T 160,24 T 200,24"
                        stroke="#22c55e"
                        strokeWidth="2"
                        fill="none"
                        initial={{ pathLength: 0 }}
                        animate={{ 
                          pathLength: [0, 1, 1],
                          opacity: [0.5, 1, 0.5]
                        }}
                        transition={{ 
                          duration: 2, 
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: 0.1
                        }}
                      />
                    </svg>
                  ) : (
                    // Flatline - Dormant
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0.4, 0.8, 0.4] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 flex items-center"
                    >
                      <div className="w-full h-0.5 bg-red-500" />
                    </motion.div>
                  )}
                </div>
                {!competitor.isActive && isClient && (
                  <div className="mt-2 space-y-1">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-red-500" />
                      <span className="text-xs text-red-400 font-semibold">
                        ⚠️ TRAFFIC BLOCKED: Website Down.
                      </span>
                    </div>
                    <p className="text-xs text-red-300/80 ml-6">
                      Your 2,900 followers have nowhere to go. You are leaking leads to Clydebuilt.
                    </p>
                  </div>
                )}
                {competitor.isActive && isClient && (
                  <div className="mt-2 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-xs text-green-400 font-semibold">
                      ✅ TRAFFIC UNLOCKED
                    </span>
                  </div>
                )}
              </div>

              {/* Conversion Funnel Visual (when reactivated) */}
              {isClient && isReactivated && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 space-y-3"
                >
                  <div className="flex items-center gap-2 text-xs text-green-400 font-semibold">
                    <ArrowRight className="w-4 h-4" />
                    <span>System is now routing your audience to a dedicated Booking Page.</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-green-900/20 to-purple-900/20 border border-green-600/30 rounded-lg">
                    <Filter className="w-6 h-6 text-green-400" />
                    <div>
                      <div className="text-sm font-bold text-green-400">Conversion Funnel</div>
                      <div className="text-xs text-gray-400">Landing Page Active</div>
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Audience Dominance Bar Chart */}
      <div className="border-t border-gray-800 pt-6 mb-6">
        <h3 className="text-lg font-bold text-white mb-4">Audience Dominance</h3>
        <div className="space-y-4">
          {audienceData.map((item, index) => {
            const isClient = item.name.includes('Cedar');
            return (
              <div key={item.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-gray-300">{item.name}</span>
                  <span className={`text-sm font-bold ${isClient ? 'text-purple-400' : 'text-gray-400'}`}>
                    {item.followers.toLocaleString()} Followers
                  </span>
                </div>
                <div className="relative w-full h-6 bg-gray-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 + index * 0.1 }}
                    className={`
                      h-full rounded-full
                      ${isClient 
                        ? isReactivated
                          ? 'bg-gradient-to-r from-green-600 to-green-400'
                          : 'bg-gradient-to-r from-purple-600 to-purple-400'
                        : 'bg-gray-600'
                      }
                    `}
                    style={{
                      boxShadow: isClient 
                        ? isReactivated
                          ? '0 0 20px rgba(34, 197, 94, 0.8), 0 0 40px rgba(34, 197, 94, 0.4)'
                          : '0 0 20px rgba(168, 85, 247, 0.8), 0 0 40px rgba(168, 85, 247, 0.4)'
                        : 'none'
                    }}
                  >
                    {isClient && !isReactivated && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <motion.div
                          animate={{ opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="flex items-center gap-2"
                        >
                          <Moon className="w-4 h-4 text-white" />
                          <span className="text-xs font-bold text-white">DORMANT</span>
                        </motion.div>
                      </div>
                    )}
                  </motion.div>
                </div>
                {/* Arrow to Conversion Funnel when activated */}
                {isClient && isReactivated && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="flex items-center gap-2 mt-2"
                  >
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="text-green-400"
                    >
                      <ArrowRight className="w-5 h-5" />
                    </motion.div>
                    <div className="flex items-center gap-2 text-xs text-green-400">
                      <Filter className="w-4 h-4" />
                      <span className="font-semibold">Conversion Funnel</span>
                    </div>
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>
        <p className="text-sm text-purple-400 font-semibold mt-4 text-center">
          You own the audience, but you are ghosting them.
        </p>
      </div>

      {/* Deploy Landing Page System Toggle */}
      <div className="border-t border-gray-800 pt-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-white mb-1">Deploy Landing Page System</h3>
            <p className="text-sm text-gray-400">
              Turn on your automated lead generation system
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsReactivated(!isReactivated)}
            className={`
              relative w-16 h-8 rounded-full transition-colors duration-300
              ${isReactivated ? 'bg-green-600' : 'bg-gray-700'}
            `}
          >
            <motion.div
              animate={{
                x: isReactivated ? 32 : 0
              }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              className="absolute top-1 left-1 w-6 h-6 bg-white rounded-full shadow-lg"
            />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
