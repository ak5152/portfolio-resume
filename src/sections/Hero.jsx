import { useEffect, useState, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import MacBook3D from '../components/MacBook3D'

const Hero = () => {
  const containerRef = useRef(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isLoaded, setIsLoaded] = useState(false)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })
  
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2
      })
    }
    window.addEventListener('mousemove', handleMouseMove)
    
    // Simulate load
    setTimeout(() => setIsLoaded(true), 500)
    
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const scrollToProjects = () => {
    document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })
  }

  const firstName = "ASHUTOSH"
  const lastName = "KUMAR"

  return (
    <section id="hero" ref={containerRef} className="min-h-screen flex items-center relative overflow-hidden bg-[#0a0a0f]">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div 
          className="absolute w-[600px] h-[600px] rounded-full"
          style={{ 
            background: 'radial-gradient(circle, rgba(0,212,170,0.1) 0%, transparent 70%)',
            right: '-5%',
            top: '50%',
            translateY: '-50%',
            filter: 'blur(60px)',
          }}
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </div>

      <motion.div 
        className="w-full max-w-7xl mx-auto px-6 lg:px-16 py-20 relative z-10"
        style={{ opacity }}
      >
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* LEFT SIDE */}
          <div>
            <motion.div 
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00d4aa]/10 border border-[#00d4aa]/30 mb-8"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <span className="w-2 h-2 rounded-full bg-[#00d4aa] animate-pulse"></span>
              <span className="text-xs font-mono text-[#00d4aa] tracking-wider">AVAILABLE FOR WORK</span>
            </motion.div>

            <motion.h1 
              className="text-6xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {firstName.split("").map((letter, index) => (
                <motion.span
                  key={index}
                  className="inline-block cursor-default"
                  initial={{ opacity: 0, y: 60 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.05, duration: 0.5 }}
                  whileHover={{ color: '#00d4aa', y: -8 }}
                >
                  {letter}
                </motion.span>
              ))}
            </motion.h1>

            <motion.div 
              className="flex items-center gap-4 mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <div className="h-[2px] w-12 bg-[#00d4aa]"></div>
              <span className="text-2xl sm:text-3xl text-gray-400 font-light tracking-widest">{lastName}</span>
            </motion.div>

            <motion.div 
              className="flex items-center gap-2 mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <span className="text-[#00d4aa] font-mono">[</span>
              <span className="text-lg text-gray-300 font-mono">Full Stack Developer</span>
              <span className="text-[#00d4aa] font-mono">]</span>
            </motion.div>

            <motion.p 
              className="text-gray-500 max-w-md mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
            >
              I build <span className="text-[#00d4aa]">modern web applications</span> with React, Node.js, 
              and real-time technologies.
            </motion.p>

            <motion.div 
              className="flex gap-10 mb-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              {[
                { num: "8.2", label: "CGPA" },
                { num: "5+", label: "Projects" },
                { num: "4th", label: "Year" }
              ].map((stat, i) => (
                <div key={i}>
                  <div className="text-3xl font-bold text-[#00d4aa]">{stat.num}</div>
                  <div className="text-xs text-gray-500 uppercase">{stat.label}</div>
                </div>
              ))}
            </motion.div>

            <motion.div 
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3 }}
            >
              <motion.button 
                onClick={scrollToProjects}
                className="px-8 py-4 bg-[#00d4aa] text-[#0a0a0f] font-bold rounded-lg flex items-center gap-3 hover:bg-[#00b894]"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                View My Work
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </motion.button>

              <motion.a 
                href="https://github.com/ak5152"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 border border-[#27272a] text-white font-medium rounded-lg hover:border-[#00d4aa] hover:text-[#00d4aa] flex items-center gap-3"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                </svg>
                GitHub
              </motion.a>
            </motion.div>
          </div>

          {/* RIGHT SIDE - MacBook 3D */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0 }}
            animate={{ opacity: isLoaded ? 1 : 0 }}
            transition={{ duration: 0.5 }}
          >
            {!isLoaded && (
              <div className="w-full h-[400px] flex items-center justify-center">
                <div className="w-16 h-16 border-2 border-[#00d4aa] border-t-transparent rounded-full animate-spin"></div>
              </div>
            )}
            
            {isLoaded && <MacBook3D mousePosition={mousePosition} />}

            {/* Badges */}
            <motion.div
              className="absolute top-0 right-0 px-4 py-2 rounded-lg bg-[#1a1a25]/80 border border-[#27272a] text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              <span className="text-[#00d4aa] font-bold">3D</span>
              <span className="text-gray-400 ml-2">MacBook Pro</span>
            </motion.div>

            <motion.div
              className="absolute bottom-0 left-0 px-4 py-2 rounded-lg bg-[#1a1a25]/80 border border-[#27272a] text-xs font-mono"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.7 }}
            >
              <span className="text-gray-500">Auto-sliding</span>
              <span className="text-[#00d4aa] ml-1">Projects</span>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <span className="text-xs font-mono text-gray-600 tracking-widest">SCROLL</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-600">
              <path d="M12 5v14M19 12l-7 7-7 7"/>
            </svg>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
