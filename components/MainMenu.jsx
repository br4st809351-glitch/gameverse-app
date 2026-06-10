import { useState } from 'react'
import { motion } from 'framer-motion'
import MenuButton from './MenuButton'
import {
  Play,
  Gamepad2,
  User,
  Users,
  ShoppingCart,
  Trophy,
  Zap,
  Calendar,
  Settings,
} from 'lucide-react'

export default function MainMenu({ onNavigate }) {
  const [activeMenu, setActiveMenu] = useState('play')

  const menuItems = [
    { id: 'play', label: 'Play', icon: Play },
    { id: 'mini-games', label: 'Mini Games', icon: Gamepad2 },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'friends', label: 'Friends', icon: Users },
    { id: 'shop', label: 'Shop', icon: ShoppingCart },
    { id: 'achievements', label: 'Achievements', icon: Trophy },
    { id: 'leaderboards', label: 'Leaderboards', icon: Zap },
    { id: 'events', label: 'Events', icon: Calendar },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]

  const handleMenuClick = (id) => {
    setActiveMenu(id)
    onNavigate(id)
  }

  return (
    <motion.div
      className="w-full max-w-4xl mx-auto"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
    >
      <div className="grid grid-cols-3 gap-4 md:grid-cols-4 lg:grid-cols-5 lg:gap-6">
        {menuItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <MenuButton
              icon={item.icon}
              label={item.label}
              onClick={() => handleMenuClick(item.id)}
              isActive={activeMenu === item.id}
            />
          </motion.div>
        ))}
      </div>

      <motion.div
        className="mt-12 p-6 rounded-lg border-neon glow-box"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <h3 className="text-xl font-bold mb-2 neon-glow-sm">
          {menuItems.find(item => item.id === activeMenu)?.label}
        </h3>
        <p className="text-gray-300 text-sm">
          {activeMenu === 'play' && 'Browse and play hundreds of amazing games across multiple categories.'}
          {activeMenu === 'mini-games' && 'Quick mini games to play during breaks and earn rewards.'}
          {activeMenu === 'profile' && 'Manage your profile, avatar, and game statistics.'}
          {activeMenu === 'friends' && 'Connect with friends, see their progress, and compete together.'}
          {activeMenu === 'shop' && 'Purchase in-game currency, cosmetics, and exclusive items.'}
          {activeMenu === 'achievements' && 'View your achievements, badges, and unlocked rewards.'}
          {activeMenu === 'leaderboards' && 'Compete globally and climb the rankings in your favorite games.'}
          {activeMenu === 'events' && 'Participate in special events and limited-time challenges.'}
          {activeMenu === 'settings' && 'Customize your gaming experience with various options.'}
        </p>
      </motion.div>

      <motion.div
        className="mt-8 grid grid-cols-3 gap-4 md:gap-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        <div className="p-4 rounded-lg glow-box text-center border border-electric-blue border-opacity-30">
          <div className="text-3xl font-bold text-electric-blue mb-1">100</div>
          <div className="text-xs text-gray-400 uppercase tracking-widest">Games</div>
        </div>
        <div className="p-4 rounded-lg glow-box text-center border border-neon-purple border-opacity-30">
          <div className="text-3xl font-bold text-neon-purple mb-1">16</div>
          <div className="text-xs text-gray-400 uppercase tracking-widest">Categories</div>
        </div>
        <div className="p-4 rounded-lg glow-box text-center border border-gaming-gold border-opacity-30">
          <div className="text-3xl font-bold text-gaming-gold mb-1">∞</div>
          <div className="text-xs text-gray-400 uppercase tracking-widest">Fun</div>
        </div>
      </motion.div>
    </motion.div>
  )
}
