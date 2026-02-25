# Where to change content (portfolio website)

Use this as a map when you want to **add, remove, or edit** text, links, and sections. **Only edit files in `app/`, `lib/`, and `components/`** — do not edit `.next/` or `node_modules/`.

---

## File map (where to add/remove content)

| Goal | File(s) to edit |
|------|------------------|
| **Add/remove/edit nav links** | `app/page.tsx` → `navItems` array |
| **Change hero (name, tagline, intro)** | `app/page.tsx` → hero section (id="home") |
| **Add/remove a section (e.g. Testimonials)** | `app/page.tsx` → add/remove a `<section>` block; add/remove from `navItems` if it has a nav link |
| **Edit About / Services / Skills / Experience / Projects / FAQ / Contact** | `app/page.tsx` → search for the section heading (e.g. "About Me") and edit the JSX or data arrays below it |
| **Change contact email, LinkedIn, GitHub, phone** | `lib/site.ts` → `SITE_EMAIL`, `SITE_LINKEDIN`, `SITE_GITHUB`, `SITE_PHONE`, `SITE_WHATSAPP_NUMBER` (used by home page, footer, contact widget, and layout JSON-LD) |
| **Change site title, description, SEO** | `app/layout.tsx` → `metadata`, `siteUrl`, `jsonLd` |
| **Add/remove blog posts** | `lib/blog-posts.ts` → `blogPosts` array |
| **Change highlighted (blue) keywords** | `lib/highlight-keywords.tsx` → `KEYWORDS` array |
| **Change pencil button colors** | `components/PencilButton.tsx` → `pencilColors`; button labels/links are in `app/page.tsx` |
| **Change floating contact / chatbot (Call, WhatsApp, Outlook)** | `lib/site.ts` → `SITE_PHONE`, `SITE_WHATSAPP_NUMBER`, `SITE_EMAIL` (ContactWidget uses these) |
| **Change global font size or styles** | `app/globals.css` |

---

## 1. Site-wide metadata & SEO

**File:** `app/layout.tsx`

- **Site URL:** `siteUrl = 'https://ravikiransavai.com'` (top of file)
- **Page title:** `metadata.title.default` and `metadata.title.template`
- **Description, keywords, Open Graph, Twitter:** inside `metadata` object
- **Your name / job title in metadata:** `metadata.authors`, `metadata.creator`, `openGraph`, `twitter`
- **Structured data (JSON-LD):** `jsonLd` object — name, jobTitle, sameAs (LinkedIn, GitHub), workLocation, certifications, etc.

---

## 2. Homepage – hero, sections, contact, footer

**File:** `app/page.tsx`

### Navigation
- **Nav links (About, Services, Skills, etc.):** `navItems` array near the top (~lines 54–64)
- **Logo “RS” and link to home:** the `<Link href="#home">` block that wraps the Terminal icon and “RS” text

### Hero (top section)
- **Badge text:** e.g. “Enterprise DevOps Engineering”
- **Your name:** “Ravikiran Savai”
- **Tagline:** “Certified Senior DevOps Engineer | SRE | …”
- **Short intro paragraph** under the tagline
- **Hero buttons:** View Projects, Download Resume, Contact (PencilButtons) — labels and `scrollToSection` / `href` / `download`

### About
- **“About Me” heading and paragraphs** — search for `About Me` and the following `<p>` blocks

### Services
- **Section heading and intro paragraph**
- **Service cards:** titles and descriptions in the `services`-style data or JSX

### Skills
- **Section heading**
- **Skill groups and items** — the data array or list used for the skills grid

### Experience
- **Section heading**
- **Job entries:** company, role, dates, description, tech, impact (in the data array or JSX)

### Certifications
- **Section heading**
- **Certification / award items**

### Projects
- **Section heading**
- **Project cards:** title, description, tech, link, impact

### FAQ
- **Section heading**
- **Questions and answers** — the FAQ list or accordion content

### Contact
- **“Let’s Connect” heading and intro text**
- **Button links:** Use `SITE_EMAIL`, `SITE_LINKEDIN`, `SITE_GITHUB` from `lib/site.ts` (already wired in `app/page.tsx`)
- **Contact Information card text:** Email, LinkedIn, GitHub, Location (values from `lib/site.ts`; location is still in `app/page.tsx`)

