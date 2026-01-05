import { useState, useMemo, useEffect } from 'react';
import { motion, useSpring, useMotionValueEvent } from 'framer-motion';
import { TrendingUp, Users, Filter, Calendar, DollarSign, ArrowDown } from 'lucide-react';

export default function RevenuePipelineSimulator() {
  const [adBudget, setAdBudget] = useState(1500);
  const [closingRate, setClosingRate] = useState(40);
  const [displayTotalLeads, setDisplayTotalLeads] = useState(0);
  const [displaySiteVisits, setDisplaySiteVisits] = useState(0);
  const [displayRevenue, setDisplayRevenue] = useState(0);
  const averageJobValue = 20000;
  const costPerLead = 20;

  // Calculations
  const calculations = useMemo(() => {
    const totalLeads = Math.floor(adBudget / costPerLead);
    const filteredLeads = Math.floor(totalLeads * 0.5); // 50% filtered out
    const siteVisitsBooked = filteredLeads;
    const revenueGenerated = siteVisitsBooked * (closingRate / 100) * averageJobValue;

    return {
      totalLeads,
      filteredLeads,
      siteVisitsBooked,
      revenueGenerated
    };
  }, [adBudget, closingRate]);

  // Animated values
  const totalLeadsSpring = useSpring(calculations.totalLeads, { stiffness: 100, damping: 20 });
  const siteVisitsSpring = useSpring(calculations.siteVisitsBooked, { stiffness: 100, damping: 20 });
  const revenueSpring = useSpring(calculations.revenueGenerated, { stiffness: 100, damping: 20 });

  useMotionValueEvent(totalLeadsSpring, 'change', (latest) => {
    setDisplayTotalLeads(Math.round(latest));
  });

  useMotionValueEvent(siteVisitsSpring, 'change', (latest) => {
    setDisplaySiteVisits(Math.round(latest));
  });

  useMotionValueEvent(revenueSpring, 'change', (latest) => {
    setDisplayRevenue(Math.round(latest));
  });

  useEffect(() => {
    totalLeadsSpring.set(calculations.totalLeads);
    siteVisitsSpring.set(calculations.siteVisitsBooked);
    revenueSpring.set(calculations.revenueGenerated);
  }, [calculations, totalLeadsSpring, siteVisitsSpring, revenueSpring]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-gray-900 p-6 md:p-8 rounded-xl shadow-lg border border-gray-800"
    >
      <h2 className="text-2xl md:text-3xl font-bold mb-2 text-white">
        Revenue Pipeline Simulator
      </h2>
      <p className="text-sm text-gray-400 mb-8">
        See how automated nurturing filters leads so you only attend high-value meetings
      </p>

      {/* Input Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Ad Budget */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="block text-sm font-semibold text-gray-300">
              Ad Budget (£)
            </label>
            <span className="text-lg font-bold text-purple-400">
              £{adBudget.toLocaleString()}
            </span>
          </div>
          <input
            type="range"
            min="500"
            max="3000"
            step="100"
            value={adBudget}
            onChange={(e) => setAdBudget(parseInt(e.target.value))}
            className="slider"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>£500</span>
            <span>£3,000</span>
          </div>
        </div>

        {/* Closing Rate */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="block text-sm font-semibold text-gray-300">
              Closing Rate (%)
            </label>
            <span className="text-lg font-bold text-purple-400">
              {closingRate}%
            </span>
          </div>
          <input
            type="range"
            min="10"
            max="80"
            step="5"
            value={closingRate}
            onChange={(e) => setClosingRate(parseInt(e.target.value))}
            className="slider"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>10%</span>
            <span>80%</span>
          </div>
        </div>
      </div>

      {/* Fixed Job Value Display */}
      <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700 mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-semibold text-gray-300">
            Average Job Value
          </span>
          <span className="text-lg font-bold text-gray-400">
            £{averageJobValue.toLocaleString()}
          </span>
        </div>
        <div className="flex justify-end">
          <span className="text-xs px-2 py-1 bg-yellow-900/30 text-yellow-400 border border-yellow-600/50 rounded font-semibold">
            Based on 5-Star Build Standard
          </span>
        </div>
      </div>

      {/* Funnel Visualization */}
      <div className="space-y-6 mb-8">
        {/* Step 1: Total Leads */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-purple-900/30 to-purple-800/30 p-6 rounded-lg border border-purple-600/30"
        >
          <div className="flex items-center gap-3 mb-2">
            <Users className="w-6 h-6 text-purple-400" />
            <h3 className="text-lg font-bold text-white">Total Leads</h3>
          </div>
          <motion.div 
            className="text-3xl font-black text-purple-400 calculation-display"
            key={displayTotalLeads}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            {displayTotalLeads}
          </motion.div>
          <div className="text-sm text-gray-400 mt-2">
            Budget ÷ £{costPerLead} cost per lead
          </div>
        </motion.div>

        {/* Arrow Down */}
        <div className="flex justify-center">
          <ArrowDown className="w-6 h-6 text-gray-600" />
        </div>

        {/* Step 2: Automated Price Guide Sent */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-r from-blue-900/30 to-blue-800/30 p-6 rounded-lg border border-blue-600/30"
        >
          <div className="flex items-center gap-3 mb-2">
            <Filter className="w-6 h-6 text-blue-400" />
            <h3 className="text-lg font-bold text-white">Automated Price Guide Sent</h3>
          </div>
          <div className="mb-3">
            <div className="flex justify-between text-sm text-gray-400 mb-2">
              <span>Bad leads filtered out</span>
              <span className="text-red-400 font-semibold">
                -{calculations.totalLeads - calculations.filteredLeads} leads
              </span>
            </div>
            <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: '50%' }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.3 }}
                className="h-full bg-red-500"
              />
            </div>
            <div className="text-xs text-gray-500 mt-1 text-right">
              50% filtered automatically
            </div>
          </div>
        </motion.div>

        {/* Arrow Down */}
        <div className="flex justify-center">
          <ArrowDown className="w-6 h-6 text-gray-600" />
        </div>

        {/* Step 3: Site Visits Booked */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-r from-green-900/30 to-green-800/30 p-6 rounded-lg border border-green-600/30"
        >
          <div className="flex items-center gap-3 mb-2">
            <Calendar className="w-6 h-6 text-green-400" />
            <h3 className="text-lg font-bold text-white">Site Visits Booked</h3>
          </div>
          <motion.div 
            className="text-3xl font-black text-green-400 calculation-display"
            key={displaySiteVisits}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            {displaySiteVisits}
          </motion.div>
          <div className="text-sm text-gray-400 mt-2">
            Qualified leads ready for meetings
          </div>
        </motion.div>

        {/* Arrow Down */}
        <div className="flex justify-center">
          <ArrowDown className="w-6 h-6 text-gray-600" />
        </div>

        {/* Step 4: Revenue Generated */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-r from-yellow-900/30 to-yellow-800/30 p-6 rounded-lg border border-yellow-600/30"
        >
          <div className="flex items-center gap-3 mb-2">
            <DollarSign className="w-6 h-6 text-yellow-400" />
            <h3 className="text-lg font-bold text-white">Revenue Generated</h3>
          </div>
          <motion.div 
            className="text-4xl font-black text-yellow-400 calculation-display"
            key={displayRevenue}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            £{displayRevenue.toLocaleString()}
          </motion.div>
          <div className="text-sm text-gray-400 mt-2">
            Site Visits × {closingRate}% Close Rate × £{averageJobValue.toLocaleString()} Job Value
          </div>
        </motion.div>
      </div>

      {/* Key Metrics Highlight */}
      <div className="bg-gradient-to-r from-purple-900/20 to-blue-900/20 p-6 rounded-lg border border-purple-600/30">
        <div className="flex items-center gap-3 mb-4">
          <TrendingUp className="w-6 h-6 text-purple-400" />
          <h3 className="text-lg font-bold text-white">Key Insight</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <motion.div 
              className="text-2xl font-black text-purple-400 calculation-display mb-1"
              key={displayRevenue}
              initial={{ scale: 1.05 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              £{displayRevenue.toLocaleString()}
            </motion.div>
            <div className="text-sm text-gray-400">Total Revenue</div>
          </div>
          <div>
            <motion.div 
              className="text-2xl font-black text-green-400 calculation-display mb-1"
              key={displaySiteVisits}
              initial={{ scale: 1.05 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              {displaySiteVisits}
            </motion.div>
            <div className="text-sm text-gray-400">Site Visits Required</div>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-gray-700">
          <p className="text-sm text-gray-300">
            <span className="font-bold text-purple-400">High revenue</span> with{' '}
            <span className="font-bold text-green-400">FEWER visits</span> because bad leads are filtered automatically
          </p>
        </div>
      </div>
    </motion.div>
  );
}

