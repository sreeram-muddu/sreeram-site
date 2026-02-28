import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/')({
  component: Home,
})

type Person = {
  id: string
  name: string
  emoji: string
  color: string
  trait: string
  traitEmoji: string
  bio: string
}

const PEOPLE: Record<string, Person> = {
  sreeram: {
    id: 'sreeram',
    name: 'Sreeram',
    emoji: '\u{1F9D0}',
    color: '#e07856',
    trait: 'Guy with a laptop',
    traitEmoji: '\u{1F4BB}',
    bio: 'Works in tech somewhere. Mostly just forwards links to the group.',
  },
  chaitu: {
    id: 'chaitu',
    name: 'Chaitu',
    emoji: '\u{1F60E}',
    color: '#34d399',
    trait: 'The Chill One',
    traitEmoji: '\u{2615}',
    bio: 'Zero job stress, permanently happy. The kind of calm that makes everyone else nervous.',
  },
  subbu: {
    id: 'subbu',
    name: 'Subbu',
    emoji: '\u{1F985}',
    color: '#fbbf24',
    trait: 'The Free Spirit',
    traitEmoji: '\u{1F54A}\u{FE0F}',
    bio: 'Free-spirited soul who asks the questions everyone else is afraid to.',
  },
  saikiran: {
    id: 'saikiran',
    name: 'Saikiran',
    emoji: '\u{1F4BC}',
    color: '#a78bfa',
    trait: 'The Businessman',
    traitEmoji: '\u{1F4B0}',
    bio: "Born entrepreneur. Already thinking three moves ahead.",
  },
  teja: {
    id: 'teja',
    name: 'Teja',
    emoji: '\u{1F680}',
    color: '#4ade80',
    trait: 'The Visionary',
    traitEmoji: '\u{1F4C8}',
    bio: 'Investor, builder, questioner. Puts money where his mouth is.',
  },
  srikanth: {
    id: 'srikanth',
    name: 'Srikanth',
    emoji: '\u{1F331}',
    color: '#60a5fa',
    trait: 'The Grower',
    traitEmoji: '\u{1F4AA}',
    bio: 'Every day is a chance to level up. Never stops learning.',
  },
}

type ChatMessage = {
  person: string
  text: string
  translation?: string
  time: string
  highlighted?: boolean
}

type ChatSection = {
  title: string
  emoji: string
  subtitle: string
  messages: ChatMessage[]
}

