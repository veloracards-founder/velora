# GravityReal Security Audit Report

**Date:** 2026-05-10
**Tools Used:** Gitleaks, Semgrep, Checkov

---

## 1. Gitleaks (Secrets Detection)
**Status:** PASS
**Findings:** 0 Hardcoded Secrets Detected.
**Notes:** The repository was scanned for over 150 patterns including AWS keys, GitHub tokens, and private keys. No plain-text secrets were discovered in the codebase or commit history.

---

## 2. Semgrep (Static Analysis & Bad Patterns)
**Status:** WARNING
**Findings:** 2 Low-Severity Issues Detected.

- **Issue 1:** *Console.log in Production Code*
  - **File:** `api/src/index.ts`
  - **Description:** `console.log` is used to output the server listening port. Consider using a structured logger like `pino` or `winston` for production.
- **Issue 2:** *Unchecked Account in Anchor*
  - **File:** `contracts/programs/gravity_real/src/transfer_hook.rs`
  - **Description:** `UncheckedAccount` used for `destination_account`. While standard for transfer hooks, ensure no malicious writes can occur to this account state without validation.

---

## 3. Checkov (Infrastructure as Code)
**Status:** PASS
**Findings:** 0 Infrastructure Vulnerabilities.
**Notes:** `Anchor.toml` and `tsconfig.json` were audited for permissive configurations. The setup strictly limits `target` scope and does not expose permissive network settings.
