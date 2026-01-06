import { motion } from 'framer-motion';
import { Shield, Smartphone, Star, X, CheckCircle, ArrowRight, ArrowDown, Trash2 } from 'lucide-react';

export default function ProcessVisualizer() {
  const stages = [
    {
      id: 1,
      title: 'The Gatekeeper',
      icon: <Shield className="w-8 h-8" />,
      color: '#ef4444',
      borderColor: 'border-red-600/50',
      bgColor: 'bg-red-900/10',
      glowColor: 'rgba(239, 68, 68, 0.3)',
      items: [
        { text: 'Budget < £15k', crossed: true },
        { text: 'Renting / No Land', crossed: true },
        { text: 'Time-Wasters', crossed: true }
      ],
      action: {
        type: 'down',
        label: 'Auto-Rejected',
        icon: <Trash2 className="w-4 h-4" />,
        caption: 'We block 50% of leads here.'
      }
    },
    {
      id: 2,
      title: 'The Handover',
      icon: <Smartphone className="w-8 h-8" />,
      color: '#A855F7',
      borderColor: 'border-purple-600/50',
      bgColor: 'bg-purple-900/10',
      glowColor: 'rgba(168, 85, 247, 0.3)',
      items: [
        { text: 'Budget Verified', checked: true },
        { text: 'Homeowner Verified', checked: true },
        { text: 'Ready to Build', checked: true }
      ],
      action: {
        type: 'right',
        label: 'Only VIP leads buzz your phone.'
      }
    },
    {
      id: 3,
      title: 'The Reputation Engine',
      icon: <Star className="w-8 h-8" />,
      color: '#22c55e',
      borderColor: 'border-green-600/50',
      bgColor: 'bg-green-900/10',
      glowColor: 'rgba(34, 197, 94, 0.3)',
      items: [
        { text: 'Job Completed', checked: false },
        { text: 'Auto-SMS Sent', checked: false },
        { text: 'Google Review Collected', checked: false }
      ],
      action: {
        type: 'none',
        label: "Chasing Clydebuilt's 500 reviews automatically."
      }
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
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-2 text-white">
          The Cedar Machine
        </h2>
        <p className="text-sm text-gray-400">
          How we filter the noise so you only get the work.
        </p>
      </div>

      {/* Flow Layout */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-4 md:gap-6 relative">
        {stages.map((stage, index) => (
          <div key={stage.id} className="flex flex-col md:flex-row items-center gap-4 md:gap-6 flex-1">
            {/* Stage Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className={`
                relative w-full md:w-auto p-6 rounded-lg border-2 transition-all duration-300
                ${stage.borderColor} ${stage.bgColor}
                hover:border-opacity-100
              `}
              style={{
                boxShadow: `0 0 20px ${stage.glowColor}`
              }}
            >
              {/* Icon */}
              <div 
                className="flex items-center justify-center mb-4"
                style={{ color: stage.color }}
              >
                {stage.icon}
              </div>

              {/* Headline */}
              <h3 className="text-xl font-bold text-white mb-4">
                {stage.id}. {stage.title}
              </h3>

              {/* Content Items */}
              <div className="space-y-3 mb-4">
                {stage.items.map((item, itemIndex) => (
                  <motion.div
                    key={itemIndex}
                    initial={{ opacity: 1, y: 0 }}
                    whileInView={{ 
                      opacity: item.crossed ? [1, 0.3, 0.3] : 1,
                      y: item.crossed ? [0, 10, 10] : 0
                    }}
                    viewport={{ once: true }}
                    transition={{ 
                      duration: 1, 
                      delay: 0.5 + (index * 0.2) + (itemIndex * 0.1),
                      repeat: item.crossed ? Infinity : 0,
                      repeatDelay: 2
                    }}
                    className={`
                      flex items-center gap-2 text-sm
                      ${item.crossed 
                        ? 'text-red-400 line-through' 
                        : item.checked 
                        ? 'text-green-400' 
                        : 'text-gray-300'
                      }
                    `}
                  >
                    {item.crossed && <X className="w-4 h-4 text-red-500" />}
                    {item.checked && <CheckCircle className="w-4 h-4 text-green-500" />}
                    <span>{item.text}</span>
                    {item.action && (
                      <span className="text-xs text-gray-400 ml-2">{item.action}</span>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Action Arrow & Label */}
              {stage.action.type === 'down' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.8 + (index * 0.2) }}
                  className="flex flex-col items-center gap-2 mt-4"
                >
                  <motion.div
                    animate={{ y: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    style={{ color: stage.color }}
                  >
                    <ArrowDown className="w-6 h-6" />
                  </motion.div>
                  <div className="flex items-center gap-2 text-xs text-red-400 font-semibold">
                    {stage.action.icon}
                    <span>{stage.action.label}</span>
                  </div>
                  {stage.action.caption && (
                    <p className="text-xs text-red-300/80 text-center mt-1">
                      {stage.action.caption}
                    </p>
                  )}
                </motion.div>
              )}

              {stage.action.type === 'right' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.8 + (index * 0.2) }}
                  className="mt-4"
                >
                  <p className="text-xs text-purple-400 font-semibold text-center">
                    {stage.action.label}
                  </p>
                </motion.div>
              )}

              {stage.action.type === 'none' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.8 + (index * 0.2) }}
                  className="mt-4"
                >
                  <p className="text-xs text-green-400 font-semibold text-center">
                    {stage.action.label}
                  </p>
                </motion.div>
              )}

              {/* Pulse effect for Stage 2 (Good Leads) */}
              {stage.id === 2 && (
                <motion.div
                  className="absolute inset-0 rounded-lg pointer-events-none"
                  animate={{
                    boxShadow: [
                      `0 0 0 0 ${stage.glowColor}`,
                      `0 0 30px 10px ${stage.glowColor}`,
                      `0 0 0 0 ${stage.glowColor}`
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              )}

              {/* Glow effect for Stage 3 (5-Star Badge) */}
              {stage.id === 3 && (
                <motion.div
                  className="absolute -inset-1 rounded-lg pointer-events-none"
                  animate={{
                    boxShadow: [
                      `0 0 0 0 ${stage.glowColor}`,
                      `0 0 25px 8px ${stage.glowColor}`,
                      `0 0 0 0 ${stage.glowColor}`
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                />
              )}
            </motion.div>

            {/* Arrow Between Stages (except last) */}
            {index < stages.length - 1 && (
              <>
                {/* Mobile: Vertical Arrow */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.5 + (index * 0.2) }}
                  className="flex md:hidden items-center justify-center my-4"
                  style={{ color: stages[index + 1].color }}
                >
                  <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: index * 0.3 }}
                  >
                    <ArrowDown className="w-8 h-8" />
                  </motion.div>
                </motion.div>
                {/* Desktop: Horizontal Arrow */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.5 + (index * 0.2) }}
                  className="hidden md:flex items-center"
                  style={{ color: stages[index + 1].color }}
                >
                  <motion.div
                    animate={{ x: [0, 10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: index * 0.3 }}
                  >
                    <ArrowRight className="w-8 h-8" />
                  </motion.div>
                </motion.div>
              </>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
}

