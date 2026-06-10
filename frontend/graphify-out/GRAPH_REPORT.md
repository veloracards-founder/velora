# Graph Report - .  (2026-05-23)

## Corpus Check
- Corpus is ~11,507 words - fits in a single context window. You may not need a graph.

## Summary
- 74 nodes · 48 edges · 26 communities detected
- Extraction: 83% EXTRACTED · 17% INFERRED · 0% AMBIGUOUS · INFERRED: 8 edges (avg confidence: 0.76)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Next.js Core|Next.js Core]]
- [[_COMMUNITY_UI Components|UI Components]]
- [[_COMMUNITY_Layout System|Layout System]]
- [[_COMMUNITY_Authentication|Authentication]]
- [[_COMMUNITY_API Integration|API Integration]]
- [[_COMMUNITY_Type Definitions|Type Definitions]]
- [[_COMMUNITY_Configuration|Configuration]]
- [[_COMMUNITY_Deployment Setup|Deployment Setup]]
- [[_COMMUNITY_Styling System|Styling System]]
- [[_COMMUNITY_Module 9|Module 9]]
- [[_COMMUNITY_Module 10|Module 10]]
- [[_COMMUNITY_Module 11|Module 11]]
- [[_COMMUNITY_Module 12|Module 12]]
- [[_COMMUNITY_Module 13|Module 13]]
- [[_COMMUNITY_Module 14|Module 14]]
- [[_COMMUNITY_Module 15|Module 15]]
- [[_COMMUNITY_Module 16|Module 16]]
- [[_COMMUNITY_Module 17|Module 17]]
- [[_COMMUNITY_Module 18|Module 18]]
- [[_COMMUNITY_Module 19|Module 19]]
- [[_COMMUNITY_Module 20|Module 20]]
- [[_COMMUNITY_Module 21|Module 21]]
- [[_COMMUNITY_Module 22|Module 22]]
- [[_COMMUNITY_Module 23|Module 23]]
- [[_COMMUNITY_Module 24|Module 24]]
- [[_COMMUNITY_Module 25|Module 25]]

## God Nodes (most connected - your core abstractions)
1. `Next.js Framework` - 3 edges
2. `Breaking Changes in Next.js Version` - 3 edges
3. `Badge()` - 2 edges
4. `cn()` - 2 edges
5. `app/page.tsx Entry Point` - 2 edges
6. `Development Server` - 2 edges
7. `create-next-app CLI Tool` - 1 edges
8. `Geist Font Family` - 1 edges
9. `Vercel Deployment Platform` - 1 edges
10. `next/font Optimization Module` - 1 edges

## Surprising Connections (you probably didn't know these)
- `Browser/Window UI Icon` --semantically_similar_to--> `app/page.tsx Entry Point`  [INFERRED] [semantically similar]
  public/window.svg → README.md
- `Globe/Network Icon` --semantically_similar_to--> `Development Server`  [INFERRED] [semantically similar]
  public/globe.svg → README.md
- `Next.js Framework` --semantically_similar_to--> `Breaking Changes in Next.js Version`  [INFERRED] [semantically similar]
  README.md → AGENTS.md
- `Badge()` --calls--> `cn()`  [INFERRED]
  src/components/ui/badge.tsx → src/lib/utils.ts
- `Vercel Logo` --conceptually_related_to--> `Next.js Logo/Wordmark`  [INFERRED]
  public/vercel.svg → public/next.svg

## Hyperedges (group relationships)
- **Next.js Frontend Project Setup and Deployment** — readme_next_js, readme_create_next_app, readme_dev_server, readme_app_page, readme_vercel_platform [INFERRED 0.85]

## Communities

### Community 0 - "Next.js Core"
Cohesion: 0.22
Nodes (0): 

### Community 1 - "UI Components"
Cohesion: 0.25
Nodes (0): 

### Community 2 - "Layout System"
Cohesion: 0.33
Nodes (6): Modified APIs and Conventions, Breaking Changes in Next.js Version, Documentation in node_modules/next/dist/docs/, create-next-app CLI Tool, Next.js Framework, Vercel Deployment Platform

