"use client"

import { motion } from "motion/react"
import { TestimonialsColumn } from "@/components/testimonials-columns-1"

const testimonials = [
  { text: "Most beautiful place I've ever visited. The living root bridges are unreal.", image: "https://randomuser.me/api/portraits/women/1.jpg", name: "Rahul S.", role: "Delhi" },
  { text: "Dawki river blew my mind. The water is so clear you can see the bottom.", image: "https://randomuser.me/api/portraits/men/2.jpg", name: "Priya M.", role: "Mumbai" },
  { text: "Meghalaya is truly the abode of clouds. Magical experience.", image: "https://randomuser.me/api/portraits/women/3.jpg", name: "James K.", role: "London" },
  { text: "Mawlynnong village is incredibly clean and welcoming.", image: "https://randomuser.me/api/portraits/men/4.jpg", name: "Anita R.", role: "Bangalore" },
  { text: "Cherrapunji waterfalls during monsoon is a once in a lifetime sight.", image: "https://randomuser.me/api/portraits/women/5.jpg", name: "David L.", role: "Singapore" },
  { text: "The living root bridges are unlike anything I've seen anywhere in the world.", image: "https://randomuser.me/api/portraits/men/6.jpg", name: "Sara T.", role: "Paris" },
  { text: "Shillong has such a unique vibe, the music scene there is incredible.", image: "https://randomuser.me/api/portraits/women/7.jpg", name: "Kiran B.", role: "Hyderabad" },
  { text: "Stayed in a village homestay, the hospitality was world class.", image: "https://randomuser.me/api/portraits/men/8.jpg", name: "Mike L.", role: "Sydney" },
  { text: "The cleanest village I've ever visited. Mawlynnong is unreal.", image: "https://randomuser.me/api/portraits/women/9.jpg", name: "Neha R.", role: "Chennai" },
]

const firstColumn = testimonials.slice(0, 3)
const secondColumn = testimonials.slice(3, 6)
const thirdColumn = testimonials.slice(6, 9)

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative my-20 bg-[#f4f8f5]">
      <div className="container z-10 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center max-w-[540px] mx-auto"
        >
          <div className="flex justify-center">
            <div className="border py-1 px-4 rounded-lg">Testimonials</div>
          </div>
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-tighter mt-5">
            What Travellers Say
          </h2>
          <p className="text-center mt-5 opacity-75">
            Real experiences from people who've explored Meghalaya.
          </p>
        </motion.div>

        <div className="flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)] max-h-[740px] overflow-hidden">
          <TestimonialsColumn testimonials={firstColumn} duration={15} />
          <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={19} />
          <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={17} />
        </div>
      </div>
    </section>
  )
}