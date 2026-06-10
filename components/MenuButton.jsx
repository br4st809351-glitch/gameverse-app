import { motion } from 'framer-motion'

export default function MenuButton({ icon: Icon, label, onClick, isActive = false }) {
  return (
    <motion.button
      onClick={onClick}
      className={`relative px-6 py-3 rounded-lg font-bold text-center transition-all duration-300 flex flex-col items-center gap-2 group ${
        isActive
          ? 'bg-gradient-to-r from-electric-blue to-neon-purple text-white'
          : 'text-gray-300 hover:text-white'
      }`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      style={{
        boxShadow: isActive ? '0 0 20px rgba(0, 217, 255, 0.5), 0 0 30px rgba(183, 0, 255, 0.3)' : 'none',
      }}
    >
      <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: 'radial-gradient(circle, rgba(0, 217, 255, 0.1) 0%, transparent 70%)',
        }}
      />

      <Icon className="w-6 h-6 relative z-10" />

      <span className="text-sm font-semibold relative z-10">{label}</span>

      {isActive && (
        <motion.div
          className="absolute inset-0 rounded-lg -z-10"
          animate={{ boxShadow: ['0 0 10px rgba(0, 217, 255, 0.3)', '0 0 25px rgba(0, 217, 255, 0.6)', '0 0 10px rgba(0, 217, 255, 0.3)'] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      )}
    </motion.button>
  )
}
