import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background dark:bg-primary flex items-center justify-center py-20">
      <div className="container-custom text-center">
        <h1 className="text-9xl font-bold text-accent mb-4">404</h1>
        <h2 className="text-4xl font-bold mb-4">Page Not Found</h2>
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="btn-primary">
            Go to Home
          </Link>
          <Link href="/properties" className="btn-secondary">
            Browse Properties
          </Link>
        </div>

        {/* Illustration */}
        <div className="mt-12 text-6xl">🏚️</div>
      </div>
    </div>
  )
}
