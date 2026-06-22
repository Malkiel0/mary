import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import Hero from './components/Hero'
import MusicPlayer from './components/MusicPlayer'
import MemoryCard from './components/MemoryCard'
import VideoModal from './components/VideoModal'
import Gallery from './components/Gallery'
import LoveLetter from './components/LoveLetter'
import IntimateGallery from './components/IntimateGallery'
import Timeline from './components/Timeline'
import Footer from './components/Footer'
import {
  heroData,
  musicData,
  memoriesData,
  galleryPhotos,
  loveLetters,
  intimatePhotos,
  timelineEvents
} from './data'

function App() {
  const [hasEntered, setHasEntered] = useState(false)
  const [selectedMemory, setSelectedMemory] = useState(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const contentRef = useRef(null)

  const handleEnter = () => {
    setHasEntered(true)
    setTimeout(() => {
      contentRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }

  const handleRestart = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openModal = (memory) => {
    const index = memoriesData.findIndex(m => m === memory)
    setCurrentIndex(index)
    setSelectedMemory(memory)
  }

  const closeModal = () => {
    setSelectedMemory(null)
  }

  const nextMemory = () => {
    const mediaMemories = memoriesData.filter(m => m.type !== 'message')
    const currentMediaIndex = mediaMemories.findIndex(m => m === selectedMemory)
    if (currentMediaIndex < mediaMemories.length - 1) {
      setSelectedMemory(mediaMemories[currentMediaIndex + 1])
    }
  }

  const prevMemory = () => {
    const mediaMemories = memoriesData.filter(m => m.type !== 'message')
    const currentMediaIndex = mediaMemories.findIndex(m => m === selectedMemory)
    if (currentMediaIndex > 0) {
      setSelectedMemory(mediaMemories[currentMediaIndex - 1])
    }
  }

  const mediaMemories = memoriesData.filter(m => m.type !== 'message')
  const currentMediaIndex = selectedMemory ? mediaMemories.findIndex(m => m === selectedMemory) : -1

  return (
    <div className="min-h-screen">
      <Hero backgroundImage={heroData.backgroundImage} onEnter={handleEnter} />

      <MusicPlayer musicSrc={musicData.src} />

      {hasEntered && (
        <motion.div
          ref={contentRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <section className="py-24 px-4 md:px-8 bg-white">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-7xl mx-auto mb-16 text-center"
            >
              <h2 className="font-script text-5xl md:text-7xl text-gray-900 mb-4">
                Nos Moments
              </h2>
              <p className="font-elegant text-xl text-gray-600 italic">
                Chaque souvenir est une étoile dans notre ciel
              </p>
            </motion.div>

            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {memoriesData.map((memory, index) => (
                <MemoryCard
                  key={index}
                  memory={memory}
                  onOpenModal={openModal}
                />
              ))}
            </div>
          </section>

          <Gallery photos={galleryPhotos} />

          <LoveLetter letters={loveLetters} />

          <IntimateGallery photos={intimatePhotos} />

          <Timeline events={timelineEvents} />

          <Footer onRestart={handleRestart} />
        </motion.div>
      )}

      {selectedMemory && (
        <VideoModal
          memory={selectedMemory}
          onClose={closeModal}
          onNext={nextMemory}
          onPrev={prevMemory}
          hasNext={currentMediaIndex < mediaMemories.length - 1}
          hasPrev={currentMediaIndex > 0}
        />
      )}
    </div>
  )
}

export default App
