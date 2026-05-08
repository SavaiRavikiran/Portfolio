import Link from 'next/link'
import { Terminal, ArrowLeft, Calendar, Clock } from 'lucide-react'
import { blogPosts } from '@/lib/blog'
import { highlightKeywords } from '@/lib/highlight-keywords'
import { FontSwitcher, ThemeToggle } from '@/components/common'

export const metadata = {
  title: 'Blog | Ravikiran Savai',
  description: 'DevOps, Kubernetes, CI/CD, and cloud engineering insights from a Senior DevOps Engineer.',
}

export default function BlogPage() {
  return (
    <div className="min-h-screen min-h-[100dvh] overflow-x-hidden max-w-[100vw] bg-grid text-gray-900 dark:text-gray-100">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-gray-200 dark:border-slate-700 safe-area-nav">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between min-h-[3rem] sm:h-16">
          <Link
            href="/"
            className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 transition-colors touch-manipulation min-h-[3rem] min-w-[3rem] items-center -ml-1 pl-1"
            aria-label="Go to home"
          >
            <div className="w-8 h-8 rounded-lg bg-blue-600 dark:bg-blue-500 flex items-center justify-center">
              <Terminal size={20} className="text-white" />
            </div>
            <span className="font-bold text-lg">RS</span>
          </Link>
          <div className="flex items-center gap-2">
            <FontSwitcher />
            <ThemeToggle />
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium link-highlighter min-h-[3rem] items-center touch-manipulation px-2"
            >
              <ArrowLeft size={18} />
              Back to Home
            </Link>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16">
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold mb-4">Blog</h1>
        <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 mb-6 sm:mb-12">
          {highlightKeywords('DevOps, Kubernetes, CI/CD, and Cloud engineering—practical notes and best practices.')}
        </p>

        <div className="space-y-6 sm:space-y-8">
          {blogPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block glass-card p-4 sm:p-6 hover:border-blue-500/50 dark:hover:border-blue-500/60 transition-all duration-300 group border-gray-200 dark:border-slate-600 bg-white/70 dark:bg-slate-800/50 touch-manipulation min-h-[3rem] break-words"
            >
              <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 dark:text-gray-400 mb-3">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800 font-medium">
                  {post.category}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar size={14} />
                  {new Date(post.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </span>
                <span className="flex items-center gap-1">
                  <Clock size={14} />
                  {post.readTime}
                </span>
              </div>
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {highlightKeywords(post.title)}
              </h2>
              <p className="text-gray-600 dark:text-gray-400">{highlightKeywords(post.excerpt)}</p>
            </Link>
          ))}
        </div>
      </main>

      <footer className="border-t border-gray-200 dark:border-slate-700 py-8 px-4 mt-20">
        <div className="max-w-6xl mx-auto text-center text-sm text-gray-500 dark:text-gray-400">
          <Link href="/" className="link-highlighter">
            ← Back to {highlightKeywords('Ravikiran Savai')}
          </Link>
        </div>
      </footer>
    </div>
  )
}
