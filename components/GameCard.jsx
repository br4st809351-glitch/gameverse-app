import { motion } from 'framer-motion'
import { Play, Star } from 'lucide-react'

export default function GameCard({ game, onClick }) {
  const categoryColors = {
    action: 'from-red-600 to-red-800',
    racing: 'from-orange-600 to-orange-800',
    puzzle: 'from-blue-600 to-blue-800',
    sports: 'from-green-600 to-green-800',
    adventure: 'from-purple-600 to-purple-800',
    strategy: 'from-indigo-600 to-indigo-800',
    survival: 'from-yellow-600 to-yellow-800',
    tycoon: 'from-pink-600 to-pink-800',
    girl: 'from-rose-600 to-rose-800',
    casual: 'from-cyan-600 to-cyan-800',
  }

  const bgGradient = categoryColors[game.category] || 'from-gray-600 to-gray-800'

  return (
    <motion.div
      onClick={onClick}
      className="relative cursor-pointer group h-full"
      whileHover={{ scale: 1.05, y: -10 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="relative h-full rounded-xl overflow-hidden glow-box-hover border border-electric-blue border-opacity-20 bg-gaming-dark">
        <div className={`absolute inset-0 bg-gradient-to-b ${bgGradient} opacity-60`} />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-70" />

        <div className="relative h-full p-4 flex flex-col justify-between z-10">
          <div className="flex justify-between items-start">
            <span className="text-xs font-bold uppercase px-2 py-1 rounded-full bg-electric-blue bg-opacity-20 text-electric-blue neon-glow-sm">
              {game.category}
            </span>
            <div className="flex items-center gap-1 text-gaming-gold">
              <Star className="w-4 h-4 fill-current" />
              <span className="text-xs font-bold">{game.rating}</span>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-sm md:text-base mb-1 line-clamp-2 group-hover:text-electric-blue transition-colors">
              {game.title}
            </h3>
            <p className="text-xs text-gray-400 line-clamp-1">{game.description}</p>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-electric-blue border-opacity-20">
            <span className="text-xs text-gray-400">{game.players} players</span>
            <motion.button
              className="p-2 rounded-lg bg-gradient-to-r from-electric-blue to-neon-purple text-black font-bold flex items-center gap-1"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Play className="w-3 h-3 fill-current" />
            </motion.button>
          </div>
        </div>

        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: 'radial-gradient(circle at center, rgba(0, 217, 255, 0.1) 0%, transparent 70%)',
          }}
        />
      </div>
    </motion.div>
  )
}
