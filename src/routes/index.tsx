import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <div className="grain-overlay min-h-screen bg-noir relative overflow-hidden">
      {/* Ambient glow effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {/* Top-right golden glow */}
        <div 
          className="absolute -top-[40%] -right-[20%] w-[70%] h-[70%] rounded-full animate-glow"
          style={{
            background: 'radial-gradient(circle, rgba(212, 175, 55, 0.15) 0%, transparent 70%)',
          }}
        />
        {/* Bottom-left subtle glow */}
        <div 
          className="absolute -bottom-[30%] -left-[20%] w-[60%] h-[60%] rounded-full animate-glow delay-1000"
          style={{
            background: 'radial-gradient(circle, rgba(180, 140, 40, 0.08) 0%, transparent 70%)',
          }}
        />
      </div>
      
      {/* Main content */}
      <div className="relative z-10 min-h-screen flex flex-col justify-center px-8 md:px-16 lg:px-24 py-20">
        <div className="max-w-3xl">
          
          {/* Elegant intro line */}
          <div className="animate-curtain-rise mb-8">
            <span className="inline-flex items-center gap-3 text-champagne-muted text-sm tracking-[0.3em] uppercase font-body">
              <span className="w-12 h-px bg-linear-to-r from-champagne/50 to-transparent" />
              Software Engineer
            </span>
          </div>

          {/* Name - dramatic serif typography */}
          <h1 className="animate-curtain-rise delay-200 font-display text-cream mb-6">
            <span className="block text-6xl md:text-7xl lg:text-8xl font-light tracking-tight leading-[0.9]">
              Sreeram
            </span>
            <span className="block text-6xl md:text-7xl lg:text-8xl font-light tracking-tight leading-[0.9] text-champagne">
              Muddu
            </span>
          </h1>

          {/* Tagline */}
          <p className="animate-slide-up delay-400 font-display text-2xl md:text-3xl text-cream-muted font-light italic mb-16 max-w-xl leading-relaxed">
            Crafting digital experiences with precision & passion
          </p>

          {/* Bio content */}
          <div className="animate-slide-up delay-500 space-y-6 text-lg text-cream-subtle font-body font-light leading-relaxed max-w-2xl">
            <p>
              Building at{' '}
              <Link href="https://www.priceline.com">Priceline</Link>
              , where I architect web applications that serve millions. I specialize in{' '}
              <Highlight>React</Highlight>,{' '}
              <Highlight>TypeScript</Highlight>, and the modern tooling that makes exceptional experiences possible.
            </p>

            <p>
              My craft spans{' '}
              <Highlight>GraphQL</Highlight>,{' '}
              <Highlight>Next.js</Highlight>,{' '}
              <Highlight>AI SDK</Highlight>, and{' '}
              <Highlight>Rsbuild</Highlight>
              —always exploring the cutting edge while honoring the fundamentals.
            </p>

            <p className="text-cream-faint">
              MS in Software Engineering from San Jose State University.
              <br />
              BS in Computer Science from Acharya Nagarjuna University.
            </p>
          </div>

          {/* Decorative divider */}
          <div className="animate-fade-soft delay-700 my-16 flex items-center gap-4">
            <div className="h-px flex-1 bg-linear-to-r from-transparent via-champagne/30 to-transparent" />
            <div className="w-2 h-2 rotate-45 border border-champagne/40" />
            <div className="h-px flex-1 bg-linear-to-r from-transparent via-champagne/30 to-transparent" />
          </div>

          {/* Social links */}
          <div className="animate-slide-up delay-800 flex items-center gap-8">
            <SocialLink href="https://github.com/sreeram-muddu" label="GitHub">
              <GitHubIcon />
            </SocialLink>
            <SocialLink href="https://x.com/MudduSreeram" label="X">
              <XIcon />
            </SocialLink>
          </div>

        </div>
      </div>

      {/* Footer - bottom left corner */}
      <footer className="animate-fade-soft delay-1200 absolute bottom-8 left-8 md:left-16 lg:left-24">
        <p className="text-xs text-cream-faint font-body tracking-widest uppercase">
          Built with TanStack Start
        </p>
      </footer>

      {/* Decorative corner accent */}
      <div className="animate-fade-soft delay-1000 absolute bottom-0 right-0 w-64 h-64 pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-full h-full opacity-10">
          <path 
            d="M100 0 L100 100 L0 100" 
            fill="none" 
            stroke="url(#cornerGradient)" 
            strokeWidth="0.5"
          />
          <defs>
            <linearGradient id="cornerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#d4af37" stopOpacity="0" />
              <stop offset="100%" stopColor="#d4af37" stopOpacity="1" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  )
}

function Link({ href, children }: Readonly<{ href: string; children: React.ReactNode }>) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="link-luxe text-cream font-normal"
    >
      {children}
    </a>
  )
}

function Highlight({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <span className="text-champagne font-medium transition-all duration-300 hover:text-champagne-light cursor-default">
      {children}
    </span>
  )
}

function SocialLink({ href, label, children }: Readonly<{ href: string; label: string; children: React.ReactNode }>) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="social-luxe group flex items-center gap-3 text-cream-subtle"
    >
      <span className="w-5 h-5">{children}</span>
      <span className="text-sm font-body tracking-wide">{label}</span>
    </a>
  )
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 transition-all duration-300">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
    </svg>
  )
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 transition-all duration-300">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  )
}
