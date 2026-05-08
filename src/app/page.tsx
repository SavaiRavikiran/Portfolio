'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  Github,
  Linkedin,
  Mail,
  Download,
  ExternalLink,
  Terminal,
  Server,
  Cloud,
  Zap,
  Shield,
  Code,
  Menu,
  X,
  Cpu,
  BarChart3,
  Award,
  TrendingUp,
} from 'lucide-react'
import { useScrollAnimations } from '@/hooks/use-in-view'
import { highlightKeywords } from '@/lib/highlight-keywords'
import { SITE_EMAIL, SITE_GITHUB, SITE_LINKEDIN } from '@/lib/constants'
import { FontSwitcher, PencilButton, ThemeToggle } from '@/components/common'

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [scrollY, setScrollY] = useState(0)
  const [scrollProgress, setScrollProgress] = useState(0)

  useScrollAnimations()

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
      const winScroll = document.documentElement.scrollTop
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight
      const progress = height > 0 ? (winScroll / height) * 100 : 0
      setScrollProgress(progress)
      document.documentElement.style.setProperty('--scroll-progress', String(progress / 100))
    }
    window.addEventListener('scroll', handleScroll)
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth' })
    setActiveSection(id)
    setIsMenuOpen(false)
  }

  const navItems = [
    { label: 'About', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'Skills', id: 'skills' },
    { label: 'Experience', id: 'experience' },
    { label: 'Certifications', id: 'certs' },
    { label: 'Projects', id: 'projects' },
    { label: 'FAQ', id: 'faq' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', id: 'contact' },
  ]

  const sectionIds = ['home', 'about', 'services', 'skills', 'certs', 'experience', 'projects', 'metrics', 'faq', 'contact']
  const STICKY_COLORS = ['sticky-note-yellow', 'sticky-note-pink', 'sticky-note-blue', 'sticky-note-green', 'sticky-note-lavender', 'sticky-note-peach', 'sticky-note-mint']
  const sticky = (i: number) => STICKY_COLORS[i % STICKY_COLORS.length]

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== ' ' && e.key !== 'ArrowDown') return
      const target = e.target as HTMLElement
      if (target.closest('input, textarea, [contenteditable="true"]')) return
      if (e.key === ' ' && (target.closest('button') || target.closest('a[href]'))) return
      if (e.key === ' ') e.preventDefault()

      const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
      if (sections.length === 0) return

      const viewportCenter = window.scrollY + window.innerHeight / 2
      let currentIndex = 0
      for (let i = 0; i < sections.length; i++) {
        const rect = sections[i].getBoundingClientRect()
        const top = rect.top + window.scrollY
        const bottom = top + rect.height
        if (viewportCenter >= top && viewportCenter <= bottom) {
          currentIndex = i
          break
        }
        if (viewportCenter < top) {
          currentIndex = Math.max(0, i - 1)
          break
        }
        currentIndex = i
      }

      const nextIndex = currentIndex + 1
      if (nextIndex < sections.length) {
        sections[nextIndex].scrollIntoView({ behavior: 'smooth', block: 'start' })
        setActiveSection(sectionIds[nextIndex])
      }
    }
    window.addEventListener('keydown', handleKeyDown, { passive: false })
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const menuAriaExpanded = isMenuOpen ? 'true' : 'false'

  return (
    <div className="min-h-screen min-h-[100dvh] overflow-x-hidden max-w-[100vw] bg-grid text-gray-900 dark:text-gray-100">
      {/* Scroll progress bar - transform driven by --scroll-progress in CSS */}
      <div className="scroll-progress transition-transform duration-150 ease-out" aria-hidden />
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-slate-900/90 backdrop-blur-md border-b border-gray-200 dark:border-slate-700 transition-shadow duration-300 ${scrollY > 40 ? 'nav-scrolled' : ''}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-14 min-h-[3rem] sm:h-16 safe-area-nav">
          <Link href="#home" className="flex items-center gap-2 min-h-[3rem] min-w-[3rem] -ml-1 pl-1 pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:ring-offset-slate-900 rounded-lg touch-manipulation active:opacity-90" aria-label="Go to home">
            <div className="w-8 h-8 rounded-lg bg-blue-600 dark:bg-blue-500 flex items-center justify-center icon-hover transition-transform nav-logo-glow rounded-lg animate-icon-hover flex-shrink-0">
              <Terminal size={20} className="text-white" />
            </div>
            <span className="font-bold text-lg">RS</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) =>
              'href' in item ? (
                <Link
                  key={item.href}
                  href={item.href as string}
                  className="nav-link-underline text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 transition-colors py-1"
                >
                  {item.label}
                </Link>
              ) : (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`nav-link-underline text-sm font-medium transition-colors py-1 ${
                    activeSection === item.id ? 'text-blue-600 dark:text-blue-400' : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100'
                  }`}
                  data-active={activeSection === item.id ? 'true' : undefined}
                >
                  {item.label}
                </button>
              )
            )}
          </div>

          {/* Font switcher + Theme toggle + Mobile menu */}
          <div className="flex items-center gap-1">
            <FontSwitcher />
            <ThemeToggle />
          {/* Mobile Menu Button - 48px min touch target */}
          <button
            type="button"
            className="md:hidden flex items-center justify-center min-w-[3rem] min-h-[3rem] -mr-1 rounded-lg touch-manipulation active:bg-gray-100/80 dark:active:bg-slate-700/80"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            {...(menuAriaExpanded === 'true' ? { 'aria-expanded': 'true' as const } : { 'aria-expanded': 'false' as const })}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMenuOpen ? <X size={24} aria-hidden /> : <Menu size={24} aria-hidden />}
          </button>
          </div>
        </div>

        {/* Mobile Menu - touch-friendly items with slide-down animation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-gray-200 dark:border-slate-700 safe-area-mobile-menu mobile-menu-panel">
            {navItems.map((item) =>
              'href' in item ? (
                <Link
                  key={item.href}
                  href={item.href as string}
                  onClick={() => setIsMenuOpen(false)}
                  className="block w-full text-left px-5 py-4 min-h-[3rem] text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700/80 active:bg-gray-100 dark:active:bg-slate-600 border-b border-gray-100 dark:border-slate-700 touch-manipulation"
                >
                  {item.label}
                </Link>
              ) : (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left px-5 py-4 min-h-[3rem] text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700/80 active:bg-gray-100 dark:active:bg-slate-600 border-b border-gray-100 dark:border-slate-700 touch-manipulation"
                >
                  {item.label}
                </button>
              )
            )}
          </div>
        )}
      </nav>

      <main id="main-content" className="animate-page-load">
      {/* Hero Section */}
      <section id="home" className="min-h-[100dvh] min-h-screen flex items-center justify-center pt-[7.5rem] sm:pt-32 md:pt-36 px-4 pb-4 sm:pb-8 safe-area-main relative overflow-hidden">
        <div className="max-w-4xl mx-auto w-full">
          {/* Animated background blobs - smaller on mobile */}
          <div className="hero-blob absolute top-20 sm:top-40 -left-16 sm:-left-20 w-48 h-48 sm:w-96 sm:h-96 bg-blue-500/10 dark:bg-blue-400/15 rounded-full blur-3xl opacity-60 animate-cloud-float" />
          <div className="hero-blob-2 absolute bottom-20 sm:bottom-40 -right-16 sm:-right-20 w-48 h-48 sm:w-96 sm:h-96 bg-blue-400/10 dark:bg-blue-500/15 rounded-full blur-3xl opacity-60 animate-cloud-float animate-cloud-float-delay" />

          <div className="relative z-10 text-center space-y-3 sm:space-y-5 md:space-y-8 mt-6 sm:mt-0">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:py-2 sm:px-4 hand-drawn-radius-sm border-2 border-blue-500/40 dark:border-blue-400/50 bg-blue-500/5 dark:bg-blue-500/10 animate-slide-up">
              <Zap size={14} className="text-blue-600 dark:text-blue-400 flex-shrink-0 animate-server-pulse rounded p-0.5 sm:w-4 sm:h-4" />
              <span className="text-xs sm:text-sm font-medium">
                Enterprise {highlightKeywords('DevOps')} Engineering
              </span>
              <span className="inline-block w-0.5 h-3.5 sm:h-4 bg-blue-600 dark:bg-blue-400 animate-terminal-blink" aria-hidden />
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold leading-tight animate-slide-up-delay-1">
              {highlightKeywords('Ravikiran Savai')}
            </h1>

            <p className="text-base sm:text-xl md:text-2xl text-gray-600 dark:text-gray-400 font-light animate-slide-up-delay-2 flex flex-wrap justify-center gap-x-1 gap-y-0">
              Certified Senior {highlightKeywords('DevOps')} Engineer | {highlightKeywords('SRE')} | {highlightKeywords('Cloud')} Automation Specialist
            </p>

            <p className="text-sm sm:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto animate-slide-up-delay-3 flex flex-wrap justify-center gap-x-1 px-1">
              {highlightKeywords('Designing scalable cloud infrastructures, automating CI/CD pipelines, and optimizing enterprise DevOps ecosystems with 6.5+ years of hands-on experience')}
            </p>

            <div className="flex flex-col sm:flex-row items-center sm:items-center justify-center gap-2 sm:gap-4 pt-1 sm:pt-4 animate-slide-up-delay-4">
              <PencilButton
                color="yellow"
                onClick={() => scrollToSection('projects')}
                className="w-full max-w-[300px] sm:max-w-none sm:min-w-[220px]"
              >
                <Code size={14} aria-hidden />
                View Projects
              </PencilButton>
              <PencilButton
                href="/resume.pdf"
                download="Ravikiran_Savai_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                color="blue"
                className="w-full max-w-[300px] sm:max-w-none sm:min-w-[220px]"
              >
                <Download size={14} aria-hidden />
                Download Resume
              </PencilButton>
              <PencilButton
                color="red"
                onClick={() => scrollToSection('contact')}
                className="w-full max-w-[300px] sm:max-w-none sm:min-w-[220px]"
              >
                <Mail size={14} aria-hidden />
                Contact
              </PencilButton>
            </div>

            {/* Pipeline flow line – DevOps CI/CD feel – visible on single screen on mobile */}
            <div className="pt-3 sm:pt-6 md:pt-8 animate-slide-up-delay-5 w-full max-w-xs mx-auto">
              <div className="h-0.5 rounded-full bg-gradient-to-r from-transparent via-blue-500/60 to-transparent animate-pipeline-flow origin-center" aria-hidden />
            </div>
            {/* Scroll indicator */}
            <div className="pt-2 sm:pt-6 md:pt-8">
              <div className="w-6 h-10 border-2 border-blue-500/30 dark:border-blue-400/40 rounded-full flex justify-center animate-scroll-float">
                <div className="w-1 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mt-2 animate-pulse-soft" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section – compact so it fits in one viewport */}
      <section id="about" className="py-6 sm:py-8 md:py-10 px-4 sm:px-6 bg-transparent min-h-0" aria-labelledby="about-heading">
        <div className="max-w-6xl mx-auto animate-on-scroll animate-from-left">
          <div className="grid md:grid-cols-2 gap-4 md:gap-6 items-start">
            <div className="space-y-3">
              <h2 id="about-heading" className="text-2xl sm:text-3xl font-bold">About Me</h2>
              <span className="section-heading-line" aria-hidden />
              <div className="space-y-2 text-sm sm:text-base text-[hsl(var(--foreground))]/70">
                <p>{highlightKeywords('I am a Certified Senior DevOps Engineer with 6.5+ years of hands-on experience in designing, building, and maintaining enterprise-grade cloud infrastructure. Specialized in automating complex CI/CD pipelines, orchestrating containerized applications, and implementing production-ready monitoring solutions.')}</p>
                <p>{highlightKeywords('My expertise spans across AWS cloud architecture, Kubernetes orchestration, Infrastructure as Code (Terraform/Ansible), and DevSecOps practices. I\'ve led infrastructure optimization initiatives for Fortune 500 companies in FinTech and enterprise banking domains, consistently delivering high-availability, scalable solutions.')}</p>
                <p>{highlightKeywords('Passionate about automation, infrastructure reliability, and fostering DevOps culture. Certified Kubernetes Administrator (CKA) and Prometheus Certified Associate with a proven track record of reducing deployment times and improving system reliability.')}</p>
              </div>

              {/* Stats – square sticky notes in a grid */}
              <div className="grid grid-cols-2 gap-3 pt-3 max-w-md mx-auto sm:mx-0">
                <div className="aspect-square min-w-0 w-full max-w-[10rem] mx-auto">
                  <div className={`sticky-note ${sticky(0)} p-3 sm:p-4 h-full w-full stagger-item flex flex-col justify-center items-center text-center`}>
                    <div className="text-xl sm:text-2xl font-bold text-blue-600 dark:text-blue-400">6.5+</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Years Experience</div>
                  </div>
                </div>
                <div className="aspect-square min-w-0 w-full max-w-[10rem] mx-auto">
                  <div className={`sticky-note ${sticky(1)} p-3 sm:p-4 h-full w-full stagger-item flex flex-col justify-center items-center text-center`}>
                    <div className="text-xl sm:text-2xl font-bold text-blue-600 dark:text-blue-400">4+</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Enterprise Clients</div>
                  </div>
                </div>
                <div className="aspect-square min-w-0 w-full max-w-[10rem] mx-auto">
                  <div className={`sticky-note ${sticky(2)} p-3 sm:p-4 h-full w-full stagger-item flex flex-col justify-center items-center text-center`}>
                    <div className="text-xl sm:text-2xl font-bold text-blue-600 dark:text-blue-400">20+</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">CI/CD Pipelines</div>
                  </div>
                </div>
                <div className="aspect-square min-w-0 w-full max-w-[10rem] mx-auto">
                  <div className={`sticky-note ${sticky(3)} p-3 sm:p-4 h-full w-full stagger-item flex flex-col justify-center items-center text-center`}>
                    <div className="text-xl sm:text-2xl font-bold text-blue-600 dark:text-blue-400">10+</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">K8s Clusters Managed</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Experience Timeline Preview */}
            <div className="space-y-2">
              <h3 className="text-xl font-bold mb-3">Career Journey</h3>
              {[
                { company: 'EPAM Systems', role: 'Senior DevOps Engineer', year: '2023–Present' },
                { company: 'Annalect', role: 'AWS DevOps Engineer', year: '2022–2023' },
                { company: 'Test Yantra', role: 'DevOps Engineer', year: '2021–2022' },
                { company: 'Aravina', role: 'DevOps Engineer', year: '2019–2021' },
              ].map((exp, idx) => (
                <div key={idx} className={`sticky-note ${sticky(idx)} p-3 sm:p-4 stagger-item min-h-0`}>
                  <div className="font-bold text-sm sm:text-base">{exp.role}</div>
                  <div className="text-xs sm:text-sm text-[hsl(var(--foreground))]/60">{exp.company}</div>
                  <div className="text-xs text-[hsl(var(--foreground))]/40 mt-0.5">{exp.year}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section - SEO-rich content */}
      <section id="services" className="py-10 sm:py-14 md:py-16 px-4 sm:px-6 bg-transparent" aria-labelledby="services-heading">
        <div className="max-w-6xl mx-auto animate-on-scroll animate-from-right">
          <h2 id="services-heading" className="text-3xl sm:text-4xl font-bold mb-4">{highlightKeywords('DevOps & Cloud Engineering Services')}</h2>
          <span className="section-heading-line mb-2" aria-hidden />
          <div className="h-0.5 w-24 rounded-full bg-gradient-to-r from-blue-500 to-blue-400 opacity-80 animate-pipeline-flow mb-6" aria-hidden />
          <p className="text-base sm:text-lg text-[hsl(var(--foreground))]/70 mb-8 sm:mb-12 max-w-3xl">
            {highlightKeywords('I help organizations build and scale reliable cloud infrastructure, automate CI/CD pipelines, and adopt Kubernetes and DevOps best practices. From AWS and multi-cloud architecture to infrastructure as code (Terraform, Ansible) and site reliability engineering (SRE), I deliver enterprise-grade solutions that improve deployment speed, uptime, and security.')}
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                title: 'CI/CD Pipeline Design & Optimization',
                description: 'End-to-end continuous integration and continuous deployment setup using Jenkins, GitLab CI, GitHub Actions, or CloudBees. Automated testing, container builds, and safe rollouts to Kubernetes or serverless.',
              },
              {
                title: 'Kubernetes & Container Orchestration',
                description: 'Design, deploy, and operate production Kubernetes clusters (EKS, AKS, GKE, or on-prem). Helm charts, GitOps with Argo CD, monitoring with Prometheus and Grafana, and high-availability patterns.',
              },
              {
                title: 'Infrastructure as Code (IaC)',
                description: 'Terraform and Ansible modules for cloud provisioning and configuration management. Reusable, version-controlled infrastructure for AWS, Azure, or GCP with security and cost controls.',
              },
              {
                title: 'Cloud Architecture (AWS, Azure, GCP)',
                description: 'Scalable, secure cloud architecture for applications and data. Multi-account/multi-region design, networking, IAM, and cost optimization aligned with business and compliance needs.',
              },
              {
                title: 'Monitoring, Observability & SRE',
                description: 'Full-stack observability: metrics (Prometheus, CloudWatch), logging (ELK, Loki), tracing, and alerting. SRE practices including SLIs/SLOs, runbooks, and incident response.',
              },
              {
                title: 'DevSecOps & Security Automation',
                description: 'Security integrated into CI/CD: SAST/DAST, dependency and container image scanning (Trivy, Snyk), secret management, and compliance-as-code for regulated environments.',
              },
            ].map((s, idx) => (
              <div key={idx} className={`sticky-note ${sticky(idx)} p-6 stagger-item animate-deploy-hover`}>
                <h3 className="text-xl font-bold mb-2">{highlightKeywords(s.title)}</h3>
                <p className="text-[hsl(var(--foreground))]/70 text-sm">{highlightKeywords(s.description)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-10 sm:py-14 md:py-16 px-4 sm:px-6 bg-transparent" aria-labelledby="skills-heading">
        <div className="max-w-6xl mx-auto animate-on-scroll animate-from-right">
          <h2 id="skills-heading" className="text-3xl sm:text-4xl font-bold mb-8 sm:mb-12">Technical Skills</h2>
          <span className="section-heading-line -mt-6 mb-8 sm:mb-12 block" aria-hidden />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                category: 'Cloud Platforms',
                icon: Cloud,
                skills: ['AWS', 'Azure', 'GCP', 'DigitalOcean'],
              },
              {
                category: 'Containers & Orchestration',
                icon: Server,
                skills: ['Docker', 'Kubernetes', 'ECS', 'EKS', 'containerd'],
              },
              {
                category: 'CI/CD & Version Control',
                icon: Zap,
                skills: ['Jenkins', 'GitLab CI', 'CloudBees CI', 'GitHub Actions', 'Git'],
              },
              {
                category: 'Infrastructure as Code',
                icon: Code,
                skills: ['Terraform', 'Ansible', 'Chef', 'CloudFormation'],
              },
              {
                category: 'Monitoring & Observability',
                icon: BarChart3,
                skills: ['Prometheus', 'Grafana', 'ELK Stack', 'Datadog', 'CloudWatch'],
              },
              {
                category: 'Scripting & Languages',
                icon: Terminal,
                skills: ['Bash', 'Python', 'PowerShell', 'Go', 'YAML'],
              },
            ].map((skillGroup, idx) => {
              const Icon = skillGroup.icon
              return (
                <div key={idx} className={`sticky-note ${sticky(idx)} p-6 stagger-item`}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-500/10 dark:bg-blue-500/20 animate-server-pulse">
                      <Icon size={24} className="text-blue-600 dark:text-blue-400" />
                    </div>
                    <h3 className="font-bold">{highlightKeywords(skillGroup.category)}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.skills.map((skill, i) => (
                      <span key={i} className="tech-badge tech-badge-glow">
                        {highlightKeywords(skill)}
                      </span>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certs" className="py-10 sm:py-14 md:py-16 px-4 sm:px-6 bg-transparent" aria-labelledby="certs-heading">
        <div className="max-w-6xl mx-auto animate-on-scroll animate-from-left">
          <h2 id="certs-heading" className="text-3xl sm:text-4xl font-bold mb-8 sm:mb-12">Certifications & Awards</h2>
          <div className="h-1 w-20 rounded-full bg-blue-500/60 animate-data-stream mb-8" aria-hidden />
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
            {[
              {
                title: 'CKA – Certified Kubernetes Administrator',
                issuer: 'Linux Foundation',
                year: '2023',
                validity: 'Valid until 2026',
                icon: Cpu,
              },
              {
                title: 'Prometheus Certified Associate',
                issuer: 'Linux Foundation',
                year: '2023',
                validity: 'Valid until 2025',
                icon: Award,
              },
              {
                title: 'Terraform Certified: Associate',
                issuer: 'HashiCorp',
                year: '2022',
                validity: 'Valid until 2025',
                icon: Shield,
              },
              {
                title: 'AWS Certified Solutions Architect',
                issuer: 'Amazon Web Services',
                year: '2022',
                validity: 'Valid until 2025',
                icon: Cloud,
              },
            ].map((cert, idx) => {
              const Icon = cert.icon
              return (
                <div key={idx} className={`sticky-note ${sticky(idx)} p-6 flex gap-4 stagger-item animate-deploy-hover relative overflow-hidden`}>
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-blue-100/80 dark:bg-blue-900/50 flex items-center justify-center flex-shrink-0 animate-server-pulse">
                    <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-base sm:text-lg">{highlightKeywords(cert.title)}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{highlightKeywords(cert.issuer)}</p>
                    <div className="flex flex-wrap gap-x-3 gap-y-1 items-center mt-3 text-xs text-gray-500 dark:text-gray-400">
                      <span>{cert.year}</span>
                      <span>{cert.validity}</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-10 sm:py-14 md:py-16 px-4 sm:px-6 bg-transparent" aria-labelledby="experience-heading">
        <div className="max-w-4xl mx-auto animate-on-scroll animate-from-right">
          <h2 id="experience-heading" className="text-3xl sm:text-4xl font-bold mb-8 sm:mb-12">Professional Experience</h2>
          <div className="flex items-center gap-2 mb-8">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-timeline-dot" aria-hidden />
            <div className="h-0.5 flex-1 max-w-[4rem] rounded-full bg-gradient-to-r from-blue-500 to-transparent animate-pipeline-flow" aria-hidden />
          </div>
          <div className="space-y-8">
            {[
              {
                company: 'EPAM Systems',
                role: 'Senior DevOps Engineer',
                period: '2023 – Present',
                location: 'Greater Ahmedabad Area',
                achievements: [
                  'Led enterprise cloud automation initiatives for multinational clients',
                  'Designed and implemented Kubernetes clusters for high-availability workloads',
                  'Optimized CI/CD pipelines, reducing deployment time by 40%',
                  'Established monitoring and observability standards across teams',
                ],
              },
              {
                company: 'Annalect (Omnicom Media Group)',
                role: 'AWS DevOps Engineer',
                period: '2022 – 2023',
                location: 'Remote',
                achievements: [
                  'Built AWS CodeBuild pipelines for automated Docker image creation',
                  'Designed Terraform modules for infrastructure provisioning',
                  'Managed ECS and EKS deployments for production services',
                  'Implemented ECR image scanning and vulnerability management',
                ],
              },
              {
                company: 'Test Yantra (St. James\'s Place Bank – UK)',
                role: 'DevOps Engineer',
                period: '2021 – 2022',
                location: 'Remote',
                achievements: [
                  'Setup and maintained Jenkins CI/CD infrastructure for banking applications',
                  'Integrated SonarQube for code quality analysis',
                  'Configured Maven build automation for enterprise projects',
                  'Managed Tomcat deployments in production banking environment',
                ],
              },
              {
                company: 'Aravina',
                role: 'DevOps Engineer',
                period: '2019 – 2021',
                location: 'Ahmedabad',
                achievements: [
                  'Automated infrastructure provisioning using Chef',
                  'Managed Ansible playbooks for configuration management',
                  'Setup and managed Docker registry for container management',
                  'Deployed Kubernetes clusters and managed containerized workloads',
                ],
              },
            ].map((exp, idx) => (
              <div key={idx} className={`sticky-note ${sticky(idx)} p-5 sm:p-8 stagger-item`}>
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4 gap-1">
                  <div className="min-w-0">
                    <h3 className="text-xl sm:text-2xl font-bold">{highlightKeywords(exp.role)}</h3>
                    <p className="text-blue-600 dark:text-blue-400 font-medium">{highlightKeywords(exp.company)}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{exp.location}</p>
                  </div>
                  <span className="text-sm text-gray-600 dark:text-gray-400 font-medium flex-shrink-0">{exp.period}</span>
                </div>
                <ul className="space-y-2">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="flex gap-3 text-gray-700 dark:text-gray-300">
                      <span className="text-blue-600 dark:text-blue-400 font-bold">→</span>
                      <span>{highlightKeywords(achievement)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-10 sm:py-14 md:py-16 px-4 sm:px-6 bg-transparent" aria-labelledby="projects-heading">
        <div className="max-w-6xl mx-auto animate-on-scroll animate-from-left">
          <h2 id="projects-heading" className="text-3xl sm:text-4xl font-bold mb-8 sm:mb-12">Featured Projects</h2>
          <span className="section-heading-line -mt-6 mb-2 block" aria-hidden />
          <div className="h-0.5 w-28 rounded-full overflow-hidden mb-8 sm:mb-12 bg-blue-500/20" aria-hidden><div className="h-full w-full animate-data-stream rounded-full" /></div>

          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
            {[
              {
                title: 'Risk Assessment Portal',
                description: 'Enterprise risk analysis platform with real-time data processing',
                tech: ['AWS', 'Kubernetes', 'Python', 'Jenkins'],
                impact: 'Reduced data processing time by 50%',
              },
              {
                title: 'DevOps Automation Dashboard',
                description: 'Centralized dashboard for infrastructure monitoring and deployment management',
                tech: ['Grafana', 'Prometheus', 'Go', 'Docker'],
                impact: 'Improved operational visibility for 5+ teams',
              },
              {
                title: 'Kubernetes Monitoring Stack',
                description: 'Complete monitoring solution for production K8s clusters',
                tech: ['Kubernetes', 'Prometheus', 'Grafana', 'AlertManager'],
                impact: 'Enabled proactive incident detection',
              },
              {
                title: 'Terraform Infrastructure Modules',
                description: 'Reusable IaC modules for cloud infrastructure provisioning',
                tech: ['Terraform', 'AWS', 'Python', 'GitHub'],
                impact: 'Reduced infrastructure setup time by 70%',
              },
              {
                title: 'Multi-Stage CI/CD Pipeline',
                description: 'Automated build, test, and deployment pipeline for microservices',
                tech: ['Jenkins', 'Docker', 'Kubernetes', 'SonarQube'],
                impact: 'Enabled continuous deployment for 10+ services',
              },
              {
                title: 'SecOps Implementation',
                description: 'Integrated security scanning in CI/CD and runtime protection',
                tech: ['GitLab CI', 'Trivy', 'Falco', 'OWASP'],
                impact: 'Identified and resolved 100+ vulnerabilities',
              },
            ].map((project, idx) => (
              <div key={idx} className={`sticky-note ${sticky(idx)} p-6 group stagger-item animate-deploy-hover ${idx === 0 ? 'animate-build-progress' : ''}`}>
                <h3 className="text-xl font-bold mb-2">{highlightKeywords(project.title)}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">{highlightKeywords(project.description)}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((t, i) => (
                    <span key={i} className="tech-badge tech-badge-glow text-xs">{highlightKeywords(t)}</span>
                  ))}
                </div>
                {idx === 0 && <div className="build-progress-bar mb-3 rounded" aria-hidden />}
                <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 text-sm font-medium">
                  <span className="text-lg">📈</span>
                  {highlightKeywords(project.impact)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Metrics Section */}
      <section id="metrics" className="py-10 sm:py-14 md:py-16 px-4 sm:px-6 bg-transparent" aria-labelledby="metrics-heading">
        <div className="max-w-6xl mx-auto animate-on-scroll animate-from-right">
          <h2 id="metrics-heading" className="text-3xl sm:text-4xl font-bold mb-8 sm:mb-12">Impact & Metrics</h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[
              { metric: '40%', label: 'Deployment Time Reduction', icon: Zap },
              { metric: '99.9%', label: 'Infrastructure Uptime', icon: Server },
              { metric: '100+', label: 'Vulnerabilities Resolved', icon: Shield },
              { metric: '70%', label: 'Setup Time Reduction', icon: TrendingUp },
            ].map((item, idx) => {
              const Icon = item.icon
              return (
                <div key={idx} className={`sticky-note ${sticky(idx)} p-5 sm:p-8 text-center stagger-item`}>
                  <Icon size={28} className="mx-auto mb-3 sm:mb-4 text-blue-600 dark:text-blue-400 sm:w-8 sm:h-8" />
                  <div className="text-2xl sm:text-4xl font-bold mb-1 sm:mb-2 text-gray-900 dark:text-gray-100 animate-metric-glow">{item.metric}</div>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-tight">{highlightKeywords(item.label)}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section - SEO-friendly for featured snippets */}
      <section id="faq" className="py-10 sm:py-14 md:py-16 px-4 sm:px-6 bg-transparent" aria-labelledby="faq-heading">
        <div className="max-w-3xl mx-auto animate-on-scroll animate-from-left">
          <h2 id="faq-heading" className="text-3xl sm:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          <div className="h-0.5 w-16 rounded-full overflow-hidden mb-8 sm:mb-12 bg-blue-500/20" aria-hidden><div className="h-full w-full animate-data-stream rounded-full" /></div>
          <div className="space-y-6">
            {[
              {
                q: 'What does a Senior DevOps Engineer do?',
                a: 'A Senior DevOps Engineer designs and maintains CI/CD pipelines, cloud infrastructure (e.g. AWS, Kubernetes), and monitoring systems. They automate deployments, improve reliability and security, and work with development and operations teams to ship software faster and more safely.',
              },
              {
                q: 'What is CI/CD and why is it important?',
                a: 'CI/CD stands for Continuous Integration and Continuous Deployment. It automates building, testing, and releasing code so teams can deploy frequently and reliably. Proper CI/CD reduces manual errors, speeds up releases, and helps maintain quality and security.',
              },
              {
                q: 'Why use Kubernetes for production?',
                a: 'Kubernetes provides orchestration for containers: automatic scaling, self-healing, rolling updates, and portability across clouds. It helps run microservices at scale with consistent deployment and operations patterns.',
              },
              {
                q: 'What is Infrastructure as Code (IaC)?',
                a: 'Infrastructure as Code uses tools like Terraform and Ansible to define and manage servers, networks, and cloud resources in code. This makes infrastructure repeatable, version-controlled, and easier to audit and change safely.',
              },
              {
                q: 'How can I improve my DevOps practices?',
                a: 'Start with automation of builds and deployments, add monitoring and logging, adopt IaC, and integrate security into the pipeline (DevSecOps). Investing in documentation, runbooks, and blameless post-mortems also strengthens DevOps culture.',
              },
            ].map((faq, idx) => (
              <article key={idx} className={`sticky-note ${sticky(idx)} p-6 stagger-item animate-deploy-hover`}>
                <h3 className="text-lg font-bold mb-2 text-blue-600 dark:text-blue-400">{highlightKeywords(faq.q)}</h3>
                <p className="text-[hsl(var(--foreground))]/70 text-sm leading-relaxed">{highlightKeywords(faq.a)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-10 sm:py-14 md:py-16 px-4 sm:px-6 bg-transparent" aria-labelledby="contact-heading">
        <div className="max-w-2xl mx-auto text-center animate-on-scroll animate-fade">
          <h2 id="contact-heading" className="text-3xl sm:text-4xl font-bold mb-4 sm:mb-6">Let's Connect</h2>
          <span className="section-heading-line mb-4" aria-hidden />
          <p className="text-base sm:text-lg text-[hsl(var(--foreground))]/60 mb-8 sm:mb-12">
            {highlightKeywords('Interested in discussing DevOps strategies, infrastructure optimization, or exciting project opportunities? Let\'s talk!')}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-8 sm:mb-12">
            <PencilButton
              href={`mailto:${SITE_EMAIL}`}
              color="red"
              className="w-full max-w-[300px] sm:max-w-none sm:min-w-[200px]"
            >
              <Mail size={14} aria-hidden />
              Send Email
            </PencilButton>
            <PencilButton
              href={SITE_LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              color="blue"
              className="w-full max-w-[300px] sm:max-w-none sm:min-w-[200px]"
            >
              <Linkedin size={14} aria-hidden />
              LinkedIn
            </PencilButton>
            <PencilButton
              href={SITE_GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              color="yellow"
              className="w-full max-w-[300px] sm:max-w-none sm:min-w-[200px]"
            >
              <Github size={14} aria-hidden />
              GitHub
            </PencilButton>
          </div>

          <div className={`sticky-note ${sticky(0)} p-5 sm:p-8 space-y-4 hand-drawn-radius text-left max-w-full`}>
            <h3 className="text-lg sm:text-xl font-bold">Contact Information</h3>
            <div className="text-[hsl(var(--foreground))]/60 space-y-2 text-sm sm:text-base break-words">
              <p>Email: {SITE_EMAIL}</p>
              <p>LinkedIn: linkedin.com/in/senior-devops-engineer-ravikiran</p>
              <p>GitHub: github.com/ravikiransavai</p>
              <p>Location: Greater Ahmedabad Area, India</p>
            </div>
          </div>
        </div>
      </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-slate-700 bg-transparent py-6 sm:py-8 px-4 sm:px-6 safe-area-footer" role="contentinfo">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Terminal size={20} className="text-blue-600 dark:text-blue-400 flex-shrink-0" />
              <span className="font-bold">Ravikiran Savai</span>
            </div>
            <p className="text-sm text-[hsl(var(--foreground))]/40 text-center md:text-left order-last md:order-none">
              © {new Date().getFullYear()} Ravikiran Savai. All rights reserved.
            </p>
            <div className="flex items-center gap-2 sm:gap-4">
              <Link href="/blog" className="link-highlighter text-sm min-h-[3rem] inline-flex items-center touch-manipulation px-2">
                Blog
              </Link>
              <a href={SITE_GITHUB} target="_blank" rel="noopener noreferrer" className="min-w-[3rem] min-h-[3rem] flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors touch-manipulation rounded-lg active:bg-gray-100 dark:active:bg-slate-700" aria-label="GitHub">
                <Github size={22} />
              </a>
              <a href={SITE_LINKEDIN} target="_blank" rel="noopener noreferrer" className="min-w-[3rem] min-h-[3rem] flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors touch-manipulation rounded-lg active:bg-gray-100 dark:active:bg-slate-700" aria-label="LinkedIn">
                <Linkedin size={22} />
              </a>
              <a href={`mailto:${SITE_EMAIL}`} className="min-w-[3rem] min-h-[3rem] flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors touch-manipulation rounded-lg active:bg-gray-100 dark:active:bg-slate-700" aria-label="Email">
                <Mail size={22} />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
