import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Heart } from 'lucide-react'

export default function LoveLetter({ letters }) {
  const [openLetter, setOpenLetter] = useState(null)

  return (
    <section className="relative py-32 px-4 md:px-8 bg-gradient-to-b from-white via-romantic-cream/20 to-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,201,208,0.15),transparent_70%)]" />
      <div className="relative">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto mb-24 text-center space-y-6"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, type: "spring" }}
          >
            <Heart className="w-16 h-16 text-romantic-rose fill-romantic-rose/30 mx-auto mb-6" />
          </motion.div>
          <h2 className="font-script text-6xl md:text-8xl lg:text-9xl text-gray-900 mb-6" style={{
            background: 'linear-gradient(135deg, #1f2937 0%, #ffc9d0 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            Pour Toi
          </h2>
          <p className="font-elegant text-2xl md:text-3xl text-gray-600 italic max-w-3xl mx-auto leading-relaxed">
            Des mots qui viennent du plus profond de moi
          </p>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 1 }}
            className="h-1 w-48 mx-auto bg-gradient-to-r from-transparent via-romantic-rose to-transparent rounded-full"
          />
        </motion.div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
        {letters.map((letter, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 80, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ 
              delay: index * 0.05,
              duration: 0.6,
              type: "spring",
              bounce: 0.3
            }}
            className="relative group"
          >
            <motion.div
              whileHover={{ 
                scale: 1.08, 
                rotate: openLetter === index ? 0 : 5,
                y: -10,
                transition: { duration: 0.3 }
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setOpenLetter(openLetter === index ? null : index)}
              className="cursor-pointer"
            >
              <div className="relative bg-gradient-to-br from-romantic-cream via-white to-romantic-pink/10 rounded-3xl shadow-luxury p-10 min-h-[320px] flex flex-col items-center justify-center border-[3px] border-romantic-pink/20 group-hover:border-romantic-pink/40 overflow-hidden transition-all duration-500">
                <AnimatePresence mode="wait">
                  {openLetter !== index ? (
                    <motion.div
                      key="closed"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8, rotateY: 180 }}
                      className="text-center relative z-10"
                    >
                      <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <Mail className="w-20 h-20 text-romantic-rose mx-auto mb-6 drop-shadow-lg" />
                      </motion.div>
                      <p className="font-elegant text-gray-700 text-base md:text-lg">
                        Cliquer pour découvrir
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="open"
                      initial={{ opacity: 0, scale: 0.5, rotateY: -180 }}
                      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                      exit={{ opacity: 0, scale: 0.5, rotateY: 180 }}
                      transition={{ type: "spring", damping: 12, stiffness: 100 }}
                      className="text-center relative z-10"
                    >
                      <Heart className="w-14 h-14 text-romantic-rose fill-romantic-rose/40 mx-auto mb-6 drop-shadow-lg" />
                      <p className="font-elegant text-gray-900 text-base md:text-xl lg:text-2xl leading-relaxed italic">
                        {letter.message}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="absolute top-0 right-0 w-40 h-40 bg-romantic-pink/20 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-romantic-rose/30 rounded-full blur-2xl" />
              </div>
            </motion.div>
          </motion.div>
        ))}
        </div>
      </div>
    </section>
  )
}
