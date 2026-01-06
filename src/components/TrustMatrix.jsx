import { motion } from 'framer-motion';
import { Tag, FileText, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

export default function TrustMatrix() {
  const trustCards = [
    {
      name: 'Oakspan',
      icon: <Tag className="w-6 h-6" />,
      title: 'Price Transparency',
      subtitle: 'Lists £11,250 on site',
      status: '✅ Filters Cheapskates',
      statusColor: 'green',
      borderColor: 'border-gray-700'
    },
    {
      name: 'Clydebuilt',
      icon: <FileText className="w-6 h-6" />,
      title: 'Social Proof',
      subtitle: 'Physical Paper Surveys',
      status: '✅ Builds Trust',
      statusColor: 'green',
      borderColor: 'border-gray-700'
    },
    {
      name: 'Cedar',
      icon: <AlertTriangle className="w-6 h-6" />,
      title: 'The Void',
      subtitle: 'Website Down',
      status: '❌ 100% Leakage',
      statusColor: 'red',
      borderColor: 'border-red-600/50'
    }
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
        Trust Matrix
      </h2>
      <p className="text-sm text-gray-400 mb-8">
        Why competitors get leads while you don't
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {trustCards.map((card, index) => (
          <motion.div
            key={card.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className={`
              p-6 rounded-lg border-2 transition-all duration-300
              ${card.borderColor} bg-gray-800/50 hover:border-opacity-100
            `}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className={`
                p-2 rounded-lg
                ${card.statusColor === 'green' 
                  ? 'bg-green-900/30 text-green-400' 
                  : 'bg-red-900/30 text-red-400'
                }
              `}>
                {card.icon}
              </div>
              <h3 className="text-lg font-bold text-white">{card.name}</h3>
            </div>

            <h4 className="text-xl font-bold text-white mb-2">{card.title}</h4>
            <p className="text-sm text-gray-400 mb-4">{card.subtitle}</p>

            <div className={`
              flex items-center gap-2 text-sm font-semibold
              ${card.statusColor === 'green' ? 'text-green-400' : 'text-red-400'}
            `}>
              {card.statusColor === 'green' ? (
                <CheckCircle className="w-4 h-4" />
              ) : (
                <XCircle className="w-4 h-4" />
              )}
              <span>{card.status}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}


