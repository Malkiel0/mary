import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Maximize2, Heart } from 'lucide-react'

export default function MemoryCard({ memory, onOpenModal }) {
  const [isFlipped, setIsFlipped] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  const handleClick = () => {
    if (memory.type === 'message') {
      setIsFlipped(!isFlipped)
    } else {
      onOpenModal(memory)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 80, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
      className="perspective-1000 group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.8, type: "spring", bounce: 0.2 }}
        className="relative w-full aspect-[3/4] cursor-pointer preserve-3d"
        onClick={handleClick}
        whileHover={{ 
          scale: 1.05, 
          rotate: isHovered ? 3 : 0,
          y: -10,
          transition: { duration: 0.4 }
        }}
      >
        <div className="absolute inset-0 backface-hidden">
          <div className="relative h-full bg-white rounded-3xl shadow-luxury overflow-hidden border-[12px] border-white group-hover:border-romantic-pink/30 transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-romantic-pink/5 via-transparent to-romantic-rose/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            {memory.type === 'image' && (
              <motion.img
                src={memory.src}
                alt={memory.title}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.6 }}
              />
            )}

            {memory.type === 'video' && (
              <div className="relative w-full h-full bg-black">
                <video
                  src={memory.src}
                  className="w-full h-full object-cover"
                  muted
                  loop
                  playsInline
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex items-center justify-center">
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    className="relative"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 rounded-full bg-romantic-pink/30 blur-xl"
                    />
                    <div className="relative w-20 h-20 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center shadow-luxury border-2 border-romantic-pink/30">
                      <Play className="w-10 h-10 text-romantic-rose ml-1" />
                    </div>
                  </motion.div>
                </div>
              </div>
            )}

            {memory.type === 'message' && (
              <div className="relative w-full h-full bg-gradient-to-br from-romantic-cream via-white to-romantic-pink/10 flex items-center justify-center p-8 overflow-hidden">
                <motion.div
                  animate={{ 
                    rotate: 360,
                    scale: [1, 1.2, 1]
                  }}
                  transition={{ 
                    rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                    scale: { duration: 3, repeat: Infinity, ease: "easeInOut" }
                  }}
                  className="absolute inset-0 opacity-10"
                >
                  <Heart className="w-full h-full text-romantic-pink" />
                </motion.div>
                <Heart className="relative w-32 h-32 text-romantic-rose/40 fill-romantic-rose/20" />
              </div>
            )}

            <AnimatePresence>
              {isHovered && memory.caption && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 30 }}
                  className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-8 backdrop-blur-sm"
                >
                  <p className="font-elegant text-white text-base md:text-lg italic leading-relaxed">
                    {memory.caption}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {memory.type !== 'message' && (
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ 
                  opacity: isHovered ? 1 : 0,
                  scale: isHovered ? 1 : 0
                }}
                className="absolute top-6 right-6"
              >
                <div className="w-12 h-12 rounded-full bg-white/95 backdrop-blur-md flex items-center justify-center shadow-lg border border-romantic-pink/20">
                  <Maximize2 className="w-6 h-6 text-romantic-rose" />
                </div>
              </motion.div>
            )}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-4 sm:mt-5 md:mt-6 text-center px-2"
          >
            <h3 className="font-elegant text-lg sm:text-xl md:text-2xl text-gray-900 group-hover:text-romantic-rose transition-colors duration-300">
              {memory.title}
            </h3>
          </motion.div>
        </div>

        {memory.type === 'message' && (
          <div className="absolute inset-0 backface-hidden rotate-y-180">
            <div className="h-full bg-gradient-to-br from-romantic-cream via-white to-romantic-pink/10 rounded-3xl shadow-luxury p-6 sm:p-8 md:p-10 flex items-center justify-center border-[8px] sm:border-[10px] md:border-[12px] border-white relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,201,208,0.1),transparent_50%)]" />
              <div className="relative text-center space-y-4 sm:space-y-5 md:space-y-6">
                <Heart className="w-10 h-10 sm:w-12 sm:h-12 text-romantic-rose fill-romantic-rose/30 mx-auto" />
                <p className="font-elegant text-gray-800 text-lg sm:text-xl md:text-2xl lg:text-3xl leading-relaxed italic">
                  {memory.message}
                </p>
                <div className="h-px w-24 sm:w-28 md:w-32 mx-auto bg-gradient-to-r from-transparent via-romantic-rose to-transparent" />
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}
