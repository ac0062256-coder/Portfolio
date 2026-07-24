import { motion, useReducedMotion } from 'framer-motion'

const motionMap = {
  article: motion.article,
  div: motion.div,
  li: motion.li,
  nav: motion.nav,
  section: motion.section,
}

export default function Reveal({ children, className = '', delay = 0, as: Tag = 'div', ...props }) {
  const reduceMotion = useReducedMotion()
  const MotionTag = motionMap[Tag] || motion.div

  return (
    <MotionTag
      className={`reveal ${className}`.trim()}
      initial={reduceMotion ? false : { opacity: 0, y: 26 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.24, margin: '0px 0px -80px 0px' }}
      transition={
        reduceMotion
          ? undefined
          : {
              duration: 0.65,
              delay: delay / 1000,
              ease: [0.22, 1, 0.36, 1],
            }
      }
      {...props}
    >
      {children}
    </MotionTag>
  )
}
