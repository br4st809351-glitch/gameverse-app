import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import GameCard from './GameCard'
import { Search, Filter } from 'lucide-react'

const GAMES = [
  { id: 1, title: 'Battle Strike Arena', category: 'action', description: 'Intense PvP battles', rating: 4.8, players: 2847 },
  { id: 2, title: 'Shadow Ops Elite', category: 'action', description: 'Stealth and combat', rating: 4.7, players: 2134 },
  { id: 3, title: 'Zombie Outbreak X', category: 'action', description: 'Survive the undead', rating: 4.6, players: 3421 },
  { id: 4, title: 'Urban Warfare', category: 'action', description: 'Modern combat', rating: 4.5, players: 1980 },
  { id: 5, title: 'Cyber Assault', category: 'action', description: 'Futuristic action', rating: 4.7, players: 2456 },
  { id: 6, title: 'Titan Warriors', category: 'action', description: 'Epic battles', rating: 4.6, players: 2768 },
  { id: 7, title: 'Ninja Rebellion', category: 'action', description: 'Ninja combat', rating: 4.5, players: 1654 },
  { id: 8, title: 'Mech Combat Zone', category: 'action', description: 'Robot warfare', rating: 4.8, players: 3089 },
  { id: 9, title: 'Elite Commando', category: 'action', description: 'Special ops', rating: 4.6, players: 2345 },
  { id: 10, title: 'Alien Extermination', category: 'action', description: 'Alien invasion', rating: 4.7, players: 2876 },
  { id: 21, title: 'Nitro Velocity', category: 'racing', description: 'High-speed racing', rating: 4.9, players: 4123 },
  { id: 22, title: 'Street Drift Legends', category: 'racing', description: 'Urban drift racing', rating: 4.7, players: 3456 },
  { id: 23, title: 'Turbo Racers', category: 'racing', description: 'Fast-paced racing', rating: 4.6, players: 2987 },
  { id: 24, title: 'Highway Escape', category: 'racing', description: 'Chase racing', rating: 4.5, players: 2134 },
  { id: 25, title: 'Extreme Karting', category: 'racing', description: 'Kart racing action', rating: 4.8, players: 3789 },
  { id: 26, title: 'Formula X', category: 'racing', description: 'Professional racing', rating: 4.7, players: 2456 },
  { id: 27, title: 'Moto Rush', category: 'racing', description: 'Motorcycle racing', rating: 4.6, players: 2098 },
  { id: 28, title: 'Monster Truck Mania', category: 'racing', description: 'Monster truck racing', rating: 4.7, players: 2789 },
  { id: 29, title: 'Sky Racers', category: 'racing', description: 'Air racing', rating: 4.8, players: 2345 },
  { id: 30, title: 'Offroad Adventure', category: 'racing', description: 'Off-road racing', rating: 4.6, players: 2654 },
  { id: 31, title: 'Soccer Champions', category: 'sports', description: 'Soccer legend', rating: 4.8, players: 5432 },
  { id: 32, title: 'Street Basketball Pro', category: 'sports', description: 'Basketball action', rating: 4.7, players: 4123 },
  { id: 33, title: 'Cricket Legends', category: 'sports', description: 'Cricket gameplay', rating: 4.6, players: 3456 },
  { id: 34, title: 'Ultimate Tennis', category: 'sports', description: 'Tennis championship', rating: 4.7, players: 2789 },
  { id: 35, title: 'Volleyball Masters', category: 'sports', description: 'Volleyball matches', rating: 4.5, players: 1987 },
  { id: 36, title: 'Boxing Kings', category: 'sports', description: 'Boxing tournament', rating: 4.8, players: 3654 },
  { id: 37, title: 'Golf Challenge', category: 'sports', description: 'Golf competition', rating: 4.6, players: 2345 },
  { id: 38, title: 'Skate Park Hero', category: 'sports', description: 'Skateboarding tricks', rating: 4.7, players: 2876 },
  { id: 39, title: 'Football Dynasty', category: 'sports', description: 'American football', rating: 4.6, players: 2134 },
  { id: 40, title: 'Hockey Stars', category: 'sports', description: 'Ice hockey', rating: 4.5, players: 1876 },
  { id: 41, title: 'Gem Merge Mania', category: 'puzzle', description: 'Match gems', rating: 4.8, players: 6789 },
  { id: 42, title: 'Cube Solver', category: 'puzzle', description: 'Cube puzzles', rating: 4.7, players: 3456 },
  { id: 43, title: 'Logic Master', category: 'puzzle', description: 'Logic challenges', rating: 4.9, players: 4123 },
  { id: 44, title: 'Block Kingdom', category: 'puzzle', description: 'Block placing', rating: 4.6, players: 2987 },
  { id: 45, title: 'Color Match Quest', category: 'puzzle', description: 'Color matching', rating: 4.7, players: 3234 },
  { id: 46, title: 'Tile Adventure', category: 'puzzle', description: 'Tile matching', rating: 4.8, players: 2654 },
  { id: 47, title: 'Brain Challenge', category: 'puzzle', description: 'Brain teaser', rating: 4.9, players: 5432 },
  { id: 48, title: 'Number Fusion', category: 'puzzle', description: 'Number puzzle', rating: 4.6, players: 2134 },
  { id: 49, title: 'Shape Connect', category: 'puzzle', description: 'Shape linking', rating: 4.7, players: 2876 },
  { id: 50, title: 'Puzzle Universe', category: 'puzzle', description: 'Space puzzles', rating: 4.8, players: 3987 },
  { id: 51, title: 'Empire Commander', category: 'strategy', description: 'Build your empire', rating: 4.8, players: 3456 },
  { id: 52, title: 'Kingdom Siege', category: 'strategy', description: 'Defense strategy', rating: 4.7, players: 2987 },
  { id: 53, title: 'Tower Defense Heroes', category: 'strategy', description: 'Tower defense', rating: 4.9, players: 4567 },
  { id: 54, title: 'Clan Conquest', category: 'strategy', description: 'Clan battles', rating: 4.6, players: 2345 },
  { id: 55, title: 'War General', category: 'strategy', description: 'Military strategy', rating: 4.7, players: 2876 },
  { id: 56, title: 'Island Domination', category: 'strategy', description: 'Island conquest', rating: 4.8, players: 2654 },
  { id: 57, title: 'Castle Defender', category: 'strategy', description: 'Defend the castle', rating: 4.6, players: 1987 },
  { id: 58, title: 'Space Colonies', category: 'strategy', description: 'Build in space', rating: 4.7, players: 2234 },
  { id: 59, title: 'Battle Planner', category: 'strategy', description: 'Tactical battles', rating: 4.8, players: 2789 },
  { id: 60, title: 'Civilization Rise', category: 'strategy', description: 'Build civilization', rating: 4.9, players: 3876 },
  { id: 61, title: 'Survival Earth', category: 'survival', description: 'Earth survival', rating: 4.7, players: 2456 },
  { id: 62, title: 'Desert Escape', category: 'survival', description: 'Desert survival', rating: 4.6, players: 1987 },
  { id: 63, title: 'Arctic Survivor', category: 'survival', description: 'Extreme cold', rating: 4.8, players: 2345 },
  { id: 64, title: 'Island Craft', category: 'survival', description: 'Island survival', rating: 4.7, players: 2876 },
  { id: 65, title: 'Dino Survival', category: 'survival', description: 'Dinosaur era', rating: 4.6, players: 2134 },
  { id: 66, title: 'Zombie Frontier', category: 'survival', description: 'Zombie frontier', rating: 4.8, players: 3456 },
  { id: 67, title: 'Lost At Sea', category: 'survival', description: 'Ocean survival', rating: 4.7, players: 2234 },
  { id: 68, title: 'Space Survivor', category: 'survival', description: 'Space survival', rating: 4.9, players: 2987 },
  { id: 69, title: 'Forest Survival', category: 'survival', description: 'Jungle survival', rating: 4.6, players: 1876 },
  { id: 70, title: 'Last Shelter', category: 'survival', description: 'Apocalypse', rating: 4.8, players: 2654 },
  { id: 71, title: 'Mega Mall Tycoon', category: 'tycoon', description: 'Build a mall', rating: 4.8, players: 3234 },
  { id: 72, title: 'Restaurant Empire', category: 'tycoon', description: 'Run a restaurant', rating: 4.7, players: 2876 },
  { id: 73, title: 'Airport Manager', category: 'tycoon', description: 'Manage airport', rating: 4.6, players: 2345 },
  { id: 74, title: 'Theme Park Builder', category: 'tycoon', description: 'Build amusement park', rating: 4.8, players: 3456 },
  { id: 75, title: 'Farm Tycoon', category: 'tycoon', description: 'Farm management', rating: 4.7, players: 2987 },
  { id: 76, title: 'Hotel Mogul', category: 'tycoon', description: 'Run a hotel', rating: 4.6, players: 2134 },
  { id: 77, title: 'Zoo Empire', category: 'tycoon', description: 'Build a zoo', rating: 4.8, players: 2876 },
  { id: 78, title: 'Cinema Tycoon', category: 'tycoon', description: 'Movie theater', rating: 4.7, players: 1987 },
  { id: 79, title: 'Supermarket Boss', category: 'tycoon', description: 'Supermarket chain', rating: 4.6, players: 2345 },
  { id: 80, title: 'Tech Company Tycoon', category: 'tycoon', description: 'Build tech company', rating: 4.9, players: 3123 },
  { id: 81, title: 'Fashion Designer World', category: 'girl', description: 'Design fashion', rating: 4.8, players: 4567 },
  { id: 82, title: 'Princess Dreams', category: 'girl', description: 'Princess adventure', rating: 4.7, players: 3876 },
  { id: 83, title: 'Makeup Studio Pro', category: 'girl', description: 'Makeup creation', rating: 4.9, players: 5234 },
  { id: 84, title: 'Pet Care Paradise', category: 'girl', description: 'Care for pets', rating: 4.6, players: 2876 },
  { id: 85, title: 'Cooking Queen', category: 'girl', description: 'Cook delicious meals', rating: 4.8, players: 4123 },
  { id: 86, title: 'Dance Academy', category: 'girl', description: 'Learn to dance', rating: 4.7, players: 3234 },
  { id: 87, title: 'Wedding Planner', category: 'girl', description: 'Plan weddings', rating: 4.8, players: 2654 },
  { id: 88, title: 'Beauty Salon Story', category: 'girl', description: 'Run a salon', rating: 4.9, players: 3987 },
  { id: 89, title: 'Doll House Creator', category: 'girl', description: 'Design doll house', rating: 4.6, players: 2345 },
  { id: 90, title: 'Unicorn Adventures', category: 'girl', description: 'Magical adventure', rating: 4.8, players: 3456 },
  { id: 91, title: 'Obby Challenge', category: 'casual', description: 'Obstacle courses', rating: 4.9, players: 6789 },
  { id: 92, title: 'Hide and Seek Online', category: 'casual', description: 'Hide and seek', rating: 4.8, players: 5432 },
  { id: 93, title: 'Battle Royale Mini', category: 'casual', description: 'Mini battle royale', rating: 4.7, players: 4567 },
  { id: 94, title: 'Party Games Hub', category: 'casual', description: 'Party games', rating: 4.8, players: 3876 },
  { id: 95, title: 'Sky Tower Climb', category: 'casual', description: 'Climbing game', rating: 4.9, players: 4234 },
  { id: 96, title: 'Pet Collectors', category: 'casual', description: 'Collect pets', rating: 4.7, players: 3123 },
  { id: 97, title: 'Stickman Arena', category: 'casual', description: 'Stickman battles', rating: 4.8, players: 4789 },
  { id: 98, title: 'Rocket Jump', category: 'casual', description: 'Jump with rockets', rating: 4.6, players: 2987 },
  { id: 99, title: 'Treasure Dash', category: 'casual', description: 'Find treasure', rating: 4.7, players: 3456 },
  { id: 100, title: 'Ultimate Gameverse Championship', category: 'casual', description: 'Ultimate tournament', rating: 4.9, players: 7654 },
]

