import { motion } from 'framer-motion'
import { Heart, Sparkles, Flame } from 'lucide-react'

export default function IntimateGallery({ photos }) {
  const icons = [Heart, Sparkles, Flame]
  return (
    <section className="relative py-32 px-4 md:px-8 bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,201,208,0.1),transparent_70%)]" />
      <div className="absolute inset-0">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-romantic-pink/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          />
        ))}
      </div>
      <div className="relative">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto mb-24 text-center space-y-6"
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, type: "spring", bounce: 0.5 }}
          >
            <Flame className="w-20 h-20 text-romantic-rose mx-auto mb-6" />
          </motion.div>
          <h2 className="font-script text-6xl md:text-8xl lg:text-9xl text-white mb-6" style={{
            background: 'linear-gradient(135deg, #ffffff 0%, #ffc9d0 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            Moments Intimes
          </h2>
          <p className="font-elegant text-2xl md:text-3xl text-white/80 italic max-w-3xl mx-auto leading-relaxed">
            Ce que nous partageons dans le silence
          </p>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 1 }}
            className="h-1 w-48 mx-auto bg-gradient-to-r from-transparent via-romantic-rose to-transparent rounded-full"
          />
        </motion.div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {photos.map((photo, index) => {
            const Icon = icons[index % icons.length]
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 100, rotateX: -90 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ 
                  delay: index * 0.1,
                  duration: 0.8,
                  type: "spring",
                  bounce: 0.4
                }}
                className="relative group"
              >
                <motion.div
                  whileHover={{ 
                    scale: 1.1,
                    rotateY: 10,
                    rotateX: 10,
                    transition: { duration: 0.4 }
                  }}
                  className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-3xl shadow-luxury p-12 min-h-[400px] flex flex-col items-center justify-center border-2 border-romantic-pink/20 group-hover:border-romantic-pink/60 overflow-hidden transition-all duration-500"
                  style={{
                    transformStyle: 'preserve-3d',
                    perspective: '1000px'
                  }}
                >
                  <div className="absolute inset-0 opacity-5">
                    <Icon className="w-full h-full text-romantic-pink" />
                  </div>

                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: index * 0.1 + 0.3, type: "spring" }}
                    className="relative z-10 mb-8"
                  >
                    <Icon className="w-16 h-16 text-romantic-rose" />
                  </motion.div>

                  <motion.p 
                    className="relative z-10 font-elegant text-white text-xl md:text-2xl lg:text-3xl leading-relaxed italic text-center"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: index * 0.1 + 0.5 }}
                  >
                    {photo.caption}
                  </motion.p>

                  <div className="absolute top-0 right-0 w-40 h-40 bg-romantic-pink/20 rounded-full blur-3xl" />
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-romantic-rose/30 rounded-full blur-2xl" />

                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-romantic-pink/0 via-romantic-rose/0 to-romantic-pink/0 group-hover:from-romantic-pink/10 group-hover:via-romantic-rose/5 group-hover:to-romantic-pink/10 transition-all duration-700 rounded-3xl"
                  />
                </motion.div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