### Community 3 - "Authentication"
Cohesion: 0.4
Nodes (0): 

### Community 4 - "API Integration"
Cohesion: 0.5
Nodes (0): 

### Community 5 - "Type Definitions"
Cohesion: 0.5
Nodes (0): 

### Community 6 - "Configuration"
Cohesion: 0.5
Nodes (2): Badge(), cn()

### Community 7 - "Deployment Setup"
Cohesion: 0.5
Nodes (4): Globe/Network Icon, Browser/Window UI Icon, app/page.tsx Entry Point, Development Server

### Community 8 - "Styling System"
Cohesion: 0.67
Nodes (0): 

### Community 9 - "Module 9"
Cohesion: 1.0
Nodes (0): 

### Community 10 - "Module 10"
Cohesion: 1.0
Nodes (0): 

### Community 11 - "Module 11"
Cohesion: 1.0
Nodes (0): 

### Community 12 - "Module 12"
Cohesion: 1.0
Nodes (0): 

### Community 13 - "Module 13"
Cohesion: 1.0
Nodes (0): 

### Community 14 - "Module 14"
Cohesion: 1.0
Nodes (0): 

### Community 15 - "Module 15"
Cohesion: 1.0
Nodes (0): 

### Community 16 - "Module 16"
Cohesion: 1.0
Nodes (0): 

### Community 17 - "Module 17"
Cohesion: 1.0
Nodes (2): Geist Font Family, next/font Optimization Module

### Community 18 - "Module 18"
Cohesion: 1.0
Nodes (2): Next.js Logo/Wordmark, Vercel Logo

### Community 19 - "Module 19"
Cohesion: 1.0
Nodes (0): 

### Community 20 - "Module 20"
Cohesion: 1.0
Nodes (0): 

### Community 21 - "Module 21"
Cohesion: 1.0
Nodes (0): 

### Community 22 - "Module 22"
Cohesion: 1.0
Nodes (0): 

### Community 23 - "Module 23"
Cohesion: 1.0
Nodes (0): 

### Community 24 - "Module 24"
Cohesion: 1.0
Nodes (0): 

### Community 25 - "Module 25"
Cohesion: 1.0
Nodes (1): Document File Icon

## Knowledge Gaps
- **11 isolated node(s):** `create-next-app CLI Tool`, `Geist Font Family`, `Vercel Deployment Platform`, `next/font Optimization Module`, `Modified APIs and Conventions` (+6 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **Thin community `Module 9`** (2 nodes): `RootLayout()`, `layout.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Module 10`** (2 nodes): `Home()`, `page.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Module 11`** (2 nodes): `PropertyDetailPage()`, `page.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Module 12`** (2 nodes): `fetchProperties()`, `page.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Module 13`** (2 nodes): `AdminPage()`, `page.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Module 14`** (2 nodes): `ConsolePage()`, `page.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Module 15`** (2 nodes): `cn()`, `button.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Module 16`** (2 nodes): `Input()`, `input.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Module 17`** (2 nodes): `Geist Font Family`, `next/font Optimization Module`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Module 18`** (2 nodes): `Next.js Logo/Wordmark`, `Vercel Logo`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Module 19`** (1 nodes): `postcss.config.mjs`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Module 20`** (1 nodes): `next-env.d.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Module 21`** (1 nodes): `eslint.config.mjs`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Module 22`** (1 nodes): `next.config.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Module 23`** (1 nodes): `roi-calculator.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Module 24`** (1 nodes): `slider.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Module 25`** (1 nodes): `Document File Icon`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Are the 3 inferred relationships involving `Breaking Changes in Next.js Version` (e.g. with `Modified APIs and Conventions` and `Documentation in node_modules/next/dist/docs/`) actually correct?**
  _`Breaking Changes in Next.js Version` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Are the 2 inferred relationships involving `app/page.tsx Entry Point` (e.g. with `Development Server` and `Browser/Window UI Icon`) actually correct?**
  _`app/page.tsx Entry Point` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `create-next-app CLI Tool`, `Geist Font Family`, `Vercel Deployment Platform` to the rest of the system?**
  _11 weakly-connected nodes found - possible documentation gaps or missing edges._