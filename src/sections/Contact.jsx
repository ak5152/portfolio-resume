import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const Contact = () => {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [focusedField, setFocusedField] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setSubmitted(true)
    setFormState({ name: '', email: '', message: '' })
    setTimeout(() => setSubmitted(false), 3000)
  }

  const handleChange = (e) => {
    setFormState(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const contactInfo = [
    {
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="4" width="20" height="16" rx="2"/>
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
        </svg>
      ),
      label: 'Email',
      value: 'ashuvns2004@gmail.com',
      href: 'mailto:ashuvns2004@gmail.com'
    },
    {
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
        </svg>
      ),
      label: 'Phone',
      value: '+91 9555161568',
      href: 'tel:+919555161568'
    },
    {
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
          <circle cx="12" cy="10" r="3"/>
        </svg>
      ),
      label: 'Location',
      value: 'Sector 62, Noida, UP',
      href: '#'
    }
  ]

  const socialLinks = [
    { name: 'GitHub', url: 'https://github.com/ak5152' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/ashutosh-kumar-84b24b285/' },
    { name: 'Twitter', url: 'https://x.com/ASHUTOSHKU93588' }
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
    <section id="contact" ref={sectionRef} className="py-24 bg-[#12121a] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#00d4aa]/5 rounded-full blur-[150px] pointer-events-none"></div>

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
            Get In Touch
          </motion.p>
          <motion.h2 
            className="text-4xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            Contact
          </motion.h2>
          <motion.p 
            className="text-gray-400 max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
          >
            Have a project in mind or want to discuss opportunities? I'm always open to new challenges.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left Column - Contact Info */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <motion.div variants={itemVariants}>
              <h3 className="text-lg font-semibold text-white mb-4">Let's work together</h3>
              <p className="text-gray-400 leading-relaxed mb-8">
                I'm currently looking for internship opportunities where I can contribute to 
                meaningful projects and grow as a developer.
              </p>
            </motion.div>

            {/* Contact Details */}
            <div className="space-y-4 mb-8">
              {contactInfo.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  variants={itemVariants}
                  className="flex items-center gap-4 group p-3 rounded-lg hover:bg-[#1a1a25] transition-all"
                  whileHover={{ x: 8 }}
                >
                  <motion.div 
                    className="w-10 h-10 rounded-lg bg-[#1a1a25] border border-[#27272a] flex items-center justify-center text-[#00d4aa] group-hover:border-[#00d4aa] group-hover:bg-[#00d4aa]/10 transition-all"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    {item.icon}
                  </motion.div>
                  <div>
                    <p className="text-xs text-gray-500 font-mono group-hover:text-[#00d4aa] transition-colors">
                      {item.label}
                    </p>
                    <p className="text-white group-hover:text-[#00d4aa] transition-colors">
                      {item.value}
                    </p>
                  </div>
                  <motion.svg 
                    width="16" 
                    height="16" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2"
                    className="ml-auto text-gray-600 group-hover:text-[#00d4aa] opacity-0 group-hover:opacity-100 transition-all"
                    initial={{ x: -10 }}
                    whileHover={{ x: 0 }}
                  >
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </motion.svg>
                </motion.a>
              ))}
            </div>

            {/* Social Links */}
            <motion.div variants={itemVariants} className="pt-6 border-t border-[#27272a]">
              <p className="text-xs text-gray-500 font-mono mb-4">Social Links</p>
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg bg-[#1a1a25] border border-[#27272a] text-sm text-gray-400 hover:border-[#00d4aa] hover:text-[#00d4aa] transition-all"
                    whileHover={{ y: -4, scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.5 + index * 0.1 }}
                  >
                    {social.name}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {[
                { name: 'name', label: 'Name', type: 'text', placeholder: 'John Doe' },
                { name: 'email', label: 'Email', type: 'email', placeholder: 'john@example.com' },
              ].map((field, index) => (
                <motion.div 
                  key={field.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <label className="block text-sm font-mono text-gray-500 mb-2">
                    {field.label}
                  </label>
                  <motion.div
                    animate={{ 
                      boxShadow: focusedField === field.name 
                        ? '0 0 0 3px rgba(0, 212, 170, 0.1)' 
                        : '0 0 0 0px rgba(0, 212, 170, 0)'
                    }}
                    className="rounded-lg"
                  >
                    <input
                      type={field.type}
                      name={field.name}
                      value={formState[field.name]}
                      onChange={handleChange}
                      onFocus={() => setFocusedField(field.name)}
                      onBlur={() => setFocusedField(null)}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-[#0a0a0f] border border-[#27272a] text-white placeholder-gray-600 focus:border-[#00d4aa] transition-all"
                      placeholder={field.placeholder}
                    />
                  </motion.div>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 }}
              >
                <label className="block text-sm font-mono text-gray-500 mb-2">Message</label>
                <motion.div
                  animate={{ 
                    boxShadow: focusedField === 'message' 
                      ? '0 0 0 3px rgba(0, 212, 170, 0.1)' 
                      : '0 0 0 0px rgba(0, 212, 170, 0)'
                  }}
                  className="rounded-lg"
                >
                  <textarea
                    name="message"
                    value={formState.message}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg bg-[#0a0a0f] border border-[#27272a] text-white placeholder-gray-600 focus:border-[#00d4aa] transition-all resize-none"
                    placeholder="Tell me about your project..."
                  />
                </motion.div>
              </motion.div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-3 rounded-lg font-medium transition-all relative overflow-hidden ${
                  submitted
                    ? 'bg-green-500 text-white'
                    : 'bg-[#00d4aa] text-[#0a0a0f] hover:bg-[#00b894]'
                } ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.7 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Shimmer effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  initial={{ x: '-100%' }}
                  animate={isSubmitting ? { x: '100%' } : { x: '-100%' }}
                  transition={{ duration: 1, repeat: isSubmitting ? Infinity : 0 }}
                />
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {isSubmitting ? (
                    <>
                      <motion.div 
                        className="w-5 h-5 border-2 border-[#0a0a0f]/30 border-t-[#0a0a0f] rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      />
                      Sending...
                    </>
                  ) : submitted ? (
                    <>
                      <motion.svg 
                        width="20" 
                        height="20" 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring" }}
                      >
                        <polyline points="20 6 9 17 4 12"/>
                      </motion.svg>
                      Message Sent!
                    </>
                  ) : (
                    'Send Message'
                  )}
                </span>
              </motion.button>
            </form>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-24 pt-8 border-t border-[#27272a] flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <motion.div 
            className="flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
          >
            <span className="font-mono text-sm">
              <span className="text-[#00d4aa]">ashutosh</span>
              <span className="text-gray-500">.dev</span>
            </span>
          </motion.div>
          
          <p className="text-gray-500 text-sm">
            Built with React + Three.js + Framer Motion
          </p>
          
          <p className="text-gray-500 text-sm font-mono">
            © 2024
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
