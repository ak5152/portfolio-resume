import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const projects = [
  {
    title: "AirBnB Clone",
    subtitle: "Hotel Booking Platform",
    color: "#f43f5e",
    bgColor: "rgba(244, 63, 94, 0.1)",
    borderColor: "rgba(244, 63, 94, 0.3)",
    tech: ["Node.js", "MongoDB", "Express"]
  },
  {
    title: "Video Call App",
    subtitle: "WebRTC Real-time Video",
    color: "#06b6d4",
    bgColor: "rgba(6, 182, 212, 0.1)",
    borderColor: "rgba(6, 182, 212, 0.3)",
    tech: ["Socket.IO", "WebRTC", "React"]
  }
]

const MacBook3D = ({ mousePosition }) => {
  const [projectIndex, setProjectIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isHovered) {
        setProjectIndex((prev) => (prev + 1) % 2)
      }
    }, 3500)
    return () => clearInterval(interval)
  }, [isHovered])

  const project = projects[projectIndex]

  // Calculate 3D transform based on mouse
  const rotateY = mousePosition.x * 15
  const rotateX = -mousePosition.y * 10

  return (
    <div 
      className="w-full h-[400px] lg:h-[500px] flex items-center justify-center perspective-1000"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 3D MacBook Container */}
      <motion.div
        className="relative w-[400px] h-[280px] lg:w-[500px] lg:h-[350px]"
        style={{
          transformStyle: 'preserve-3d',
          transform: `rotateY(${rotateY}deg) rotateX(${rotateX}deg)`,
          transition: 'transform 0.1s ease-out'
        }}
      >
        {/* Screen Part */}
        <div 
          className="absolute inset-0 rounded-t-xl overflow-hidden"
          style={{
            background: 'linear-gradient(145deg, #2a2a35 0%, #1a1a25 100%)',
            transform: 'translateZ(20px)',
            boxShadow: '0 20px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1)'
          }}
        >
          {/* Screen Bezel */}
          <div className="absolute inset-2 rounded-lg overflow-hidden bg-[#0a0a0f]">
            {/* Camera */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#1a1a25] border border-[#27272a] z-10">
              <div className="absolute inset-0.5 rounded-full bg-[#0a0a0f]"></div>
            </div>

            {/* Browser Header */}
            <div className="h-6 bg-[#1a1a25] flex items-center px-3 gap-1.5 pt-2">
              <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]"></div>
              <div className="flex-1 text-center">
                <span className="text-[8px] text-gray-600 font-mono">localhost:3000</span>
              </div>
            </div>

            {/* Screen Content */}
            <div className="relative h-[calc(100%-24px)] p-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={projectIndex}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                  className="h-full rounded-lg p-5 flex flex-col items-center justify-center"
                  style={{
                    background: project.bgColor,
                    border: `1px solid ${project.borderColor}`
                  }}
                >
                  {/* Project Title */}
                  <motion.h3 
                    className="text-xl lg:text-2xl font-bold text-white mb-1"
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                  >
                    {project.title}
                  </motion.h3>

                  {/* Subtitle */}
                  <motion.p 
                    className="text-xs lg:text-sm text-gray-400 mb-4"
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.15 }}
                  >
                    {project.subtitle}
                  </motion.p>

                  {/* Tech Tags */}
                  <motion.div 
                    className="flex gap-2 flex-wrap justify-center"
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    {project.tech.map((tech, i) => (
                      <span 
                        key={i}
                        className="px-2.5 py-1 rounded-md text-[10px] lg:text-xs font-mono bg-[#1a1a25] text-gray-300 border border-[#27272a]"
                      >
                        {tech}
                      </span>
                    ))}
                  </motion.div>

                  {/* Code Lines Decoration */}
                  <motion.div 
                    className="mt-4 w-full space-y-1.5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.25 }}
                  >
                    {[1, 2, 3].map((_, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <span className="text-[8px] text-gray-600 font-mono w-3">{i + 1}</span>
                        <div 
                          className="h-1.5 rounded-full"
                          style={{ 
                            width: `${60 + i * 15}%`,
                            background: i === 1 ? project.color : '#27272a',
                            opacity: i === 1 ? 0.5 : 0.3
                          }}
                        ></div>
                      </div>
                    ))}
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Screen Reflection */}
          <div 
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, transparent 50%, transparent 100%)'
            }}
          ></div>
        </div>

        {/* Hinge */}
        <div 
          className="absolute left-0 right-0 h-3 top-[280px] lg:top-[350px]"
          style={{
            background: 'linear-gradient(to bottom, #1a1a25, #12121a)',
            transform: 'rotateX(-90deg) translateZ(1.5px)',
            transformOrigin: 'top'
          }}
        ></div>

        {/* Base */}
        <div 
          className="absolute left-[-20px] right-[-20px] h-4 top-[280px] lg:top-[350px] rounded-b-lg"
          style={{
            background: 'linear-gradient(145deg, #2a2a35 0%, #1a1a25 100%)',
            transform: 'translateZ(0px)',
            boxShadow: '0 10px 40px rgba(0,0,0,0.4)'
          }}
        >
          {/* Trackpad indentation */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0.5 w-24 h-2.5 bg-[#15151d] rounded-b"></div>
        </div>

        {/* Shadow */}
        <div 
          className="absolute left-[10%] right-[10%] h-8 top-[290px] lg:top-[360px]"
          style={{
            background: 'radial-gradient(ellipse, rgba(0,0,0,0.4) 0%, transparent 70%)',
            transform: 'translateZ(-50px)',
            filter: 'blur(8px)'
          }}
        ></div>

        {/* Floating Particles */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-sm"
            style={{
              background: i % 2 === 0 ? '#00d4aa' : '#7c3aed',
              left: `${10 + i * 20}%`,
              top: `${20 + (i % 3) * 25}%`,
              transform: 'translateZ(40px)'
            }}
            animate={{
              y: [0, -15, 0],
              rotate: [0, 180, 360],
              opacity: [0.6, 1, 0.6]
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.3
            }}
          />
        ))}
      </motion.div>

      {/* Project Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {[0, 1].map((i) => (
          <button
            key={i}
            onClick={() => setProjectIndex(i)}
            className={`h-2 rounded-full transition-all duration-300 ${
              projectIndex === i ? 'w-8 bg-[#00d4aa]' : 'w-2 bg-gray-600 hover:bg-gray-500'
            }`}
          />
        ))}
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-32 h-0.5 bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-[#00d4aa]"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 3.5, ease: "linear" }}
          key={projectIndex}
        />
      </div>
    </div>
  )
}

export default MacBook3D