const CHAT_SECTIONS: ChatSection[] = [
  {
    title: 'The News Drops',
    emoji: '\u{1F4A3}',
    subtitle: 'A Klarna CEO link lands in the group. 4,000 jobs gone. The mood shifts instantly.',
    messages: [
      {
        person: 'sreeram',
        text: "today we're making one of the hardest decisions in the history of our company: we're reducing our organization by nearly half, from over 10,000 people to just under 6,000.",
        time: '9:53 PM, Feb 26',
        highlighted: true,
      },
      {
        person: 'sreeram',
        text: "we're not making this decision because we're in trouble. our business is strong... but something has changed. the intelligence tools we're creating, paired with smaller teams, are enabling a new way of working",
        time: '9:54 PM',
        highlighted: true,
      },
      {
        person: 'chaitu',
        text: 'Endhuku sympothy dengatanika?',
        translation: 'Why is he trying to gain sympathy?',
        time: '9:53 PM',
      },
      {
        person: 'chaitu',
        text: 'India lo job losses undavu antunnaru mari CEOs',
        translation: "CEOs are saying there won't be job losses in India",
        time: '9:54 PM',
      },
      {
        person: 'chaitu',
        text: 'Chudali',
        translation: "Let's see...",
        time: '9:54 PM',
      },
      {
        person: 'sreeram',
        text: 'Ekdaa ainaa tappavu.. higher salaries kabbatii west lo start avthay next india lo',
        translation: "You're wrong for once.. higher salaries mean it starts in the West, then India",
        time: '9:55 PM',
        highlighted: true,
      },
      {
        person: 'chaitu',
        text: 'India lo already employment thakkuva.',
        translation: 'India already has low employment.',
        time: '9:57 PM',
      },
    ],
  },
  {
    title: 'But What About India?',
    emoji: '\u{1F1EE}\u{1F1F3}',
    subtitle: 'Education, skills, traditional jobs \u2014 what survives when AI eats everything?',
    messages: [
      {
        person: 'chaitu',
        text: 'Inka education bokka emo jobs lekapothe future lo',
        translation: 'Education might become useless if there are no jobs in the future',
        time: '10:09 PM',
        highlighted: true,
      },
      {
        person: 'chaitu',
        text: 'Skills nerpinchali emyna',
        translation: 'Need to teach some skills at least',
        time: '10:09 PM',
      },
      {
        person: 'sreeram',
        text: 'Hmmm avnuu',
        translation: 'Hmm yeah true',
        time: '10:17 PM',
      },
      {
        person: 'sreeram',
        text: 'Business cheyali',
        translation: 'Need to do business',
        time: '10:18 PM',
      },
      {
        person: 'sreeram',
        text: 'Ade kuda AI kill cheyaleni business.. kanee ade possible avvademo',
        translation: "Business that AI can't kill.. but that might not be possible",
        time: '10:19 PM',
        highlighted: true,
      },
      {
        person: 'chaitu',
        text: 'Old indian kula vrutthulu. Dhinni evi beat cheyyalevu',
        translation: "Old Indian traditional occupations. Nothing can beat these.",
        time: '10:21 PM',
      },
      {
        person: 'sreeram',
        text: 'Example?',
        time: '10:22 PM',
      },
      {
        person: 'sreeram',
        text: 'Cooking, farming annii cheseyochuu AI tho emi migalduu',
        translation: "AI can do cooking, farming too... what's left?",
        time: '10:23 PM',
      },
    ],
  },
  {
    title: 'The Existential Question',
    emoji: '\u{1F30C}',
    subtitle: 'Past midnight. Subbu asks what everyone is really thinking.',
    messages: [
      {
        person: 'subbu',
        text: 'okkate question ra muddi.. pls answer it genuinely\n\nipdu layoff aythe us nundi dengeyali anna badha natramena nedhi?? bcz nuv india vasthe comfortable life undochu with whatever savings or assets u have...',
        translation: "One question Muddi.. answer genuinely. If you get laid off, is the pain about having to leave the US? You could live comfortably in India with your savings...",
        time: '12:14 AM, Feb 27',
        highlighted: true,
      },
      {
        person: 'subbu',
        text: 'US lo ne undalsindhey anna nee strong fixation nundi ee insecurity vachindemo ani naa doubt',
        translation: "My doubt is whether this insecurity comes from your fixation on staying in the US",
        time: '12:15 AM',
      },
      {
        person: 'subbu',
        text: 'us ayna india ayna okay ani nuv ankuntey u r free from layoff thoughts',
        translation: "If you're okay with either US or India, you're free from layoff anxiety",
        time: '12:16 AM',
        highlighted: true,
      },
      {
        person: 'sreeram',
        text: 'Nijam ledu raa',
        translation: "That's not true",
        time: '8:05 AM',
      },
      {
        person: 'sreeram',
        text: 'Still work cheyali',
        translation: 'Still need to work regardless',
        time: '8:05 AM',
      },
      {
        person: 'subbu',
        text: 'u dont have to struggle like us antnaa',
        translation: "I'm saying you don't have to struggle like us",
        time: '8:10 AM',
      },
      {
        person: 'chaitu',
        text: 'Clean air and water lekunda bidda ela bathukuthadu ra',
        translation: 'How will the kid survive without clean air and water?',
        time: '8:27 AM',
      },
      {
        person: 'sreeram',
        text: 'India aina ok ankunnaa vachakaa em cheyali raa',
        translation: "I'm okay with India too... but what do I do after coming back?",
        time: '8:40 AM',
        highlighted: true,
      },
      {
        person: 'saikiran',
        text: 'India lo vuntuna vallu em chesthunaru ra muddi.... us loney vundhi le ra comfortable, peaceful, luxurious life... Neku india suit avvadhu ra muddi',
        translation: "What are people in India even doing? Stay in the US for comfort... India won't suit you anymore.",
        time: '8:47 AM',
      },
      {
        person: 'sreeram',
        text: 'Pukaa india lo kuda adee sitn antunna. First west lo start avuddi anthee',
        translation: "I'm saying the same situation will happen in India too. It just starts in the West first.",
        time: '8:48 PM',
        highlighted: true,
      },
    ],
  },
  {
    title: 'Skills, Business & Survival',
    emoji: '\u{1F6E0}\u{FE0F}',
    subtitle: 'YouTubers? Bank interest? The survival strategies get creative.',
    messages: [
      {
        person: 'saikiran',
        text: 'Sarey ivvani kadu kani ne future planning lo next step enti if there is 0.0000000000001 possibility of job loosing',
        translation: "Forget all this \u2014 what's your next step if there's even a tiny chance of losing your job?",
        time: '8:49 AM',
      },
      {
        person: 'sreeram',
        text: 'Guddiga denguduu.. lekapothe technology gurinchi telidu',
        translation: 'Work hard... otherwise you have no idea about technology',
        time: '8:50 AM',
      },
      {
        person: 'chaitu',
        text: 'Kotlu bank lo dengithe interest isthadu',
        translation: 'Put crores in the bank and live off interest',
        time: '8:50 AM',
      },
      {
        person: 'sreeram',
        text: 'Haa adokate option',
        translation: "Yeah that's the only option",
        time: '8:50 AM',
      },
      {
        person: 'chaitu',
        text: 'Intha kashtam evariki rakudadhu ra',
        translation: 'No one should have to go through this much hardship',
        time: '8:51 AM',
      },
      {
        person: 'subbu',
        text: 'youtubers avdham ra muddi',
        translation: "Let's become YouTubers, Muddi!",
        time: '8:56 AM',
        highlighted: true,
      },
      {
        person: 'subbu',
        text: 'mamidi gadu manaki sponser chestadu equipment anthaa',
        translation: 'Mamidi will sponsor all our equipment',
        time: '8:56 AM',
      },
      {
        person: 'sreeram',
        text: 'Try cheyochuuu',
        translation: 'We can try!',
        time: '8:58 AM',
      },
    ],
  },
  {
    title: 'The Tools Are Already Here',
    emoji: '\u{26A1}',
    subtitle: 'Feb 28, 3 AM. The conversation turns to what\'s actually happening right now.',
    messages: [
      {
        person: 'teja',
        text: 'AI vachi jobs teeskelte consumers thaggipote evadu kontadu aa products ani',
        translation: 'If AI takes jobs and consumers decrease, who will buy those products?',
        time: '2:56 AM, Feb 28',
        highlighted: true,
      },
      {
        person: 'chaitu',
        text: 'Correct ga cheppadu uses kante destruction only discuss chesthnaru',
        translation: 'He said it right \u2014 they only discuss destruction, not the uses',
        time: '2:56 AM',
      },
      {
        person: 'chaitu',
        text: 'Service sector without human is impossible',
        time: '2:58 AM',
      },
      {
        person: 'subbu',
        text: 'Avna ra any innovation should spur more opportunities... mari layoffs endku chesthnaru it companies',
        translation: 'True, innovation should create opportunities... then why are IT companies doing layoffs?',
        time: '3:22 AM',
        highlighted: true,
      },
      {
        person: 'sreeram',
        text: 'Ipdu employees useful resources kaduu.. they are bottleneck',
        translation: "Now employees aren't useful resources.. they are the bottleneck",
        time: '3:31 AM',
        highlighted: true,
      },
      {
        person: 'subbu',
        text: 'soo less resources can run d show... inka layoffs inevitable enaa',
        translation: 'So fewer people can run the show... are layoffs inevitable then?',
        time: '3:33 AM',
      },
      {
        person: 'sreeram',
        text: 'Anthegaa',
        translation: 'Exactly.',
        time: '3:34 AM',
      },
      {
        person: 'teja',
        text: 'It always start in west and impact cascades everywhere',
        time: '3:26 AM',
        highlighted: true,
      },
      {
        person: 'srikanth',
        text: 'Use cheyamntunaru. Epdu ey kothadi vachina there would be friction but AI tho chala ekkuva vndi',
        translation: "They're telling us to use it. Every new thing has friction but with AI it's much more.",
        time: '3:44 AM',
      },
      {
        person: 'sreeram',
        text: 'Meeru em vadthnaru coding kosam?',
        translation: 'What tools are you all using for coding?',
        time: '3:46 AM',
      },
      {
        person: 'srikanth',
        text: 'Copilot \u{1F44C}',
        time: '3:47 AM',
      },
      {
        person: 'sreeram',
        text: 'Cursor, claude code with gpt-5.3 codex inkaa chalaaa efficient ga untaii instant gaa diff telustadi compared to copilot',
        translation: 'Cursor, Claude Code with GPT-5.3 Codex are way more efficient \u2014 you see diffs instantly compared to Copilot',
        time: '3:48 AM',
        highlighted: true,
      },
      {
        person: 'srikanth',
        text: 'Bit ivi use chesthunte chala speed up avthundi',
        translation: 'Using these tools speeds things up a lot',
        time: '3:50 AM',
      },
      {
        person: 'sreeram',
        text: 'Haa easy gaa engineers ni tisi dengochuu',
        translation: 'Yeah, easy to replace engineers now',
        time: '3:52 AM',
      },
      {
        person: 'srikanth',
        text: 'Layoffs vintunte vattal pittal avthunayi',
        translation: 'Hearing about layoffs is terrifying',
        time: '3:52 AM',
      },
      {
        person: 'sreeram',
        text: 'Inthakamundu layoff anteee kasta time ayyaka stock market better avdii malli job vachuddi ani undedii. Ipduu adee kudaa leduu',
        translation: "Before, layoff meant after tough times the market recovers and jobs come back. Now even that isn't true.",
        time: '3:53 AM',
        highlighted: true,
      },
      {
        person: 'teja',
        text: 'Stock market ni eppudaite gambling laga vaadatam start chesaro appude it started making no sense',
        translation: 'Once people started using the stock market like gambling, it stopped making sense',
        time: '3:59 AM',
      },
      {
        person: 'srikanth',
        text: 'Konni companies ki investors pressure vuntundi profits chupinchalani so they dont have other option layoffs chesi cost reduce chesthunaru',
        translation: "Some companies face investor pressure to show profits, so they do layoffs to cut costs",
        time: '4:00 AM',
      },
    ],
  },
]

