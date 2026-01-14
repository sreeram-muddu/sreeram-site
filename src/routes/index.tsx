import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-xl mx-auto px-6 py-20">
        <h1 className="text-2xl font-bold text-gray-900 mb-8">
          Sreeram Muddu
        </h1>

        <div className="prose prose-gray">
          <p className="text-gray-800 leading-relaxed mb-6">
            I'm a{' '}
            <a
              href="https://github.com/sreeram-muddu"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-gray-400 underline-offset-2 hover:decoration-gray-900"
            >
              software engineer
            </a>
            {' '}working at{' '}
            <a
              href="https://www.priceline.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-gray-400 underline-offset-2 hover:decoration-gray-900"
            >
              Priceline
            </a>
            . I specialize in React, TypeScript, and building web applications.
            I've been coding for over 10 years.
          </p>

          <p className="text-gray-800 leading-relaxed mb-6">
            Passionate yet average software engineer — trying to be better at my job every day.
            I enjoy working with modern tools like GraphQL, Next.js, AI SDK, and Rsbuild.
          </p>

          <p className="text-gray-800 leading-relaxed mb-6">
            I studied Software Engineering at{' '}
            <span className="text-gray-900">San Jose State University</span>
            {' '}(MS, Enterprise Software Development) and Computer Science at{' '}
            <span className="text-gray-900">Acharya Nagarjuna University</span>
            {' '}(BS).
          </p>

          <p className="text-gray-800 leading-relaxed">
            You can find my{' '}
            <a
              href="https://github.com/sreeram-muddu"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-gray-400 underline-offset-2 hover:decoration-gray-900"
            >
              code
            </a>
            , or{' '}
            <a
              href="https://x.com/MudduSreeram"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-gray-400 underline-offset-2 hover:decoration-gray-900"
            >
              follow me online
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  )
}
