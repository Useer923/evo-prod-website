import { motion } from 'framer-motion'

// Apparition douce au défilement ; désactivée si l'utilisateur réduit les animations (MotionConfig)
function Reveal({ children, delay = 0, y = 24, as = 'div', ...props }) {
  const Tag = motion[as]
  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    >
      {children}
    </Tag>
  )
}

export default Reveal
