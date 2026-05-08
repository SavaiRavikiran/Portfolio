import type { Metadata, Viewport } from 'next'
import { Dancing_Script } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ContactWidget, CursorAero, ThemeProvider } from '@/components/common'
import { SITE_GITHUB, SITE_LINKEDIN, SITE_URL } from '@/lib/constants'
import './globals.css'

const dancingScript = Dancing_Script({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-handwriting',
  display: 'swap',
})

const siteUrl = SITE_URL

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Ravikiran Savai | Senior DevOps Engineer | AWS, Kubernetes, CI/CD',
    template: '%s | Ravikiran Savai',
  },
  description: 'Senior DevOps Engineer and SRE with 6.5+ years building cloud infrastructure, CI/CD pipelines, and Kubernetes. CKA, Terraform, and AWS certified. Based in Ahmedabad, India.',
  keywords: [
    'DevOps Engineer',
    'Senior DevOps',
    'SRE',
    'Kubernetes',
    'AWS',
    'CI/CD',
    'Terraform',
    'Ansible',
    'Jenkins',
    'Docker',
    'cloud infrastructure',
    'Infrastructure as Code',
    'site reliability engineering',
    'Ahmedabad',
    'India',
  ],
  authors: [{ name: 'Ravikiran Savai', url: siteUrl }],
  creator: 'Ravikiran Savai',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: 'Ravikiran Savai - DevOps Engineer',
    title: 'Ravikiran Savai | Senior DevOps Engineer | AWS, Kubernetes, CI/CD',
    description: 'Senior DevOps Engineer and SRE with 6.5+ years in cloud infrastructure, CI/CD, and Kubernetes. CKA and AWS certified.',
    images: [{ url: '/icon.svg', width: 512, height: 512, alt: 'Ravikiran Savai' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ravikiran Savai | Senior DevOps Engineer',
    description: 'DevOps, Kubernetes, CI/CD, and cloud infrastructure. 6.5+ years enterprise experience.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: { canonical: siteUrl },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/icon.svg', type: 'image/svg+xml' }],
  },
  category: 'technology',
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: 'Ravikiran Savai',
      jobTitle: 'Senior DevOps Engineer',
      description: 'Senior DevOps Engineer and SRE with 6.5+ years in AWS, Kubernetes, CI/CD, and cloud infrastructure.',
      url: siteUrl,
      sameAs: [SITE_LINKEDIN, SITE_GITHUB],
      knowsAbout: ['DevOps', 'Kubernetes', 'AWS', 'CI/CD', 'Terraform', 'Ansible', 'Docker', 'Jenkins', 'Prometheus', 'Grafana'],
      hasCredential: [
        { '@type': 'EducationalOccupationalCredential', credentialCategory: 'professional certification', name: 'CKA - Certified Kubernetes Administrator' },
        { '@type': 'EducationalOccupationalCredential', credentialCategory: 'professional certification', name: 'AWS Certified Solutions Architect' },
        { '@type': 'EducationalOccupationalCredential', credentialCategory: 'professional certification', name: 'Terraform Associate' },
        { '@type': 'EducationalOccupationalCredential', credentialCategory: 'professional certification', name: 'Prometheus Certified Associate' },
      ],
      workLocation: { '@type': 'Place', address: { addressRegion: 'Ahmedabad', addressCountry: 'IN' } },
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'Ravikiran Savai - DevOps Engineer',
      description: 'Portfolio and blog of Ravikiran Savai, Senior DevOps Engineer specializing in Kubernetes, AWS, and CI/CD.',
      publisher: { '@id': `${siteUrl}/#person` },
      inLanguage: 'en-IN',
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${siteUrl}/#service`,
      name: 'Ravikiran Savai - DevOps & Cloud Engineering',
      description: 'DevOps consulting and cloud engineering: CI/CD pipelines, Kubernetes, AWS, Terraform, and SRE practices.',
      url: siteUrl,
      provider: { '@id': `${siteUrl}/#person` },
      areaServed: { '@type': 'Country', name: 'India' },
      serviceType: ['DevOps', 'Cloud Infrastructure', 'CI/CD', 'Kubernetes', 'Infrastructure as Code', 'SRE'],
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var f=localStorage.getItem('site-font');if(f==='consolas'||f==='default')document.documentElement.setAttribute('data-font',f);})();`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${dancingScript.variable} font-sans antialiased min-h-screen`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange={false}>
          <a
            href="#main-content"
            className="skip-to-content"
          >
            Skip to main content
          </a>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
          {children}
          <ContactWidget />
          <CursorAero />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
