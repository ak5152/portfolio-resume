import { useRef } from 'react'
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion'



const Skills = () => {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  const skillCategories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'React.js', level: 85 },
        { name: 'JavaScript (ES6+)', level: 90 },
        { name: 'HTML5 & CSS3', level: 90 },
        { name: 'Tailwind CSS', level: 85 },
      ]
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js', level: 85 },
        { name: 'Express.js', level: 88 },
        { name: 'Socket.IO', level: 80 },
        { name: 'REST API Design', level: 85 },
      ]
    },
    {
      title: 'Database',
      skills: [
        { name: 'MongoDB', level: 85 },
        { name: 'Mongoose', level: 82 },
        { name: 'MySQL', level: 75 },
      ]
    },
    {
      title: 'Tools',
      skills: [
        { name: 'Git & GitHub', level: 88 },
        { name: 'VS Code', level: 95 },
        { name: 'Postman', level: 80 },
        { name: 'Vercel/Render', level: 85 },
      ]
    }
  ]

  const technologies = [
    'React', 'Node.js', 'MongoDB', 'Express', 'Socket.IO', 
    'JavaScript', 'HTML5', 'CSS3', 'Git', 'GitHub', 
    'WebRTC', 'JWT', 'EJS', 'REST APIs', 'WebSocket'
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
    <section id="skills" ref={sectionRef} className="py-24 bg-[#12121a] relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#00d4aa]/5 rounded-full blur-[200px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#7c3aed]/5 rounded-full blur-[150px] pointer-events-none"></div>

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
            Expertise
          </motion.p>
          <motion.h2 
            className="text-4xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            Skills & Technologies
          </motion.h2>
          <motion.p 
            className="text-gray-400 max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
          >
            Technologies I use to build scalable, performant applications.
          </motion.p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div 
          className="grid md:grid-cols-2 gap-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              variants={itemVariants}
              className="dev-card p-6 group hover:border-[#00d4aa]/50 transition-all duration-300"
              whileHover={{ y: -4 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <motion.div 
                  className="w-10 h-10 rounded-lg bg-[#00d4aa]/10 flex items-center justify-center"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                >
                  <span className="text-[#00d4aa] font-mono text-lg">{`{`}</span>
                </motion.div>
                <h3 className="text-lg font-semibold text-white font-mono">
                  {category.title}
                </h3>
              </div>
              
              <div className="space-y-5">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div 
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.3 + catIndex * 0.1 + skillIndex * 0.05 }}
                  >
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-gray-300 group-hover:text-white transition-colors">
                        {skill.name}
                      </span>
                      <motion.span 
                        className="text-xs text-[#00d4aa] font-mono"
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : {}}
                        transition={{ delay: 0.5 + catIndex * 0.1 + skillIndex * 0.05 }}
                      >
                        {skill.level}%
                      </motion.span>
                    </div>
                    <div className="skill-bar">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : {}}
                        transition={{ 
                          duration: 1.2, 
                          delay: 0.3 + catIndex * 0.1 + skillIndex * 0.05,
                          ease: [0.4, 0, 0.2, 1]
                        }}
                        className="skill-progress relative"
                      >
                        {/* Glow dot at end of progress */}
                        <motion.div
                          className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full"
                          initial={{ opacity: 0, scale: 0 }}
                          animate={isInView ? { opacity: 1, scale: 1 } : {}}
                          transition={{ delay: 1.5 + catIndex * 0.1 + skillIndex * 0.05 }}
                          style={{ boxShadow: '0 0 10px rgba(0, 212, 170, 0.8)' }}
                        />
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Technology Cloud */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <motion.h3 
            className="text-sm font-mono text-gray-500 mb-6 uppercase tracking-wider"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.6 }}
          >
            Technologies I Work With
          </motion.h3>
          <div className="flex flex-wrap gap-3">
            {technologies.map((tech, index) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
                transition={{ 
                  duration: 0.4, 
                  delay: 0.6 + index * 0.03,
                  ease: [0.4, 0, 0.2, 1]
                }}
                whileHover={{ 
                  scale: 1.1, 
                  y: -4,
                  backgroundColor: 'rgba(0, 212, 170, 0.1)',
                  borderColor: '#00d4aa',
                  color: '#00d4aa',
                  boxShadow: '0 10px 30px rgba(0, 212, 170, 0.2)'
                }}
                className="px-4 py-2 bg-[#1a1a25] border border-[#27272a] rounded-lg text-sm text-gray-300 cursor-default transition-all"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Stats Row */}
        <motion.div 
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          {[
            { value: 8.2, suffix: '', label: 'CGPA' },
            { value: 5, suffix: '+', label: 'Projects' },
            { value: 4, suffix: 'th', label: 'Year' },
            { value: 100, suffix: '%', label: 'Commitment' },
          ].map((stat, index) => (
            <motion.div 
              key={stat.label}
              className="text-center p-6 rounded-lg bg-[#0a0a0f] border border-[#27272a] group hover:border-[#00d4aa]/50 transition-all"
              whileHover={{ y: -4, scale: 1.02 }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.9 + index * 0.1 }}
            >
              <motion.div 
                className="text-3xl font-bold gradient-text mb-1"
                whileHover={{ scale: 1.1 }}
              >
                {stat.value}{stat.suffix}
              </motion.div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
