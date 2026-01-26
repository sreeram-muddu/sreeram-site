import { createFileRoute } from '@tanstack/react-router'
import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const ctx = gsap.context(() => {
      // Hero entrance animations
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      
      heroTl
        .from('.hero-nav', { opacity: 0, y: -30, duration: 0.8 })
        .from('.hero-stamp', { opacity: 0, scale: 0.5, rotation: -30, duration: 0.8 }, '-=0.4')
        .from('.hero-name-line', { opacity: 0, y: 80, duration: 1, stagger: 0.15 }, '-=0.5')
        .from('.hero-scattered', { opacity: 0, y: 30, duration: 0.6, stagger: 0.1 }, '-=0.6')
        .from('.hero-photo', { opacity: 0, scale: 0.9, rotation: 5, duration: 1 }, '-=0.8')
        .from('.hero-scroll', { opacity: 0, y: 20, duration: 0.5 }, '-=0.3')
        .from('.hero-deco', { opacity: 0, scale: 0, duration: 0.8, stagger: 0.1 }, '-=1')

      // About section
      ScrollTrigger.batch('.about-reveal', {
        onEnter: (elements) => {
          gsap.from(elements, {
            opacity: 0,
            y: 50,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out',
          })
        },
        start: 'top 85%',
      })

      // Stats counters
      const statNumbers = document.querySelectorAll('.stat-number')
      statNumbers.forEach((el) => {
        const target = Number.parseInt((el as HTMLElement).dataset.value || '0', 10)
        gsap.fromTo(el, 
          { textContent: 0 },
          {
            textContent: target,
            duration: 2,
            ease: 'power2.out',
            snap: { textContent: 1 },
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
            },
          }
        )
      })

      // Contact section
      gsap.from('.contact-reveal', {
        scrollTrigger: { trigger: '.contact-section', start: 'top 70%' },
        opacity: 0,
        y: 60,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
      })

      // Floating animations for decorative elements
      gsap.to('.float-element', {
        y: -20,
        rotation: 3,
        duration: 3,
        ease: 'power1.inOut',
        yoyo: true,
        repeat: -1,
        stagger: { each: 0.5, from: 'random' },
      })

    }, containerRef)

    return () => ctx.revert()
  }, { scope: containerRef })

  return (
    <div ref={containerRef} className="relative overflow-hidden">
      {/* ═══════════════════════════════════════════════════════════
          HERO SECTION — Paper Portfolio Style
          ═══════════════════════════════════════════════════════════ */}
      <section className="section-full relative px-6 md:px-12 lg:px-16 py-8 flex flex-col">
        
        {/* Navigation */}
        <nav className="hero-nav flex justify-between items-center relative z-30">
          <div className="flex items-center gap-2">
            <span className="font-display text-2xl text-text-primary">Muddu</span>
            <span className="text-coral">·</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-text-muted">
            <span className="hidden md:inline">Bay Area, CA</span>
          </div>
          <div className="flex gap-6 text-sm">
            <a href="https://github.com/sreeram-muddu" target="_blank" rel="noopener noreferrer" className="link-underline">GitHub</a>
            <a href="https://x.com/MudduSreeram" target="_blank" rel="noopener noreferrer" className="link-underline">Twitter</a>
          </div>
        </nav>

        {/* Main Hero Content */}
        <div className="flex-1 flex items-center justify-center relative z-10 py-16 md:py-0">
          <div className="w-full max-w-7xl relative">
            
            {/* Scattered Label - Top Left */}
            <div className="hero-scattered absolute -top-8 md:top-0 left-0 md:left-[5%]">
              <span className="scattered-label transform -rotate-12">Interactive</span>
            </div>

            {/* Badge/Stamp */}
            <div className="hero-stamp stamp absolute left-[10%] md:left-[15%] top-8 md:top-16 transform -rotate-12 z-20">
              Software Engineer
            </div>

            {/* Main Name Typography */}
            <div className="text-center md:text-left md:ml-[10%] pt-24 md:pt-16">
              <h1>
                <span className="hero-name-line block hero-title text-text-primary">
                  Sreeram
                </span>
                <span className="hero-name-line block hero-title text-outline ml-0 md:ml-[15%]">
                  Muddu
                </span>
              </h1>
            </div>

            {/* Scattered Labels around the name */}
            <div className="hero-scattered absolute right-[5%] top-[20%] hidden lg:block">
              <span className="scattered-label transform rotate-6">Developer</span>
            </div>
            
            <div className="hero-scattered absolute left-[5%] bottom-[30%] hidden md:block">
              <span className="scattered-label-large text-outline-thin transform -rotate-3">Creative</span>
            </div>

            <div className="hero-scattered absolute right-[10%] bottom-[15%] hidden lg:block">
              <span className="scattered-label transform rotate-12 text-coral/60">Coder</span>
            </div>

            {/* Photo Card - Paper Style */}
            <div className="hero-photo photo-card absolute right-[5%] md:right-[8%] top-[25%] md:top-[15%] w-32 md:w-48 lg:w-56 transform rotate-3 z-20 float-element">
              <img 
                src="/headshot-on-white.jpg" 
                alt="Sreeram Muddu"
                className="aspect-square object-cover"
              />
              <div className="absolute -bottom-3 -right-3 stamp text-xs">2025</div>
            </div>

            {/* Subtitle Card - Paper Style */}
            <div className="hero-scattered paper-card paper-texture absolute left-[5%] md:left-[20%] bottom-[5%] md:bottom-[10%] p-4 md:p-6 max-w-xs transform -rotate-2 z-20">
              <p className="font-body text-sm md:text-base leading-relaxed">
                Building digital experiences at{' '}
                <a href="https://www.priceline.com" target="_blank" rel="noopener noreferrer" className="text-coral font-medium hover:underline">
                  Priceline
                </a>
                {' '}— where code meets craft.
              </p>
            </div>

            {/* Decorative Elements */}
            <div className="hero-deco absolute top-[10%] right-[35%] w-24 h-24 deco-ring opacity-30 float-element" />
            <div className="hero-deco absolute bottom-[25%] right-[25%] w-16 h-16 deco-circle-outline opacity-20" />
            <div className="hero-deco absolute top-[40%] left-[2%] w-3 h-3 bg-coral rounded-full animate-pulse-soft" />
            <div className="hero-deco absolute bottom-[40%] right-[40%] w-2 h-2 bg-text-muted rounded-full" />
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="hero-scroll flex flex-col items-center gap-2 text-text-subtle pb-8">
          <span className="text-xs uppercase tracking-[0.2em]">Scroll</span>
          <svg className="w-5 h-5 animate-scroll-hint" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 5v14M19 12l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        {/* Background decorative ring */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] md:w-[800px] md:h-[800px] border border-text-faint/30 rounded-full pointer-events-none" />
      </section>

      <div className="section-divider" />

      {/* ═══════════════════════════════════════════════════════════
          ABOUT SECTION — Paper Cards Layout
          ═══════════════════════════════════════════════════════════ */}
      <section className="about-section py-24 md:py-32 px-6 md:px-12 lg:px-16 bg-bg-secondary relative overflow-hidden">
        <div className="max-w-6xl mx-auto">
          
          {/* Section Title */}
          <div className="about-reveal mb-16 md:mb-24">
            <div className="flex items-center gap-4 mb-4">
              <span className="stamp-outline text-xs">About</span>
            </div>
            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl text-text-primary leading-tight">
              Think,{' '}
              <span className="text-coral">Create</span>
              <br />
              <span className="text-outline">Deliver</span>
            </h2>
          </div>

          {/* Content Grid */}
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start">
            
            {/* Left - Text Content */}
            <div className="space-y-8">
              <div className="about-reveal">
                <p className="font-body text-lg md:text-xl text-text-secondary leading-relaxed">
                  As a Senior Software Engineer, I'm passionate about creating iconic digital 
                  experiences through modern web technologies, thoughtful architecture, and 
                  creative problem-solving.
                </p>
              </div>

              <div className="about-reveal">
                <p className="font-body text-text-muted leading-relaxed">
                  I believe in the intersection of{' '}
                  <span className="text-text-secondary">beautiful design</span> and{' '}
                  <span className="text-text-secondary">rock-solid engineering</span>. 
                  Every line of code is an opportunity to create something meaningful.
                </p>
              </div>

              {/* Quote Card */}
              <div className="about-reveal quote-card transform rotate-1 max-w-sm">
                <p className="font-display text-xl italic text-text-dark/80 leading-relaxed">
                  Code is poetry, interfaces are art.
                </p>
              </div>

              {/* Education */}
              <div className="about-reveal pt-4 border-t border-border">
                <p className="font-body text-text-subtle text-sm leading-relaxed">
                  MS Software Engineering · San Jose State University
                  <br />
                  BS Computer Science · Acharya Nagarjuna University
                </p>
              </div>
            </div>

            {/* Right - Skills & Tags */}
            <div className="space-y-8">
              {/* Skills Paper Card */}
              <div className="about-reveal paper-card paper-texture p-6 md:p-8 transform -rotate-1">
                <h3 className="font-display text-2xl text-text-dark mb-6">Technologies</h3>
                <div className="flex flex-wrap gap-2">
                  {['React', 'TypeScript', 'GraphQL', 'Next.js', 'Node.js', 'TanStack', 'Rsbuild', 'AI SDK'].map((tech) => (
                    <span key={tech} className="px-3 py-1.5 bg-paper-dark/50 rounded-full text-sm text-text-dark/80 font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Scattered Label */}
              <div className="about-reveal hidden md:block">
                <span className="scattered-label transform rotate-3 text-text-faint">passionate yet learning</span>
              </div>

              {/* Another Card */}
              <div className="about-reveal paper-card paper-texture p-6 transform rotate-2">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-coral/20 rounded-full flex items-center justify-center">
                    <span className="text-coral text-xl">∞</span>
                  </div>
                  <div>
                    <p className="font-display text-lg text-text-dark">Always shipping</p>
                    <p className="text-sm text-text-dark/60">Building & learning every day</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-20 right-10 w-32 h-32 deco-ring opacity-10" />
        <div className="absolute bottom-20 left-10 w-48 h-48 deco-circle-outline opacity-10" />
      </section>

      <div className="section-divider" />

      {/* ═══════════════════════════════════════════════════════════
          STATS SECTION
          ═══════════════════════════════════════════════════════════ */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-16 relative">
        <div className="max-w-5xl mx-auto">
          
          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            <StatCard number={5} suffix="+" label="Years Experience" delay={0} />
            <StatCard number={10} suffix="+" label="Technologies" delay={100} />
            <StatCard number={100} suffix="M+" label="Users Impacted" delay={200} />
            <StatCard number={99} suffix="%" label="Dedication" delay={300} />
          </div>

          {/* Decorative scattered labels */}
          <div className="mt-16 flex justify-center gap-8 flex-wrap">
            <span className="scattered-label text-text-faint transform -rotate-3">pixel perfect</span>
            <span className="scattered-label text-text-faint transform rotate-2">artisan</span>
            <span className="scattered-label text-text-faint transform -rotate-6">builder</span>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ═══════════════════════════════════════════════════════════
          CONTACT SECTION — Paper Style
          ═══════════════════════════════════════════════════════════ */}
      <section className="contact-section section-full flex flex-col justify-center py-24 md:py-32 px-6 md:px-12 lg:px-16 bg-bg-secondary relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          
          <div className="contact-reveal">
            <h2 className="font-display text-4xl md:text-6xl lg:text-8xl text-text-primary leading-tight mb-4">
              Let's create
            </h2>
            <h2 className="font-display text-4xl md:text-6xl lg:text-8xl leading-tight mb-4">
              <span className="text-outline">something</span>
            </h2>
            <h2 className="font-display text-4xl md:text-6xl lg:text-8xl text-coral leading-tight">
              together
            </h2>
          </div>

          <div className="contact-reveal mt-12">
            <a href="mailto:sreeram.muddu@gmail.com" className="btn-paper text-lg">
              <span>Email Me</span>
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>

          {/* Social Links */}
          <div className="contact-reveal mt-16 flex justify-center gap-4">
            <a href="https://github.com/sreeram-muddu" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub">
              <GitHubIcon />
            </a>
            <a href="https://x.com/MudduSreeram" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Twitter">
              <XIcon />
            </a>
            <a href="https://linkedin.com/in/sreeram-muddu" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
              <LinkedInIcon />
            </a>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-1/4 left-[10%] stamp-circle float-element opacity-60">
          <span className="text-center">Made<br/>with ♥</span>
        </div>
        <div className="absolute bottom-1/4 right-[10%] w-40 h-40 deco-ring opacity-20 float-element delay-500" />
      </section>

      {/* ═══════════════════════════════════════════════════════════
          FOOTER
          ═══════════════════════════════════════════════════════════ */}
      <footer className="px-6 md:px-12 lg:px-16 py-8 border-t border-border">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <span className="font-display text-xl">Muddu</span>
            <span className="text-coral">©</span>
            <span className="text-text-subtle text-sm">2025</span>
          </div>

          <div className="text-sm text-text-subtle">
            Built with <span className="text-coral">TanStack Start</span>
          </div>

          <div className="flex gap-6 text-sm">
            <a href="https://github.com/sreeram-muddu" target="_blank" rel="noopener noreferrer" className="link-underline text-text-subtle">
              GitHub
            </a>
            <span className="text-text-faint">·</span>
            <a href="https://x.com/MudduSreeram" target="_blank" rel="noopener noreferrer" className="link-underline text-text-subtle">
              Twitter
            </a>
            <span className="text-text-faint">·</span>
            <a href="https://linkedin.com/in/sreeram-muddu" target="_blank" rel="noopener noreferrer" className="link-underline text-text-subtle">
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   COMPONENTS
   ═══════════════════════════════════════════════════════════ */

function StatCard({ 
  number, 
  suffix = '', 
  label,
  delay = 0,
}: Readonly<{ 
  number: number
  suffix?: string
  label: string
  delay?: number
}>) {
  return (
    <div className="about-reveal text-center" style={{ animationDelay: `${delay}ms` }}>
      <div className="font-display text-4xl md:text-5xl lg:text-6xl text-text-primary mb-2">
        <span className="stat-number" data-value={number}>0</span>
        <span className="text-coral">{suffix}</span>
      </div>
      <p className="font-body text-text-muted text-xs md:text-sm uppercase tracking-wider">
        {label}
      </p>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   ICONS
   ═══════════════════════════════════════════════════════════ */

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
    </svg>
  )
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  )
}
