import { useEffect, useRef, useState, useCallback } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Header from './components/Header'
import Hero from './components/Hero'
import AboutSection from './components/AboutSection'
import WorkGrid from './components/WorkGrid'
import CaseStudies from './components/CaseStudies'
import CreativeShowcase from './components/CreativeShowcase'
import FunnelSection from './components/FunnelSection'
import PerformanceDashboard from './components/PerformanceDashboard'
import ApproachSection from './components/ApproachSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import { SITE_CONFIG } from './data/siteConfig'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const lenisRef = useRef(null)
  const [activeSection, setActiveSection] = useState('')
  const [selectedWorkId, setSelectedWorkId] = useState('khatri-estates')
  const [expandedCaseIds, setExpandedCaseIds] = useState(['khatri-estates'])
  const [activeCreativeBrandId, setActiveCreativeBrandId] = useState('khatri-estates')

  // Lenis smooth scroll + GSAP ScrollTrigger integration with prefers-reduced-motion guard
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let lenis = null
    let tickerFn = null

    if (!prefersReducedMotion) {
      lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      })
      lenisRef.current = lenis
      lenis.on('scroll', ScrollTrigger.update)

      tickerFn = (time) => {
        lenis.raf(time * 1000)
      }
      gsap.ticker.add(tickerFn)
      gsap.ticker.lagSmoothing(0)
    }

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) return
      const sections = gsap.utils.toArray('[data-reveal]')
      sections.forEach((section) => {
        gsap.fromTo(
          section,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 86%',
              once: true,
            },
          },
        )
      })
    })

    return () => {
      ctx.revert()
      if (tickerFn) gsap.ticker.remove(tickerFn)
      if (lenis) {
        lenis.destroy()
        lenisRef.current = null
      }
    }
  }, [])

  // Deterministic scroll-spy tracking across variable-height sections
  useEffect(() => {
    const sectionIds = SITE_CONFIG.navLinks.map((l) => l.id)
    let rafId = null

    const updateActive = () => {
      if (window.scrollY < 160) {
        setActiveSection('')
        return
      }

      const threshold = 160
      let current = sectionIds[0]
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= threshold) {
          current = id
        }
      }

      // Highlight Contact when scrolled to bottom of page
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = 'contact'
      }

      setActiveSection(current)
    }

    const onScroll = () => {
      if (rafId !== null) cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(updateActive)
    }

    updateActive()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const scrollToId = useCallback((id) => {
    const target = document.getElementById(id)
    if (!target) return

    if (SITE_CONFIG.navLinks.some((link) => link.id === id)) {
      setActiveSection(id)
    } else if (id === 'top') {
      setActiveSection('')
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -64 })
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  const handleSelectCaseStudy = useCallback(
    (brandId) => {
      setSelectedWorkId(brandId)
      setExpandedCaseIds((prev) => (prev.includes(brandId) ? prev : [...prev, brandId]))
      setTimeout(() => {
        scrollToId(`case-${brandId}`)
      }, 60)
    },
    [scrollToId],
  )

  const handleToggleExpand = useCallback((brandId) => {
    setExpandedCaseIds((prev) =>
      prev.includes(brandId) ? prev.filter((id) => id !== brandId) : [...prev, brandId],
    )
  }, [])

  const handleExpandOnly = useCallback(
    (brandId) => {
      setSelectedWorkId(brandId)
      setExpandedCaseIds([brandId])
      setTimeout(() => {
        scrollToId(`case-${brandId}`)
      }, 60)
    },
    [scrollToId],
  )

  const handleInspectCreatives = useCallback(
    (brandId) => {
      setActiveCreativeBrandId(brandId)
      setTimeout(() => {
        scrollToId('creative')
      }, 50)
    },
    [scrollToId],
  )

  return (
    <div className="min-h-screen bg-white text-[#111827] selection:bg-[#155EEF]/15 selection:text-[#155EEF]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#155EEF] focus:text-white focus:text-sm"
      >
        Skip to main content
      </a>

      <Header activeSection={activeSection} onNavigate={scrollToId} />

      <main id="main-content">
        <Hero onNavigate={scrollToId} />
        <AboutSection />
        <WorkGrid
          selectedBrandId={selectedWorkId}
          onSelectCaseStudy={handleSelectCaseStudy}
        />
        <CaseStudies
          expandedIds={expandedCaseIds}
          onToggleExpand={handleToggleExpand}
          onExpandOnly={handleExpandOnly}
          onInspectCreatives={handleInspectCreatives}
        />
        <CreativeShowcase
          activeBrandId={activeCreativeBrandId}
          onChangeBrand={setActiveCreativeBrandId}
        />
        <FunnelSection />
        <PerformanceDashboard />
        <ApproachSection />
        <ContactSection />
      </main>

      <Footer onNavigate={scrollToId} />
    </div>
  )
}
