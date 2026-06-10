# Graph Report - .  (2026-05-23)

## Corpus Check
- Corpus is ~15,367 words - fits in a single context window. You may not need a graph.

## Summary
- 113 nodes · 83 edges · 34 communities detected
- Extraction: 88% EXTRACTED · 12% INFERRED · 0% AMBIGUOUS · INFERRED: 10 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Frontend Framework Setup|Frontend Framework Setup]]
- [[_COMMUNITY_UI Component Library|UI Component Library]]
- [[_COMMUNITY_Property Marketplace|Property Marketplace]]
- [[_COMMUNITY_Smart Contracts (Rental)|Smart Contracts (Rental)]]
- [[_COMMUNITY_Authentication & Security|Authentication & Security]]
- [[_COMMUNITY_Payment & Escrow|Payment & Escrow]]
- [[_COMMUNITY_API Services|API Services]]
- [[_COMMUNITY_Deployment & DevOps|Deployment & DevOps]]
- [[_COMMUNITY_Security Audit Tools|Security Audit Tools]]
- [[_COMMUNITY_Documentation|Documentation]]
- [[_COMMUNITY_Component 10|Component 10]]
- [[_COMMUNITY_Component 11|Component 11]]
- [[_COMMUNITY_Component 12|Component 12]]
- [[_COMMUNITY_Component 13|Component 13]]
- [[_COMMUNITY_Component 14|Component 14]]
- [[_COMMUNITY_Component 15|Component 15]]
- [[_COMMUNITY_Component 16|Component 16]]
- [[_COMMUNITY_Component 17|Component 17]]
- [[_COMMUNITY_Component 18|Component 18]]
- [[_COMMUNITY_Component 19|Component 19]]
- [[_COMMUNITY_Component 20|Component 20]]
- [[_COMMUNITY_Component 21|Component 21]]
- [[_COMMUNITY_Component 22|Component 22]]
- [[_COMMUNITY_Component 23|Component 23]]
- [[_COMMUNITY_Component 24|Component 24]]
- [[_COMMUNITY_Component 25|Component 25]]
- [[_COMMUNITY_Component 26|Component 26]]
- [[_COMMUNITY_Component 27|Component 27]]
- [[_COMMUNITY_Component 28|Component 28]]
- [[_COMMUNITY_Component 29|Component 29]]
- [[_COMMUNITY_Component 30|Component 30]]
- [[_COMMUNITY_Component 31|Component 31]]
- [[_COMMUNITY_Component 32|Component 32]]
- [[_COMMUNITY_Component 33|Component 33]]

## God Nodes (most connected - your core abstractions)
1. `Static Analysis & Bad Patterns (Semgrep)` - 4 edges
2. `Next.js Frontend Project Setup and Deployment` - 4 edges
3. `Next.js Framework` - 3 edges
4. `Development Server` - 3 edges
5. `app/page.tsx Entry Point` - 3 edges
6. `Breaking Changes in Next.js Version` - 3 edges
7. `Badge()` - 2 edges
8. `cn()` - 2 edges
9. `deposit_yield()` - 2 edges
10. `claim_yield()` - 2 edges

## Surprising Connections (you probably didn't know these)
- `Globe/Network Icon` --semantically_similar_to--> `Development Server`  [INFERRED] [semantically similar]
  frontend/public/globe.svg → frontend/README.md
- `Browser/Window UI Icon` --semantically_similar_to--> `app/page.tsx Entry Point`  [INFERRED] [semantically similar]
  frontend/public/window.svg → frontend/README.md
- `Vercel Logo` --semantically_similar_to--> `Next.js Logo/Wordmark`  [INFERRED] [semantically similar]
  frontend/public/vercel.svg → frontend/public/next.svg
- `Badge()` --calls--> `cn()`  [INFERRED]
  frontend/src/components/ui/badge.tsx → frontend/src/lib/utils.ts
- `deposit_rental_yield()` --calls--> `deposit_yield()`  [INFERRED]
  contracts/programs/gravity_real/src/lib.rs → contracts/programs/gravity_real/src/rental.rs

## Hyperedges (group relationships)
- **Next.js Frontend Project Setup and Deployment** — readme_nextjs_framework, readme_create_next_app_cli, readme_dev_server, readme_app_page_entry, readme_vercel_deployment [INFERRED 0.85]
- **Comprehensive Security Audit Process** — security_secrets_detection, security_static_analysis, security_infrastructure_audit [EXTRACTED 1.00]
- **Next.js Version Breaking Changes Guidance** — agents_nextjs_breaking_changes, agents_modified_apis_conventions, agents_docs_in_node_modules, readme_nextjs_framework [INFERRED 0.81]

## Communities

### Community 0 - "Frontend Framework Setup"
Cohesion: 0.13
Nodes (12): claim_rental_yield(), deposit_rental_yield(), InitializeProperty, KycState, LogKycHash, PropertyRecord, claim_yield(), ClaimRecord (+4 more)

### Community 1 - "UI Component Library"
Cohesion: 0.22
Nodes (11): Documentation in node_modules/next/dist/docs/, Modified APIs and Conventions, Breaking Changes in Next.js Version, Next.js Frontend Project Setup and Deployment, Globe/Network Icon, Browser/Window UI Icon, app/page.tsx Entry Point, create-next-app CLI Tool (+3 more)

### Community 2 - "Property Marketplace"
Cohesion: 0.22
Nodes (0): 