const CATEGORIES = ['all', 'action', 'racing', 'puzzle', 'sports', 'strategy', 'survival', 'tycoon', 'girl', 'casual']

export default function GameLibrary() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('popular')

  const filteredGames = useMemo(() => {
    let result = GAMES

    if (selectedCategory !== 'all') {
      result = result.filter(game => game.category === selectedCategory)
    }

    if (searchTerm) {
      result = result.filter(game =>
        game.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        game.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (sortBy === 'popular') {
      result = result.sort((a, b) => b.players - a.players)
    } else if (sortBy === 'rating') {
      result = result.sort((a, b) => b.rating - a.rating)
    } else if (sortBy === 'newest') {
      result = result.sort((a, b) => b.id - a.id)
    }

    return result
  }, [searchTerm, selectedCategory, sortBy])

  return (
    <div className="w-full">
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex gap-3 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-3 w-5 h-5 text-electric-blue" />
            <input
              type="text"
              placeholder="Search games..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-2 rounded-lg bg-gaming-dark border border-electric-blue border-opacity-30 text-white placeholder-gray-500 focus:outline-none focus:border-electric-blue focus:border-opacity-100"
            />
          </div>
          <button className="px-4 py-2 rounded-lg border border-electric-blue border-opacity-30 hover:border-opacity-100 transition-all flex items-center gap-2">
            <Filter className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-electric-blue to-neon-purple text-white'
                  : 'bg-gaming-dark border border-electric-blue border-opacity-30 text-gray-300 hover:border-opacity-100'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </motion.button>
          ))}
        </div>

        <div className="mt-4 flex gap-2">
          <label className="text-sm text-gray-400">Sort by:</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-1 rounded bg-gaming-dark border border-electric-blue border-opacity-30 text-sm text-white focus:outline-none"
          >
            <option value="popular">Popular</option>
            <option value="rating">Top Rated</option>
            <option value="newest">Newest</option>
          </select>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {filteredGames.map((game) => (
          <GameCard
            key={game.id}
            game={game}
            onClick={() => console.log(`Playing ${game.title}`)}
          />
        ))}
      </div>

      {filteredGames.length === 0 && (
        <motion.div
          className="text-center py-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <p className="text-gray-400 text-lg">No games found. Try a different search or category.</p>
        </motion.div>
      )}

      <motion.div
        className="mt-8 text-center text-gray-400"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <p>Showing {filteredGames.length} of {GAMES.length} games</p>
      </motion.div>
    </div>
  )
}