const TAKEAWAYS = [
  {
    emoji: '\u{1F4A1}',
    title: 'Innovation Should Empower',
    body: 'When innovation only concentrates wealth, something is broken. Real progress lifts everyone.',
  },
  {
    emoji: '\u{1F30A}',
    title: 'The Wave Starts West',
    body: 'Higher salaries make Western workers the first targets. But the disruption reaches every market.',
  },
  {
    emoji: '\u{1F393}',
    title: 'Skills Over Degrees',
    body: 'Adaptability and continuous learning matter more than credentials in the AI era.',
  },
  {
    emoji: '\u{1F527}',
    title: 'Build With the Tools',
    body: 'The same Cursor and Claude discussed in this chat built this entire page. The threat is the opportunity.',
  },
]

const TECH_STACK = [
  'TanStack Start',
  'React 19',
  'Tailwind CSS v4',
  'Cursor + Claude',
  'TypeScript',
]

function Home() {
  const [expandedSection, setExpandedSection] = useState<number | null>(0)

  return (
    <div className="page-wrapper">
      {/* ── HERO ── */}
      <section className="hero-section">
        <div className="hero-inner">
          <div className="hero-badge">Feb 28, 2026</div>
          <h1 className="hero-h1">
            When AI came for<br />
            <span className="hero-accent">the engineers</span>
          </h1>
          <p className="hero-sub">
            Six friends. Two countries. One WhatsApp group.<br />
            A 3 AM conversation about layoffs, survival, and what comes next.
          </p>
          <div className="hero-scroll-cue">
            <span>Scroll</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14M19 12l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </section>

      {/* ── THE CAST ── */}
      <section className="cast-section">
        <div className="section-container">
          <h2 className="section-heading">The cast</h2>
          <p className="section-sub">The people in the group chat.</p>

          <div className="cast-grid">
            {Object.values(PEOPLE).map((p, i) => (
              <div
                key={p.id}
                className="cast-card"
                style={{
                  '--card-color': p.color,
                  animationDelay: `${i * 80}ms`,
                } as React.CSSProperties}
              >
                <div className="cast-card-top">
                  <span className="cast-emoji">{p.emoji}</span>
                  <div>
                    <h3 className="cast-name" style={{ color: p.color }}>{p.name}</h3>
                    <span className="cast-trait">{p.traitEmoji} {p.trait}</span>
                  </div>
                </div>
                <p className="cast-bio">{p.bio}</p>
                <div className="cast-card-accent" style={{ background: p.color }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="stats-section">
        <div className="stats-row">
          <StatBlock value="4,000+" label="Jobs cut by Klarna" />
          <StatBlock value="50%" label="Workforce gone" />
          <StatBlock value="6" label="Friends debating" />
          <StatBlock value="3 AM" label="When it got real" />
        </div>
      </section>

      {/* ── CHAT ── */}
      <section className="chat-section">
        <div className="section-container">
          <h2 className="section-heading">The conversation</h2>
          <p className="section-sub">
            Preserved in its original mix of Telugu, English, and Tenglish.
            This is how the world processes disruption — in group chats, past midnight.
          </p>

          <div className="chat-accordion">
            {CHAT_SECTIONS.map((section, si) => {
              const isOpen = expandedSection === si
              return (
                <div key={section.title} className={`chat-chapter ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="chat-chapter-toggle"
                    onClick={() => setExpandedSection(isOpen ? null : si)}
                  >
                    <span className="chat-chapter-emoji">{section.emoji}</span>
                    <div className="chat-chapter-meta">
                      <span className="chat-chapter-title">{section.title}</span>
                      <span className="chat-chapter-subtitle">{section.subtitle}</span>
                    </div>
                    <svg
                      className={`chat-chapter-chevron ${isOpen ? 'rotated' : ''}`}
                      width="20" height="20" viewBox="0 0 24 24"
                      fill="none" stroke="currentColor" strokeWidth="2"
                    >
                      <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>

                  {isOpen && (
                    <div className="chat-messages">
                      {section.messages.map((msg, mi) => {
                        const person = PEOPLE[msg.person]
                        return (
                          <div
                            key={`${msg.person}-${mi}`}
                            className={`chat-row ${msg.highlighted ? 'chat-row-hl' : ''}`}
                            style={{ animationDelay: `${mi * 40}ms` }}
                          >
                            <div className="chat-avatar" style={{ background: `${person.color}22`, color: person.color }}>
                              {person.emoji}
                            </div>
                            <div className="chat-body">
                              <div className="chat-meta-row">
                                <span className="chat-sender" style={{ color: person.color }}>{person.name}</span>
                                <span className="chat-time">{msg.time}</span>
                              </div>
                              <div className={`chat-bubble ${msg.highlighted ? 'chat-bubble-hl' : ''}`}>
                                <p className="chat-text">{msg.text}</p>
                                {msg.translation && (
                                  <p className="chat-translation">{msg.translation}</p>
                                )}
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── TAKEAWAYS ── */}
      <section className="takeaway-section">
        <div className="section-container">
          <h2 className="section-heading">What this reveals</h2>
          <div className="takeaway-grid">
            {TAKEAWAYS.map((t, i) => (
              <div key={t.title} className="takeaway-card" style={{ animationDelay: `${i * 100}ms` }}>
                <span className="takeaway-emoji">{t.emoji}</span>
                <h3 className="takeaway-title">{t.title}</h3>
                <p className="takeaway-body">{t.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── META ── */}
      <section className="meta-section">
        <div className="section-container meta-inner">
          <p className="meta-label">The irony</p>
          <h2 className="meta-heading">
            This page was built with the<br />
            <span className="hero-accent">tools we're discussing</span>
          </h2>
          <p className="meta-body">
            Cursor + Claude wrote every line. The same AI tools discussed in the conversation above.
            Most of the friends in this chat don't have access to these tools yet.
          </p>
          <p className="meta-punchline">
            The future of work isn't a debate. It's a demo.
          </p>
          <div className="tech-pills">
            {TECH_STACK.map((t) => (
              <span key={t} className="tech-pill">{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="site-footer">
        <div className="footer-inner">
          <span className="footer-name">Muddu <span className="footer-dot">&middot;</span> 2026</span>
          <span className="footer-built">Built with Cursor + Claude on TanStack Start</span>
          <div className="footer-links">
            <a href="https://github.com/sreeram-muddu" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GitHubIcon />
            </a>
            <a href="https://x.com/MudduSreeram" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              <XIcon />
            </a>
            <a href="https://linkedin.com/in/sreeram-muddu" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedInIcon />
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

function StatBlock({ value, label }: Readonly<{ value: string; label: string }>) {
  return (
    <div className="stat-block">
      <span className="stat-value">{value}</span>
      <span className="stat-label">{label}</span>
    </div>
  )
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  )
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}
