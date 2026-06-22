import { motion, useScroll, useTransform } from 'framer-motion'
import { Heart, ChevronDown, Sparkles } from 'lucide-react'

export default function Hero({ backgroundImage, onEnter }) {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 500], [0, 150])
  const opacity = useTransform(scrollY, [0, 300], [1, 0])

  const titleVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.3,
      }
    }
  }

  const letterVariants = {
    hidden: { opacity: 0, y: 80, rotateX: -90 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 80
      }
    }
  }

  const title = "Notre petite histoire"

  const particles = Array.from({ length: 30 })

  return (
    <section className="relative h-screen w-full overflow-hidden">
      <motion.div
        style={{ y }}
        className="absolute inset-0"
      >
        <motion.div
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${backgroundImage})`,
              filter: 'blur(12px) brightness(0.6)',
            }}
          />
        </motion.div>
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-romantic-rose/20 to-black/70" />
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-romantic-pink/5 to-black/30" />

      {particles.map((_, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 0 }}
          animate={{
            opacity: [0, 0.6, 0],
            y: [-50, -800],
            x: [0, Math.random() * 200 - 100]
          }}
          transition={{
            duration: 8 + Math.random() * 4,
            repeat: Infinity,
            delay: index * 0.3,
            ease: "easeOut"
          }}
          className="absolute"
          style={{
            left: `${Math.random() * 100}%`,
            bottom: 0
          }}
        >
          <Sparkles className="w-3 h-3 text-romantic-pink" />
        </motion.div>
      ))}

      <motion.div 
        style={{ opacity }}
        className="relative h-full flex flex-col items-center justify-center px-4 sm:px-6 md:px-8 text-center"
      >
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, type: "spring", bounce: 0.5 }}
          className="mb-8 sm:mb-10 md:mb-12 relative"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 blur-2xl bg-romantic-pink/40 rounded-full"
          />
          <Heart className="relative w-20 h-20 md:w-24 md:h-24 text-romantic-pink fill-romantic-pink drop-shadow-glow" />
        </motion.div>

        <motion.h1
          variants={titleVariants}
          initial="hidden"
          animate="visible"
          className="font-script text-5xl sm:text-6xl md:text-8xl lg:text-9xl xl:text-[10rem] text-white mb-6 sm:mb-8 drop-shadow-2xl leading-tight px-2"
          style={{
            textShadow: '0 0 40px rgba(255, 201, 208, 0.5), 0 10px 30px rgba(0,0,0,0.8)'
          }}
        >
          {title.split('').map((char, index) => (
            <motion.span 
              key={index} 
              variants={letterVariants}
              className="inline-block"
              whileHover={{ 
                scale: 1.2, 
                color: '#ffc9d0',
                transition: { duration: 0.2 }
              }}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mb-10 sm:mb-12 md:mb-16 space-y-3 sm:space-y-4 px-4"
        >
          <p className="font-elegant text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-white/95 max-w-4xl mx-auto italic leading-relaxed">
            Quelques souvenirs d'un amour qui continue de grandir
          </p>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 2, duration: 1 }}
            className="h-px w-48 sm:w-56 md:w-64 mx-auto bg-gradient-to-r from-transparent via-romantic-pink to-transparent"
          />
        </motion.div>

        <motion.button
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 2.2, duration: 0.8, type: "spring" }}
          whileHover={{ 
            scale: 1.08, 
            boxShadow: "0 30px 60px rgba(255, 201, 208, 0.4), 0 0 40px rgba(255, 201, 208, 0.3)"
          }}
          whileTap={{ scale: 0.95 }}
          onClick={onEnter}
          className="group relative px-6 sm:px-8 md:px-12 py-3 sm:py-4 md:py-5 bg-gradient-to-r from-romantic-pink via-romantic-rose to-romantic-blush text-white rounded-full font-modern font-semibold text-base sm:text-lg md:text-xl shadow-luxury overflow-hidden border-2 border-white/20"
        >
          <motion.div
            className="absolute inset-0 bg-white"
            initial={{ x: "-100%", opacity: 0 }}
            whileHover={{ x: 0, opacity: 0.2 }}
            transition={{ duration: 0.4 }}
          />
          <span className="relative z-10 flex items-center gap-2 sm:gap-3">
            <Heart className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
            <span className="hidden sm:inline">Entrer dans nos souvenirs</span>
            <span className="sm:hidden">Nos souvenirs</span>
            <Heart className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
          </span>
        </motion.button>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ delay: 3, duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-8 sm:bottom-12 md:bottom-16"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="w-8 h-8 sm:w-10 sm:h-10 text-white/80" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
