import React from 'react'

/** Keywords to highlight with color across the site (only these get colored) */
export const KEYWORDS = [
  'Ravikiran',
  'Savai',
  'DevOps',
  'Kubernetes',
  'AWS',
  'CI/CD',
  'SRE',
  'Terraform',
  'Docker',
  'Jenkins',
  'Ansible',
  'Prometheus',
  'Grafana',
  'Cloud',
] as const

const KEYWORD_COLOR = '#2563eb' // blue only (text is otherwise black)

const keywordColorMap: Record<string, string> = {}
KEYWORDS.forEach((kw) => {
  keywordColorMap[kw.toLowerCase()] = KEYWORD_COLOR
})

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/** Build regex that matches any keyword (whole word, case-insensitive) */
function buildKeywordRegex(): RegExp {
  const pattern = KEYWORDS.map(escapeRegex).join('|')
  return new RegExp(`\\b(${pattern})\\b`, 'gi')
}

const KEYWORD_REGEX = buildKeywordRegex()

export function highlightKeywords(text: string): React.ReactNode {
  if (!text || typeof text !== 'string') return text
  const parts = text.split(KEYWORD_REGEX)
  return parts.map((part, i) => {
    if (!part) return null
    const color = keywordColorMap[part.toLowerCase()]
    if (color) {
      return (
        <span key={`${i}-${part}`} style={{ color }}>
          {part}
        </span>
      )
    }
    return part
  })
}
