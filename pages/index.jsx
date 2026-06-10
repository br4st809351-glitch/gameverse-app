import { useState } from 'react'
import { motion } from 'framer-motion'
import AnimatedBackground from '../components/AnimatedBackground'
import GameverseLogo from '../components/GameverseLogo'
import MainMenu from '../components/MainMenu'
import GameLibrary from '../components/GameLibrary'
import Head from 'next/head'

export default function Home() {
  const [currentPage, setCurrentPage] = useState('home')

  const handleNavigate = (page) => {
    setCurrentPage(page)
  }

  return (
    <>
      <Head>
        <title>GAMEVERSE - One App, Unlimited Games</title>
        <meta name="description" content="Play hundreds of amazing games in one app. Action, racing, puzzles, multiplayer, sports, and more!" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen bg-gaming-black text-white overflow-hidden relative">
        <AnimatedBackground />

        <div className="relative z-20 min-h-screen flex flex-col">
          <motion.nav
            className="px-4 md:px-8 py-4 flex justify-between items-center backdrop-blur-sm border-b border-electric-blue border-opacity-10"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="text-2xl font-black cursor-pointer"
              whileHover={{ scale: 1.05 }}
              onClick={() => handleNavigate('home')}
              style={{
                background: 'linear-gradient(135deg, #00D9FF 0%, #B700FF 50%, #FFD700 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              GAMEVERSE
            </motion.div>

            <div className="hidden md:flex gap-6 text-xs text-gray-400">
              <div className="flex items-center gap-2">
                <span className="text-electric-blue font-bold">100</span> Games
              </div>
              <div className="flex items-center gap-2">
                <span className="text-neon-purple font-bold">16</span> Categories
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gaming-gold font-bold">⚡</span> Live
              </div>
            </div>

            <motion.button
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-electric-blue to-neon-purple text-white text-sm font-bold"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Account
            </motion.button>
          </motion.nav>

          <div className="flex-1 px-4 md:px-8 py-8 md:py-12 flex flex-col">
            {currentPage === 'home' ? (
              <motion.div
                className="flex flex-col items-center justify-center gap-8 md:gap-12"
                key="home"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <GameverseLogo size="large" />

                <motion.div
                  className="text-center max-w-2xl"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  <h1 className="text-3xl md:text-5xl font-black mb-4 neon-glow">
                    One App, Unlimited Games
                  </h1>
                  <p className="text-gray-300 text-lg md:text-xl mb-8">
                    Play hundreds of amazing games across 16 different categories. 
                    Action, Racing, Puzzles, Multiplayer, Sports, and much more!
                  </p>
                </motion.div>

                <MainMenu onNavigate={handleNavigate} />
              </motion.div>
            ) : currentPage === 'play' ? (
              <motion.div
                key="games"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <motion.div
                  className="mb-8"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="text-3xl md:text-4xl font-black neon-glow mb-2">
                    Discover Games
                  </h2>
                  <p className="text-gray-400">Browse and play hundreds of games</p>
                  <motion.button
                    className="mt-4 px-4 py-2 text-sm text-electric-blue hover:text-neon-purple transition-colors"
                    onClick={() => handleNavigate('home')}
                    whileHover={{ x: -5 }}
                  >
                    ← Back to Menu
                  </motion.button>
                </motion.div>
                <GameLibrary />
              </motion.div>
            ) : (
              <motion.div
                className="text-center py-12"
                key="other"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-3xl font-bold mb-4 neon-glow">
                  {currentPage.toUpperCase()}
                </h2>
                <p className="text-gray-400 mb-8">This section is coming soon!</p>
                <motion.button
                  className="px-6 py-3 bg-gradient-to-r from-electric-blue to-neon-purple rounded-lg font-bold"
                  onClick={() => handleNavigate('home')}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Back to Home
                </motion.button>
              </motion.div>
            )}
          </div>

          <motion.footer
            className="px-4 md:px-8 py-6 text-center text-xs text-gray-500 border-t border-electric-blue border-opacity-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <p>© 2024 GAMEVERSE. All rights reserved. | One App, Unlimited Games 🎮</p>
          </motion.footer>
        </div>

        <div className="fixed inset-0 pointer-events-none z-0">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full"
              style={{
                background: ['#00D9FF', '#B700FF', '#FFD700'][i % 3],
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -50, 0],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 5 + i,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
      </div>
    </>
  )
}
