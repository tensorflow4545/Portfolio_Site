# Anshul Ojha — Portfolio

Recruiter-facing portfolio for **Anshul Ojha** (SDE-1, upGrad School of Technology).

UI language inspired by [shivam-portfolio1.vercel.app](https://shivam-portfolio1.vercel.app/) — editorial dark theme, serif headlines, deep case studies — with extra surfaces so recruiters linger: project pages, technology pages, writing archive, and a DevOps pitch page.

## Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Static content modules under `src/content/`

## Folder structure

```text
src/
  app/
    page.tsx                 # Home: hero, pitch, work, writing, stack, experience, contact
    about/                   # Long-form about
    writing/                 # Article archive
    devops/                  # Cloud / CI/CD / serverless expertise
    work/[slug]/             # Per-project case studies (incl. RouteLint)
    tech/[slug]/             # Per-technology pages with receipts
    sitemap.ts / robots.ts
  components/                # Header, Footer, cards, section headings
  content/                   # profile, projects, experience, articles, technologies
public/
  llms.txt                   # Answer-engine friendly map
```

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy

Any Node host works. Vercel is the path of least resistance:

```bash
npx vercel
```

Update `metadataBase` in `src/app/layout.tsx` and the domain in `sitemap.ts` / `robots.ts` / `public/llms.txt` when you attach a custom domain.

## Content edits

- Profile / pitch → `src/content/profile.ts`
- Projects / RouteLint → `src/content/projects.ts`
- Jobs & education → `src/content/experience.ts`
- Articles → `src/content/articles.ts`
- Technologies → `src/content/technologies.ts`

## Git remote

This folder is already a git repo. Create an empty GitHub repository, then:

```bash
git remote add origin git@github.com:<you>/anshul-ojha-portfolio.git
git add -A
git commit -m "Portfolio: recruiter-facing case studies and stack pages"
git push -u origin main
```
