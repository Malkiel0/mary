import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

export default function VideoModal({ memory, onClose, onNext, onPrev, hasNext, hasPrev }) {
  const videoRef = useRef(null)

  useEffect(() => {
    if (memory?.type === 'video' && videoRef.current) {
      videoRef.current.play()
    }
  }, [memory])

  if (!memory) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black p-4 md:p-8"
        onClick={onClose}
      >
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          onClick={onClose}
          className="absolute top-4 right-4 md:top-8 md:right-8 w-14 h-14 md:w-16 md:h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/30 transition-colors z-10 shadow-luxury"
        >
          <X size={28} />
        </motion.button>

        {hasPrev && (
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.1, x: -5 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation()
              onPrev()
            }}
            className="absolute left-2 md:left-8 top-1/2 -translate-y-1/2 w-14 h-14 md:w-16 md:h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/30 transition-colors z-10 shadow-luxury"
          >
            <ChevronLeft size={28} />
          </motion.button>
        )}

        {hasNext && (
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.1, x: 5 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation()
              onNext()
            }}
            className="absolute right-2 md:right-8 top-1/2 -translate-y-1/2 w-14 h-14 md:w-16 md:h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/30 transition-colors z-10 shadow-luxury"
          >
            <ChevronRight size={28} />
          </motion.button>
        )}

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: "spring", damping: 25 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-7xl mx-auto"
        >
          {memory.type === 'image' && (
            <img
              src={memory.src}
              alt={memory.title}
              className="w-full max-h-[85vh] object-contain rounded-xl md:rounded-3xl shadow-luxury"
            />
          )}

          {memory.type === 'video' && (
            <video
              ref={videoRef}
              src={memory.src}
              controls
              playsInline
              className="w-full max-h-[85vh] object-contain rounded-xl md:rounded-3xl shadow-luxury bg-black"
              autoPlay
              controlsList="nodownload"
            />
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 md:mt-8 text-center px-4"
          >
            <h3 className="font-elegant text-xl md:text-3xl text-white mb-3">{memory.title}</h3>
            {memory.message && (
              <p className="font-modern text-base md:text-xl text-white/90 italic max-w-3xl mx-auto">{memory.message}</p>
            )}
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
