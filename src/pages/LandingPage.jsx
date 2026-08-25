import { motion } from 'framer-motion'
import Navbar from '../components/landing/Navbar'
import Hero from '../components/landing/Hero'
import Features from '../components/landing/Features'
import HowItWorks from '../components/landing/HowItWorks'
import FaqSection from '../components/landing/FaqSection'
import CTASection from '../components/landing/CTASection'
import Footer from '../components/landing/Footer'

export default function LandingPage() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      className="relative min-h-screen overflow-x-clip bg-background"
    >
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <FaqSection />
      <CTASection />
      <Footer />
    </motion.main>
  )
}
