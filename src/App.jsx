import { motion } from 'framer-motion';
import MarketVisibilityCard from './components/MarketVisibilityCard';
import TrustMatrix from './components/TrustMatrix';
import WastedTimeCalculator from './components/WastedTimeCalculator';
import RevenuePipelineSimulator from './components/RevenuePipelineSimulator';
import ProcessVisualizer from './components/ProcessVisualizer';

function App() {
  // #region agent log
  fetch('http://127.0.0.1:7243/ingest/ddad6086-ab9e-4bbd-b347-60b25f45a75a',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'App.jsx:9',message:'App component mounted',data:{},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'G'})}).catch(()=>{});
  // #endregion
  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
            Sales Dashboard
          </h1>
          <p className="text-gray-400 text-lg">
            See how much you're losing by being offline and wasting time on bad leads
          </p>
        </motion.div>

        {/* Section 1: Market Visibility Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-12"
        >
          <MarketVisibilityCard />
        </motion.div>

        {/* Section 2: Trust Matrix */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mb-12"
        >
          <TrustMatrix />
        </motion.div>

        {/* Section 3: Wasted Time Calculator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <WastedTimeCalculator />
        </motion.div>

        {/* Section 4: Revenue Pipeline Simulator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-12"
        >
          <RevenuePipelineSimulator />
        </motion.div>

        {/* Section 5: Process Visualizer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <ProcessVisualizer />
        </motion.div>
      </div>
    </div>
  );
}

export default App;

