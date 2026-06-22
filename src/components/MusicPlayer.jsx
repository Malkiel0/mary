import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Pause, Volume2, VolumeX } from 'lucide-react'

export default function MusicPlayer({ musicSrc }) {
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(false)
  const [showControls, setShowControls] = useState(false)
  const [hasError, setHasError] = useState(false)
  const [userInteracted, setUserInteracted] = useState(false)
  const audioRef = useRef(null)

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.3
      
      audioRef.current.addEventListener('error', () => {
        setHasError(true)
        setIsPlaying(false)
      })

      // Tentative de démarrage automatique
      const tryAutoplay = async () => {
        try {
          await audioRef.current.play()
          setIsPlaying(true)
          setUserInteracted(true)
        } catch (error) {
          // Autoplay bloqué, on attend l'interaction
          setIsPlaying(false)
        }
      }

      const timer = setTimeout(tryAutoplay, 500)

      // Démarrer au premier clic ou scroll
      const startOnInteraction = async () => {
        if (!userInteracted && audioRef.current && !hasError) {
          try {
            await audioRef.current.play()
            setIsPlaying(true)
            setUserInteracted(true)
          } catch (error) {
            // Ignore
          }
        }
      }

      document.addEventListener('click', startOnInteraction, { once: true })
      document.addEventListener('touchstart', startOnInteraction, { once: true })

      return () => {
        clearTimeout(timer)
        document.removeEventListener('click', startOnInteraction)
        document.removeEventListener('touchstart', startOnInteraction)
      }
    }
  }, [hasError, userInteracted])

  const togglePlay = async () => {
    if (audioRef.current && !hasError) {
      try {
        if (isPlaying) {
          audioRef.current.pause()
          setIsPlaying(false)
        } else {
          await audioRef.current.play()
          setIsPlaying(true)
        }
      } catch (error) {
        console.log('Erreur lecture audio:', error)
        setHasError(true)
        setIsPlaying(false)
      }
    }
  }

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  return (
    <>
      <audio ref={audioRef} loop autoPlay>
        <source src={musicSrc} type="audio/mpeg" />
      </audio>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="fixed bottom-8 right-8 z-50"
        onMouseEnter={() => setShowControls(true)}
        onMouseLeave={() => setShowControls(false)}
      >
        <div className="flex items-center gap-3 bg-white/95 backdrop-blur-lg rounded-full shadow-luxury px-5 py-4 border-2 border-romantic-pink/20 hover:border-romantic-pink/40 transition-all duration-300">
          {hasError && showControls && (
            <motion.span
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              className="text-xs text-gray-500 whitespace-nowrap"
            >
              Ajoutez votre musique
            </motion.span>
          )}
          <motion.button
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            onClick={togglePlay}
            disabled={hasError}
            className={`w-12 h-12 rounded-full bg-gradient-to-br from-romantic-pink via-romantic-rose to-romantic-blush flex items-center justify-center text-white shadow-luxury ${
              hasError ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-glow'
            }`}
          >
            {isPlaying ? <Pause size={20} /> : <Play size={20} className="ml-0.5" />}
          </motion.button>

          <AnimatePresence>
            {showControls && (
              <motion.button
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={toggleMute}
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </>
  )
}
