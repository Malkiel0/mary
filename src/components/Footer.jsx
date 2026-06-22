import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'

export default function Footer({ onRestart }) {
  const hearts = Array.from({ length: 20 })

  return (
    <section className="relative py-32 px-4 md:px-8 bg-gradient-to-b from-white to-romantic-cream overflow-hidden">
      {hearts.map((_, index) => (
        <motion.div
          key={index}
          initial={{ y: 0, opacity: 0 }}
          animate={{
            y: [-20, -800],
            opacity: [0, 1, 0],
            x: [0, Math.random() * 100 - 50]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            delay: index * 0.4,
            ease: "easeOut"
          }}
          className="absolute"
          style={{
            left: `${Math.random() * 100}%`,
            bottom: 0
          }}
        >
          <Heart className="w-6 h-6 text-romantic-pink fill-romantic-pink" />
        </motion.div>
      ))}

      <div className="relative max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", duration: 1 }}
          className="mb-12"
        >
          <Heart className="w-24 h-24 text-romantic-pink fill-romantic-pink mx-auto animate-pulse-slow" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-elegant text-3xl md:text-5xl text-gray-900 mb-8 leading-relaxed"
        >
          Merci d'avoir rempli une partie de ma vie de tellement de beaux souvenirs.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="font-script text-2xl md:text-4xl text-gray-700 mb-12 italic"
        >
          Je t'aime
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onRestart}
          className="px-10 py-4 bg-gradient-to-r from-romantic-pink to-nude-300 text-white rounded-full font-modern font-medium text-lg shadow-2xl"
        >
          Recommencer notre histoire
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-16 font-modern text-sm text-gray-500"
        >
          Créé avec amour
        </motion.p>
      </div>
    </section>
  )
}
