import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Terminal, ArrowLeft, Calendar, Clock } from 'lucide-react'
import { getPostBySlug, getAllSlugs } from '@/lib/blog-posts'
import { highlightKeywords } from '@/lib/highlight-keywords'
import { ThemeToggle } from '@/components/ThemeToggle'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return { title: 'Post not found' }
  return {
    title: `${post.title} | Ravikiran Savai`,
    description: post.excerpt,
  }
}

function formatContent(content: string): React.ReactNode[] {
  return content
    .trim()
    .split(/\n\n+/)
    .map((block, blockIndex) => {
      const parts = block.split(/(\*\*[^*]+\*\*)/g)
      return (
        <p key={blockIndex} className="leading-relaxed">
          {parts.map((part, partIndex) => {
            if (part.startsWith('**') && part.endsWith('**'))
              return <strong key={partIndex}>{part.slice(2, -2)}</strong>
            return <React.Fragment key={partIndex}>{highlightKeywords(part)}</React.Fragment>
          })}
        </p>
      )
    })
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  const contentBlocks = formatContent(post.content)

  return (
    <div className="min-h-screen bg-grid text-gray-900 dark:text-gray-100">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-gray-200 dark:border-slate-700 safe-area-nav">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between min-h-[3rem] sm:h-16">
          <Link
            href="/"
            className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 transition-colors touch-manipulation min-h-[3rem] items-center"
          >
            <div className="w-8 h-8 rounded-lg bg-blue-600 dark:bg-blue-500 flex items-center justify-center">
              <Terminal size={20} className="text-white" />
            </div>
            <span className="font-bold text-lg">RS</span>
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-medium link-highlighter min-h-[3rem] items-center touch-manipulation px-2"
            >
              <ArrowLeft size={18} />
              Back to Blog
            </Link>
          </div>
        </div>
      </nav>

      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 dark:text-gray-400 mb-6">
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

        <h1 className="text-4xl md:text-5xl font-bold mb-6">{highlightKeywords(post.title)}</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-12">{highlightKeywords(post.excerpt)}</p>

        <div className="prose prose-lg dark:prose-invert max-w-none space-y-6 text-gray-700 dark:text-gray-300">
          {contentBlocks}
        </div>

        <div className="mt-16 pt-8 border-t border-gray-200 dark:border-slate-700">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 link-highlighter"
          >
            <ArrowLeft size={18} />
            All posts
          </Link>
        </div>
      </article>
    </div>
  )
}
