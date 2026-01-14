import { createFileRoute } from '@tanstack/react-router'
import { Badge } from '@/components/ui/badge'

export const Route = createFileRoute('/')({
  component: Home,
})

const TECHNOLOGIES = [
  'React',
  'TypeScript',
  'Node.js',
  'GraphQL',
  'AI SDK',
  'Next.js',
  'Rsbuild',
]

const ADDITIONAL_SKILLS = [
  'JavaScript (ES6+)',
  'Python',
  'MongoDB',
  'MySQL',
  'AWS',
  'RESTful APIs',
  'Git',
  'Agile',
]

function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-6 py-16">
        {/* Hero Section */}
        <section className="mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Sreeram Muddu
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-6">
            Senior Software Engineer
          </p>
          <p className="text-lg text-gray-500 leading-relaxed max-w-2xl">
            Passionate yet average software engineer — trying to be better at my job.
            Focused on web development with a love for building clean, user-friendly applications.
          </p>
        </section>

        {/* Technologies Section */}
        <section className="mb-16">
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
            Technologies
          </h2>
          <div className="flex flex-wrap gap-2">
            {TECHNOLOGIES.map((tech) => (
              <Badge
                key={tech}
                variant="secondary"
                className="text-sm px-3 py-1 bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </section>

        {/* Additional Skills Section */}
        <section className="mb-16">
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
            Additional Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {ADDITIONAL_SKILLS.map((skill) => (
              <Badge
                key={skill}
                variant="outline"
                className="text-sm px-3 py-1 border-gray-200 text-gray-600"
              >
                {skill}
              </Badge>
            ))}
          </div>
        </section>

        {/* Education Section */}
        <section className="mb-16">
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-6">
            Education
          </h2>
          <div className="space-y-6">
            <div className="border-l-2 border-gray-200 pl-4">
              <h3 className="font-semibold text-gray-900">
                San Jose State University
              </h3>
              <p className="text-gray-600">
                Master's in Software Engineering
              </p>
              <p className="text-sm text-gray-500">
                Enterprise Software Development
              </p>
            </div>
            <div className="border-l-2 border-gray-200 pl-4">
              <h3 className="font-semibold text-gray-900">
                Acharya Nagarjuna University
              </h3>
              <p className="text-gray-600">
                Bachelor's in Computer Science and Engineering
              </p>
            </div>
          </div>
        </section>

        {/* Experience Summary */}
        <section className="mb-16">
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-6">
            Experience
          </h2>
          <div className="space-y-4">
            <div className="border-l-2 border-gray-200 pl-4">
              <h3 className="font-semibold text-gray-900">Priceline.com</h3>
              <p className="text-gray-600">Software Engineer</p>
            </div>
            <div className="border-l-2 border-gray-200 pl-4">
              <h3 className="font-semibold text-gray-900">Cognizant</h3>
              <p className="text-gray-600">Programmer Analyst</p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-400 text-center">
            Built with TanStack Start
          </p>
        </footer>
      </div>
    </div>
  )
}
