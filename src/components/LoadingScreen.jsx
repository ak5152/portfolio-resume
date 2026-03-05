import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const LoadingScreen = () => {
  const [progress, setProgress] = useState(0)
  const [currentTask, setCurrentTask] = useState('')
  
  const tasks = [
    'Initializing React...',
    'Loading Three.js modules...',
    'Compiling shaders...',
    'Building component tree...',
    'Optimizing bundle...',
    'Ready.'
  ]

  useEffect(() => {
    let progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          return 100
        }
        return prev + Math.random() * 15
      })
    }, 150)

    return () => clearInterval(progressInterval)
  }, [])

  useEffect(() => {
    const taskIndex = Math.min(
      Math.floor((progress / 100) * tasks.length),
      tasks.length - 1
    )
    setCurrentTask(tasks[taskIndex])
  }, [progress])

  return (
    <motion.div 
      className="fixed inset-0 bg-[#0a0a0f] flex items-center justify-center z-50 font-mono"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="w-full max-w-md px-6">
        {/* Terminal Header */}
        <div className="flex items-center gap-2 mb-8">
          <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
          <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
          <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
          <span className="ml-4 text-xs text-gray-500">ashutosh@portfolio:~</span>
        </div>

        {/* Loading Content */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="text-[#00d4aa]">➜</span>
            <span className="text-gray-300">npm run dev</span>
          </div>
          
          <div className="text-xs text-gray-500 space-y-1 pl-6">
            <div>&gt; vite@5.0.0 dev</div>
            <div>&gt; Ready on http://localhost:5173</div>
          </div>

          {/* Progress */}
          <div className="mt-8 space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-gray-400">{currentTask}</span>
              <span className="text-[#00d4aa]">{Math.round(Math.min(progress, 100))}%</span>
            </div>
            <div className="h-1 bg-[#1a1a25] rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-[#00d4aa] to-[#7c3aed] rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ duration: 0.2 }}
              />
            </div>
          </div>

          {/* Blinking cursor */}
          <div className="flex items-center gap-2 mt-6 text-gray-500">
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            >
              _
            </motion.span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default LoadingScreen