### Community 3 - "Smart Contracts (Rental)"
Cohesion: 0.25
Nodes (0): 

### Community 4 - "Authentication & Security"
Cohesion: 0.33
Nodes (5): execute_transfer(), AntigravityError, execute_hook(), ExecuteTransferHook, UserTransferTracker

### Community 5 - "Payment & Escrow"
Cohesion: 0.4
Nodes (0): 

### Community 6 - "API Services"
Cohesion: 0.4
Nodes (5): Console.log in Production Code Issue, Infrastructure as Code Audit (Checkov), Secrets Detection (Gitleaks), Static Analysis & Bad Patterns (Semgrep), UncheckedAccount in Anchor Issue

### Community 7 - "Deployment & DevOps"
Cohesion: 0.5
Nodes (0): 

### Community 8 - "Security Audit Tools"
Cohesion: 0.5
Nodes (0): 

### Community 9 - "Documentation"
Cohesion: 0.5
Nodes (2): Badge(), cn()

### Community 10 - "Component 10"
Cohesion: 0.67
Nodes (0): 

### Community 11 - "Component 11"
Cohesion: 0.67
Nodes (0): 

### Community 12 - "Component 12"
Cohesion: 0.67
Nodes (0): 

### Community 13 - "Component 13"
Cohesion: 1.0
Nodes (0): 

### Community 14 - "Component 14"
Cohesion: 1.0
Nodes (0): 

### Community 15 - "Component 15"
Cohesion: 1.0
Nodes (0): 

### Community 16 - "Component 16"
Cohesion: 1.0
Nodes (0): 

### Community 17 - "Component 17"
Cohesion: 1.0
Nodes (0): 

### Community 18 - "Component 18"
Cohesion: 1.0
Nodes (0): 

### Community 19 - "Component 19"
Cohesion: 1.0
Nodes (0): 

### Community 20 - "Component 20"
Cohesion: 1.0
Nodes (0): 

### Community 21 - "Component 21"
Cohesion: 1.0
Nodes (0): 

### Community 22 - "Component 22"
Cohesion: 1.0
Nodes (2): Geist Font Family, next/font Optimization Module

### Community 23 - "Component 23"
Cohesion: 1.0
Nodes (2): Next.js Logo/Wordmark, Vercel Logo

### Community 24 - "Component 24"
Cohesion: 1.0
Nodes (0): 

### Community 25 - "Component 25"
Cohesion: 1.0
Nodes (0): 

### Community 26 - "Component 26"
Cohesion: 1.0
Nodes (0): 

### Community 27 - "Component 27"
Cohesion: 1.0
Nodes (0): 

### Community 28 - "Component 28"
Cohesion: 1.0
Nodes (0): 

### Community 29 - "Component 29"
Cohesion: 1.0
Nodes (0): 

### Community 30 - "Component 30"
Cohesion: 1.0
Nodes (1): Document File Icon

### Community 31 - "Component 31"
Cohesion: 1.0
Nodes (1): Next.js Core Architecture

### Community 32 - "Component 32"
Cohesion: 1.0
Nodes (1): UI Components Community

### Community 33 - "Component 33"
Cohesion: 1.0
Nodes (1): Layout System

## Knowledge Gaps
- **27 isolated node(s):** `DepositYield`, `ClaimYield`, `ClaimRecord`, `ErrorCode`, `InitializeProperty` (+22 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **Thin community `Component 13`** (2 nodes): `layout.tsx`, `RootLayout()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Component 14`** (2 nodes): `page.tsx`, `Home()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Component 15`** (2 nodes): `page.tsx`, `PropertyDetailPage()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Component 16`** (2 nodes): `page.tsx`, `fetchProperties()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Component 17`** (2 nodes): `page.tsx`, `AdminPage()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Component 18`** (2 nodes): `page.tsx`, `ConsolePage()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Component 19`** (2 nodes): `cn()`, `button.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Component 20`** (2 nodes): `input.tsx`, `Input()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Component 21`** (2 nodes): `escrow.service.ts`, `initiateEscrow()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Component 22`** (2 nodes): `Geist Font Family`, `next/font Optimization Module`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Component 23`** (2 nodes): `Next.js Logo/Wordmark`, `Vercel Logo`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Component 24`** (1 nodes): `postcss.config.mjs`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Component 25`** (1 nodes): `next-env.d.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Component 26`** (1 nodes): `eslint.config.mjs`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Component 27`** (1 nodes): `next.config.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Component 28`** (1 nodes): `roi-calculator.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Component 29`** (1 nodes): `slider.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Component 30`** (1 nodes): `Document File Icon`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Component 31`** (1 nodes): `Next.js Core Architecture`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Component 32`** (1 nodes): `UI Components Community`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Component 33`** (1 nodes): `Layout System`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `execute_transfer()` connect `Authentication & Security` to `Frontend Framework Setup`?**
  _High betweenness centrality (0.013) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Static Analysis & Bad Patterns (Semgrep)` (e.g. with `Secrets Detection (Gitleaks)` and `Infrastructure as Code Audit (Checkov)`) actually correct?**
  _`Static Analysis & Bad Patterns (Semgrep)` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `DepositYield`, `ClaimYield`, `ClaimRecord` to the rest of the system?**
  _27 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Frontend Framework Setup` be split into smaller, more focused modules?**
  _Cohesion score 0.13 - nodes in this community are weakly interconnected._