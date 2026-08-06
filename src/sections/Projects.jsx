import { useRef, useState } from 'react'
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion'

// 3D Tilt Card Component
const TiltCard = ({ children, className }) => {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 })
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 })
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["8deg", "-8deg"])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-8deg", "8deg"])
  
  const handleMouseMove = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5
    x.set(xPct)
    y.set(yPct)
  }
  
  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }
  
  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={className}
    >
      <div style={{ transform: "translateZ(50px)" }}>
        {children}
      </div>
    </motion.div>
  )
}

const Projects = () => {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })
  const [hoveredProject, setHoveredProject] = useState(null)

  const projects = [
    {
      id: 1,
      title: 'AirBnB Clone',
      description: 'Full-featured hotel booking platform with user authentication, real-time availability, admin dashboard, and booking management.',
      liveUrl: 'https://airbnb-site-exoy.onrender.com',
      githubUrl: 'https://github.com/ak5152',
      tags: ['Node.js', 'Express', 'MongoDB', 'EJS', 'JWT'],
      stats: { users: '50+', bookings: '100+' },
      featured: true,
      color: '#f43f5e'
    },
    {
      id: 2,
      title: 'Video Call App',
      description: 'Real-time video conferencing application using WebRTC and Socket.IO. Supports multiple users, screen sharing, and room-based meetings.',
      liveUrl: 'https://my-video-call-aacq.onrender.com/',
      githubUrl: 'https://github.com/ak5152',
      tags: ['Socket.IO', 'WebRTC', 'Node.js', 'Express'],
      stats: { type: 'Real-time', latency: '<100ms' },
      featured: true,
      color: '#06b6d4'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] }
    }
  }

  return (
    <section id="projects" ref={sectionRef} className="py-24 relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-[#00d4aa]/5 rounded-full blur-[150px] -translate-y-1/2 pointer-events-none"></div>
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-[#7c3aed]/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mb-16"
        >
          <motion.p variants={itemVariants} className="section-label">Selected Work</motion.p>
          <motion.h2 variants={itemVariants} className="text-4xl font-bold text-white mb-4">Featured Projects</motion.h2>
          <motion.p variants={itemVariants} className="text-gray-400 max-w-2xl">
            A collection of projects I've built to solve real problems and sharpen my skills.
          </motion.p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div 
          className="grid lg:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              variants={itemVariants}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              style={{ perspective: 1000 }}
            >
              <TiltCard className="h-full">
                <div className="dev-card h-full group relative overflow-hidden">
                  {/* Animated gradient border on hover */}
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: `linear-gradient(135deg, ${project.color}20, transparent)`,
                    }}
                  />
                  
                  {/* Glow effect */}
                  <motion.div
                    className="absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"
                    style={{
                      background: `linear-gradient(135deg, ${project.color}, transparent)`,
                      filter: 'blur(20px)',
                    }}
                  />
                  
                  <div className="relative p-8 h-full flex flex-col">
                    {/* Project Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <motion.h3 
                          className="text-2xl font-bold text-white group-hover:text-[#00d4aa] transition-colors"
                          whileHover={{ x: 5 }}
                        >
                          {project.title}
                        </motion.h3>
                        {project.featured && (
                          <motion.span 
                            className="px-2 py-0.5 text-xs font-mono rounded"
                            style={{ 
                              background: `${project.color}20`,
                              color: project.color,
                              border: `1px solid ${project.color}40`
                            }}
                            animate={{ 
                              boxShadow: [
                                `0 0 0px ${project.color}40`,
                                `0 0 10px ${project.color}60`,
                                `0 0 0px ${project.color}40`
                              ]
                            }}
                            transition={{ duration: 2, repeat: Infinity }}
                          >
                            FEATURED
                          </motion.span>
                        )}
                      </div>
                      
                      {/* Live Indicator */}
                      <motion.div 
                        className="flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/30"
                        animate={{ scale: [1, 1.02, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <motion.span 
                          className="w-2 h-2 rounded-full bg-green-500"
                          animate={{ opacity: [1, 0.5, 1] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        />
                        <span className="text-green-400 text-xs font-medium">Live</span>
                      </motion.div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-400 mb-6 leading-relaxed flex-grow">
                      {project.description}
                    </p>

                    {/* Tags with stagger animation */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag, tagIndex) => (
                        <motion.span 
                          key={tag} 
                          className="tag"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={isInView ? { opacity: 1, scale: 1 } : {}}
                          transition={{ delay: 0.3 + tagIndex * 0.05 }}
                          whileHover={{ 
                            scale: 1.05,
                            backgroundColor: `${project.color}20`,
                            borderColor: project.color
                          }}
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </div>

                    {/* Stats */}
                    <div className="flex gap-6 mb-6 p-4 rounded-lg bg-[#0a0a0f]/50 border border-[#27272a]">
                      {Object.entries(project.stats).map(([key, value], statIndex) => (
                        <motion.div 
                          key={key}
                          initial={{ opacity: 0, y: 10 }}
                          animate={isInView ? { opacity: 1, y: 0 } : {}}
                          transition={{ delay: 0.4 + statIndex * 0.1 }}
                        >
                          <motion.span 
                            className="text-2xl font-bold text-white"
                            whileHover={{ scale: 1.1, color: project.color }}
                          >
                            {value}
                          </motion.span>
                          <span className="text-gray-500 text-sm ml-2 capitalize">{key}</span>
                        </motion.div>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                      <motion.a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium text-sm transition-all"
                        style={{ 
                          background: project.color,
                          color: '#0a0a0f'
                        }}
                        whileHover={{ 
                          scale: 1.02,
                          boxShadow: `0 10px 30px ${project.color}40`
                        }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Live Demo
                        <motion.svg 
                          width="14" 
                          height="14" 
                          viewBox="0 0 24 24" 
                          fill="none" 
                          stroke="currentColor" 
                          strokeWidth="2"
                          className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                        >
                          <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>
                        </motion.svg>
                      </motion.a>
                      <motion.a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#1a1a25] border border-[#27272a] text-white font-medium text-sm hover:border-[#00d4aa] hover:text-[#00d4aa] transition-all"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <motion.svg 
                          width="14" 
                          height="14" 
                          viewBox="0 0 24 24" 
                          fill="currentColor"
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.5 }}
                        >
                          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                        </motion.svg>
                        Code
                      </motion.a>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.article>
          ))}
        </motion.div>

        {/* More on GitHub */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-12 text-center"
        >
          <motion.a
            href="https://github.com/ak5152?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-[#00d4aa] transition-colors font-mono text-sm group"
            whileHover={{ scale: 1.05 }}
          >
            <motion.svg 
              width="16" 
              height="16" 
              viewBox="0 0 24 24" 
              fill="currentColor"
              className="group-hover:rotate-12 transition-transform"
            >
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
            </motion.svg>
            View more on GitHub
            <motion.svg 
              width="14" 
              height="14" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2"
              className="group-hover:translate-x-1 transition-transform"
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </motion.svg>
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
