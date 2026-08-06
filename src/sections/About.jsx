import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const About = () => {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  const education = [
    {
      degree: 'B.Tech in Computer Science',
      school: 'JSS Academy of Technical Education, Noida',
      period: '2023 — 2027',
      grade: 'CGPA: 8.2',
      current: true
    },
    {
      degree: 'Higher Secondary (XII)',
      school: 'Rainbow Modern School, Nanadganj',
      period: '2022',
      grade: '90.2%'
    },
    {
      degree: 'Secondary Education (X)',
      school: 'Little Flower House, Varanasi',
      period: '2020',
      grade: '95.6%'
    }
  ]

  const highlights = [
    { label: 'Problem Solver', desc: 'Analytical approach to complex challenges', icon: '🧩' },
    { label: 'Quick Learner', desc: 'Adaptable to new technologies', icon: '🚀' },
    { label: 'Team Player', desc: 'Effective collaboration', icon: '🤝' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] }
    }
  }

  return (
    <section id="about" ref={sectionRef} className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0a0a0f]"></div>
      <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-[#7c3aed]/5 rounded-full blur-[200px] -translate-y-1/2 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <motion.p 
            className="section-label"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            About Me
          </motion.p>
          <motion.h2 
            className="text-4xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            Background
          </motion.h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left Column - Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="space-y-6 text-gray-400 leading-relaxed">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 }}
              >
                I'm <motion.span 
                  className="text-white font-medium"
                  whileHover={{ color: '#00d4aa' }}
                >Ashutosh Kumar</motion.span>, 
                a 4th-year Computer Science student at JSS Academy of Technical Education, Noida. 
                I discovered programming in my first year and have been hooked ever since.
              </motion.p>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 }}
              >
                I specialize in building <span className="text-white">full-stack web applications</span> using 
                the MERN stack. I'm particularly interested in real-time applications — my Video Call project 
                using WebRTC and Socket.IO taught me a lot about WebSocket connections and peer-to-peer communication.
              </motion.p>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 }}
              >
                When I'm not coding, you'll find me participating in hackathons, mentoring juniors in 
                web development workshops, or exploring new technologies.
              </motion.p>
            </div>

            {/* Quick Info */}
            <motion.div 
              className="mt-10 pt-8 border-t border-[#27272a] grid grid-cols-2 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            >
              {[
                { label: 'Location', value: 'Noida, Uttar Pradesh' },
                { label: 'Email', value: 'ashuvns2004@gmail.com' },
                { label: 'Phone', value: '+91 9555161568' },
                { label: 'Availability', value: 'Open to internships', highlight: true },
              ].map((item, index) => (
                <motion.div 
                  key={item.label}
                  variants={itemVariants}
                  whileHover={{ x: 4 }}
                  className="group"
                >
                  <p className="text-xs text-gray-500 font-mono mb-1 group-hover:text-[#00d4aa] transition-colors">
                    {item.label}
                  </p>
                  <p className={item.highlight ? 'text-[#00d4aa]' : 'text-white'}>
                    {item.value}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column - Education */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <motion.h3 
              className="text-lg font-semibold text-white mb-6 font-mono"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.4 }}
            >
              Education
            </motion.h3>
            
            <div className="space-y-8">
              {education.map((edu, index) => (
                <motion.div 
                  key={index} 
                  className="timeline-item group"
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <div className="flex items-start justify-between mb-1">
                    <h4 className="text-white font-medium group-hover:text-[#00d4aa] transition-colors">
                      {edu.degree}
                    </h4>
                    {edu.current && (
                      <motion.span 
                        className="px-2 py-0.5 text-xs font-mono bg-[#00d4aa]/10 text-[#00d4aa] rounded border border-[#00d4aa]/30"
                        animate={{ 
                          boxShadow: [
                            '0 0 0px rgba(0, 212, 170, 0.2)',
                            '0 0 10px rgba(0, 212, 170, 0.4)',
                            '0 0 0px rgba(0, 212, 170, 0.2)'
                          ]
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        CURRENT
                      </motion.span>
                    )}
                  </div>
                  <p className="text-gray-400 text-sm mb-1">{edu.school}</p>
                  <div className="flex items-center gap-3 text-sm">
                    <span className="text-gray-500">{edu.period}</span>
                    <motion.span 
                      className="px-2 py-0.5 rounded bg-[#1a1a25] text-[#00d4aa] text-xs font-mono border border-[#27272a]"
                      whileHover={{ scale: 1.05, borderColor: '#00d4aa' }}
                    >
                      {edu.grade}
                    </motion.span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Highlights */}
            <motion.div 
              className="mt-12"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7 }}
            >
              <h3 className="text-lg font-semibold text-white mb-6 font-mono">Strengths</h3>
              <div className="grid grid-cols-3 gap-4">
                {highlights.map((item, index) => (
                  <motion.div 
                    key={index} 
                    className="text-center p-4 rounded-lg bg-[#12121a] border border-[#27272a] hover:border-[#00d4aa]/50 transition-all group"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.8 + index * 0.1 }}
                    whileHover={{ y: -4, scale: 1.02 }}
                  >
                    <motion.div 
                      className="text-2xl mb-2"
                      whileHover={{ scale: 1.2, rotate: 10 }}
                    >
                      {item.icon}
                    </motion.div>
                    <p className="text-white font-medium text-sm mb-1 group-hover:text-[#00d4aa] transition-colors">
                      {item.label}
                    </p>
                    <p className="text-gray-500 text-xs">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
