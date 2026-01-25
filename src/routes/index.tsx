import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <div className="min-h-screen bg-linear-to-b from-stone-50 to-white">
      {/* Subtle grid pattern */}
      <div 
        className="fixed inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, black 1px, transparent 0)`,
          backgroundSize: '32px 32px',
        }}
      />
      
      <div className="relative max-w-2xl mx-auto px-8 py-24 md:py-32">
        {/* Header with avatar */}
        <div className="flex items-center gap-4 mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="w-16 h-16 rounded-full bg-linear-to-br from-stone-200 to-stone-300 flex items-center justify-center text-stone-600 font-semibold text-xl shadow-sm">
            SM
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-stone-900 tracking-tight">
              Sreeram Muddu
            </h1>
            <p className="text-stone-500 text-sm">Software Engineer</p>
          </div>
        </div>

        {/* Main content */}
        <div className="space-y-6 text-[17px] leading-relaxed text-stone-600 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
          <p>
            I'm a{' '}
            <Link href="https://github.com/sreeram-muddu">software engineer</Link>
            {' '}working at{' '}
            <Link href="https://www.priceline.com">Priceline</Link>
            . I specialize in building web applications with React, TypeScript, and modern tooling.
          </p>

          <p>
            Passionate yet average software engineer — constantly trying to be better at my craft.
            I enjoy working with{' '}
            <span className="text-stone-800 font-medium">GraphQL</span>,{' '}
            <span className="text-stone-800 font-medium">Next.js</span>,{' '}
            <span className="text-stone-800 font-medium">AI SDK</span>, and{' '}
            <span className="text-stone-800 font-medium">Rsbuild</span>.
          </p>

          <p>
            I studied Software Engineering at{' '}
            <span className="text-stone-800">San Jose State University</span>
            {' '}(MS) and Computer Science at{' '}
            <span className="text-stone-800">Acharya Nagarjuna University</span>
            {' '}(BS).
          </p>
        </div>

        {/* Links section */}
        <div className="mt-12 pt-8 border-t border-stone-200 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
          <div className="flex items-center gap-6">
            <SocialLink href="https://github.com/sreeram-muddu" label="GitHub">
              <GitHubIcon />
            </SocialLink>
            <SocialLink href="https://x.com/MudduSreeram" label="X / Twitter">
              <XIcon />
            </SocialLink>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-20 text-sm text-stone-400 animate-in fade-in duration-1000 delay-500">
          Built with TanStack Start
        </footer>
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
      className="text-stone-800 font-medium underline decoration-stone-300 decoration-2 underline-offset-2 hover:decoration-stone-500 transition-colors duration-200"
    >
      {children}
    </a>
  )
}

function SocialLink({ href, label, children }: Readonly<{ href: string; label: string; children: React.ReactNode }>) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group flex items-center gap-2 text-stone-500 hover:text-stone-900 transition-colors duration-200"
    >
      <span className="w-5 h-5">{children}</span>
      <span className="text-sm font-medium">{label}</span>
    </a>
  )
}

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