### Footer
- **“Ravikiran Savai” name** next to the Terminal icon
- **Copyright:** Dynamic year (e.g. “© 2025 Ravikiran Savai …”) — see `app/page.tsx` footer
- **Blog link:** `<Link href="/blog">`
- **Footer social links:** same URLs as contact (GitHub, LinkedIn, mailto)

### Resume download
- **Resume file:** put your PDF in `public/` and name it `resume.pdf` (or match the `href` used in the Download Resume button)
- **Download filename:** the `download="Ravikiran_Savai_Resume.pdf"` (or whatever you use) on that button/link

### Floating contact / chatbot (Call, WhatsApp, Outlook)
- **File:** `lib/site.ts` — `SITE_PHONE`, `SITE_WHATSAPP_NUMBER`, `SITE_EMAIL`. `ContactWidget` uses these. The blue chat button appears on every page (bottom-right); clicking it opens Call, WhatsApp, and Outlook options.

### Adding or removing a whole section
- **Add a section:** In `app/page.tsx`, add a new `<section id="your-id">...</section>` (copy an existing one and change content). To show it in the nav, add `{ label: 'Your Label', id: 'your-id' }` to the `navItems` array near the top.
- **Remove a section:** Delete the `<section>...</section>` block and remove its entry from `navItems` if present.

---

## 3. Highlighted keywords (blue-colored terms)

**File:** `lib/highlight-keywords.tsx`

- **List of words that get colored:** `KEYWORDS` array (e.g. Ravikiran, DevOps, Kubernetes, AWS, …)
- **Color used:** `KEYWORD_COLOR`

---

## 4. Blog

**File:** `lib/blog-posts.ts`
- **All blog posts:** the `blogPosts` array — each post has `slug`, `title`, `excerpt`, `date`, `category`, `readTime`, `content` (markdown string)

**Files:** `app/blog/page.tsx`, `app/blog/[slug]/page.tsx`
- **Blog listing page:** titles and “Back to …” link text
- **Post page title:** e.g. `${post.title} | Ravikiran Savai` in metadata

---

## 5. Pencil buttons (styling only)

**File:** `components/PencilButton.tsx`
- **Pencil colors (yellow, blue, red, lavender):** `pencilColors` object
- **Eraser / label / tip:** classes and structure here; actual **labels and links** are in `app/page.tsx` where each `<PencilButton>` is used

**File:** `app/globals.css`
- **Pencil sizes and look:** `.pencil-button`, `.pencil-eraser`, `.pencil-ferrule`, `.pencil-tip`, `.pencil-label`, etc.

---

## 6. Global styles and layout

**File:** `app/globals.css`
- **Base font size (site scale):** `html { font-size: 20px; }` in `@layer base`
- **Grid background:** `--grid-gap`, `--grid-line` on `body` and `.bg-grid`
- **Font:** body uses Dancing Script; theme and component styles are here too

---

## Quick reference: contact & profile

| What to change        | File           | Where / what to search for                    |
|-----------------------|----------------|-----------------------------------------------|
| Email                 | `lib/site.ts`  | `SITE_EMAIL` (contact, footer, widget)        |
| LinkedIn URL          | `lib/site.ts`  | `SITE_LINKEDIN`                               |
| GitHub URL            | `lib/site.ts`  | `SITE_GITHUB`                                |
| Location text         | `app/page.tsx` | `Greater Ahmedabad Area, India`               |
| Your name (visible)   | `app/page.tsx` | `Ravikiran Savai` (hero, footer, contact)      |
| Your name (SEO/meta)  | `app/layout.tsx` | `metadata`, `jsonLd`, `Ravikiran Savai`     |
| Site URL (SEO)        | `app/layout.tsx` | `siteUrl`                                   |
| Resume PDF            | `public/`      | Add `resume.pdf`; button in `app/page.tsx`   |

After editing, save the file; if the dev server is running, the page will refresh and show your changes.

**Deploying changes:** See **DEPLOY.md** for using GitLab CI/CD to build and deploy when you push to GitLab.
