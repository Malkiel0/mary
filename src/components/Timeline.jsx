import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Heart, Sparkles, Calendar, Star } from 'lucide-react'

export default function Timeline({ events }) {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  })

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])

  const icons = [Heart, Sparkles, Calendar, Star]

  return (
    <section ref={containerRef} className="py-24 px-4 md:px-8 bg-gradient-to-b from-romantic-cream to-white">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto mb-20 text-center"
      >
        <h2 className="font-script text-5xl md:text-7xl text-gray-900 mb-4">
          Notre Timeline
        </h2>
        <p className="font-elegant text-xl text-gray-600 italic">
          L'histoire de nous deux, moment par moment
        </p>
      </motion.div>

      <div className="max-w-4xl mx-auto relative">
        <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-nude-200 -translate-x-1/2" />
        
        <motion.div
          className="absolute left-1/2 top-0 w-1 bg-gradient-to-b from-romantic-pink to-nude-400 -translate-x-1/2 origin-top"
          style={{ height: lineHeight }}
        />

        <div className="space-y-24">
          {events.map((event, index) => {
            const Icon = icons[index % icons.length]
            const isLeft = index % 2 === 0

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex items-center ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}
              >
                <div className={`w-5/12 ${isLeft ? 'text-right pr-12' : 'text-left pl-12'}`}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="inline-block"
                  >
                    <div className="bg-white rounded-2xl shadow-xl p-6 border-4 border-nude-100">
                      <h3 className="font-elegant text-2xl text-gray-900 mb-4">
                        {event.title}
                      </h3>
                      <p className="font-modern text-gray-600 leading-relaxed">
                        {event.description}
                      </p>
                    </div>
                  </motion.div>
                </div>

                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", delay: index * 0.1 + 0.3 }}
                  className="absolute left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-gradient-to-br from-romantic-pink to-nude-300 flex items-center justify-center shadow-2xl border-4 border-white z-10"
                >
                  <Icon className="w-8 h-8 text-white" />
                </motion.div>

                <div className="w-5/12" />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
