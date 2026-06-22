import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'

export default function Gallery({ photos }) {
  return (
    <section className="relative py-32 px-4 md:px-8 bg-gradient-to-b from-white via-romantic-cream/30 to-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,201,208,0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,179,193,0.1),transparent_50%)]" />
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
            Nos Photos
          </h2>
          <p className="font-elegant text-2xl md:text-3xl text-gray-600 italic max-w-3xl mx-auto leading-relaxed">
            Chaque image raconte un moment unique de notre histoire
          </p>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 1 }}
            className="h-1 w-48 mx-auto bg-gradient-to-r from-transparent via-romantic-rose to-transparent rounded-full"
          />
        </motion.div>

        <div className="max-w-7xl mx-auto columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-8 space-y-8">
          {photos.map((photo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ 
                delay: index * 0.08,
                duration: 0.6,
                type: "spring",
                bounce: 0.3
              }}
              className="break-inside-avoid group"
            >
              <motion.div
                whileHover={{ 
                  y: -12,
                  transition: { duration: 0.4 }
                }}
                className="relative overflow-hidden rounded-3xl shadow-luxury bg-white p-4 hover:shadow-glow transition-shadow duration-500"
              >
                <div className="relative overflow-hidden rounded-2xl">
                  <motion.img
                    src={photo.src}
                    alt={photo.caption}
                    className="w-full h-auto object-cover"
                    whileHover={{ scale: 1.15 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-br from-romantic-pink/0 via-transparent to-romantic-rose/0 group-hover:from-romantic-pink/10 group-hover:to-romantic-rose/10 transition-all duration-500" />
                </div>
                
                {photo.caption && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent flex items-end p-8 rounded-3xl"
                  >
                    <div className="space-y-2">
                      <div className="h-px w-16 bg-romantic-pink" />
                      <p className="font-elegant text-white text-base md:text-lg lg:text-xl italic leading-relaxed">
                        {photo.caption}
                      </p>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
