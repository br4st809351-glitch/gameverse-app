import { motion } from 'framer-motion'

export default function GameverseLogo({ size = 'large' }) {
  const sizes = {
    small: { container: 'w-24 h-24', text: 'text-2xl' },
    medium: { container: 'w-32 h-32', text: 'text-4xl' },
    large: { container: 'w-48 h-48', text: 'text-7xl' },
  }

  const currentSize = sizes[size] || sizes.large

  return (
    <motion.div
      className={`${currentSize.container} relative flex items-center justify-center`}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, ease: 'easeOut' }}
    >
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-electric-blue"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        style={{ boxShadow: '0 0 30px rgba(0, 217, 255, 0.5)' }}
      />
      <motion.div
        className="absolute inset-4 rounded-full border-2 border-neon-purple"
        animate={{ rotate: -360 }}
        transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
        style={{ boxShadow: '0 0 20px rgba(183, 0, 255, 0.4)' }}
      />

      <motion.div
        className="relative z-10 text-center"
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <div
          className={`${currentSize.text} font-black neon-glow`}
          style={{
            fontFamily: "'Orbitron', sans-serif",
            textShadow: `
              0 0 10px #00D9FF,
              0 0 20px #B700FF,
              0 0 30px #FFD700,
              0 0 50px #00D9FF
            `,
            letterSpacing: '2px',
          }}
        >
          GAME
        </div>
        <div
          className={`${currentSize.text} font-black`}
          style={{
            fontFamily: "'Orbitron', sans-serif",
            background: 'linear-gradient(135deg, #00D9FF 0%, #B700FF 50%, #FFD700 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            textShadow: 'none',
            letterSpacing: '2px',
            filter: 'drop-shadow(0 0 10px rgba(0, 217, 255, 0.5))',
          }}
        >
          VERSE
        </div>
      </motion.div>

      <motion.div
        className="absolute inset-1/3 rounded-full"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{
          background: 'radial-gradient(circle, rgba(255, 215, 0, 0.4) 0%, transparent 70%)',
        }}
      />
    </motion.div>
  )
}
