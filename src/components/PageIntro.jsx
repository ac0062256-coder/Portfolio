import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export default function PageIntro() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVisible(false)
    }, 950)

    return () => window.clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="page-intro"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.38, ease: 'easeOut' } }}
          aria-hidden="true"
        >
          <motion.div
            className="page-intro__mark"
            initial={{ scale: 0.88, opacity: 0.4 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
          >
            <span>M</span>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
