/**
 * Portfolio content — Diego Yonoff
 *
 * HONESTY RULES (enforced in this file):
 * - Skill levels are evidence-based: "hands-on" only when there is shipped code
 *   or a completed lab; "working" for structured study + documented practice;
 *   "foundational" for concepts under active study.
 * - Every project is labeled as a personal or academic project. None of this
 *   is professional employment.
 * - Certifications only appear with their real status (verified / in progress).
 *   No invented employers, clients, metrics, or results.
 *
 * SITE STRUCTURE: this is a page-based portfolio (hash routes like #/about),
 * not a single infinite scroll. `site.pages` drives the header, footer and
 * home navigation.
 */

export type SkillLevel = "hands-on" | "working" | "foundational";

export const LEVEL_META: Record<
  SkillLevel,
  { label: string; description: string }
> = {
  "hands-on": {
    label: "Hands-on",
    description:
      "Implemented in my own shipped code, tools, or a completed lab with verifiable output.",
  },
  working: {
    label: "Working knowledge",
    description:
      "Studied in depth and practiced through documented exercises, runbooks, or simulations.",
  },
  foundational: {
    label: "Foundational",
    description:
      "Core concepts understood and under active study — not yet practiced at depth.",
  },
};

interface Profile {
  name: string;
  fullName: string;
  role: string;
  focus: string;
  location: string;
  timezone: string;
  availability: string;
  email: string;
  github: string;
  githubHandle: string;
  linkedin: string;
  linkedinHandle: string;
  cvUrl: string;
  /** Inline-viewable CV (same file — opened in the on-site PDF viewer) */
  summary: string;
  positioning: string[];
}

export const profile: Profile = {
  name: "Diego Yonoff",
  fullName: "Diego Yonoff Molina",
  role: "IAM & Identity Security Analyst",
  focus: "Identity & Access Management · Identity Security",
  location: "Barranquilla, Colombia",
  timezone: "UTC-5 · High overlap with US Eastern",
  availability: "Open to remote roles",
  email: "diegojose0405@gmail.com",
  github: "https://github.com/dieg0y",
  githubHandle: "@dieg0y",
  linkedin: "https://www.linkedin.com/in/diegoyonoff/",
  linkedinHandle: "in/diegoyonoff",
  cvUrl: "/cv-diego-yonoff-iam.pdf",
  summary:
    "Systems Engineering student in Barranquilla, Colombia, building a focused career in Identity and Access Management and Identity Security. I study the identity lifecycle end to end — joiner/mover/leaver, RBAC, access reviews, and identity threats — practice it hands-on in a live Microsoft Entra ID tenant, and I'm extending the same discipline into Okta federation and Auth0 fine-grained authorization labs. Every skill on this site carries its real evidence level: hands-on, working knowledge, or foundational.",
  positioning: [
    "Primary focus: IAM — identity lifecycle (JML), RBAC, access governance, and the Microsoft identity stack.",
    "Complementary angle: SOC / Blue Team fundamentals, kept only where they add value to identity security and ITDR.",
  ],
};

/* ------------------------------------------------------------------ */
/* Skills — evidence-based classification                              */
/* ------------------------------------------------------------------ */

interface SkillItem {
  name: string;
  level: SkillLevel;
  evidence: string;
  /** direct links to the exact evidence (lab module walkthroughs, repo folders) */
  links?: { label: string; url: string }[];
}

export interface SkillGroup {
  id: string;
  title: string;
  blurb: string;
  items: SkillItem[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "iam-core",
    title: "IAM Core & Lifecycle",
    blurb: "The joiner–mover–leaver discipline: provisioning, entitlements, and cleanup.",
    items: [
      {
        name: "Identity lifecycle (JML)",
        level: "hands-on",
        evidence:
          "Ran the complete Joiner–Mover–Leaver cycle in a live Entra ID tenant — onboarding, promotion, and offboarding — in the Entra ID User Lifecycle Lab, on top of simulated ticket practice. The PowerShell + Microsoft Graph automation of the same cycle is in progress in the IAM Engineering Labs.",
        links: [
          {
            label: "Lab: Mover & Leaver module",
            url: "https://github.com/dieg0y/entra-id-user-lifecycle-management/tree/main/05-mover-and-leaver-promotion-and-offboarding",
          },
          {
            label: "Roadmap: automated JML module",
            url: "https://github.com/dieg0y/iam-engineering-labs/tree/main/01-microsoft-entra-ad/03-user-lifecycle-management-jml",
          },
        ],
      },
      {
        name: "RBAC & least privilege",
        level: "hands-on",
        evidence:
          "Implemented role-based endpoint authorization in Spring Security (plazoleta), built an RBAC analyzer tool in VaultNotes, and enforced group-based access with least-privilege group policies in the Entra ID User Lifecycle Lab.",
      },
      {
        name: "Separation of duties (SoD)",
        level: "working",
        evidence:
          "Studied within access governance and role-model design; applied conceptually in role matrices.",
      },
      {
        name: "Access reviews & campaigns",
        level: "hands-on",
        evidence:
          "Ran a real Entra ID Access Review — justification required, My Access reviewer flow, and verified results — plus an access-review simulation in VaultNotes.",
        links: [
          {
            label: "Lab: Access Review module",
            url: "https://github.com/dieg0y/entra-id-user-lifecycle-management/tree/main/06-access-review",
          },
        ],
      },
      {
        name: "Provisioning / deprovisioning",
        level: "hands-on",
        evidence:
          "Provisioned and deprovisioned accounts hands-on in the Entra ID User Lifecycle Lab — user creation with job attributes, password resets, disabling and re-enabling — and documented granting and revoking runbooks with deprovisioning checklists.",
        links: [
          {
            label: "Lab: password, disable & re-enable module",
            url: "https://github.com/dieg0y/entra-id-user-lifecycle-management/tree/main/03-reset-password-disable-and-re-enable-an-account",
          },
        ],
      },
      {
        name: "IGA concepts (role models, role mining)",
        level: "working",
        evidence:
          "Studied IGA architecture, role matrices, and role engineering/mining.",
      },
      {
        name: "Identity auditing & hygiene",
        level: "hands-on",
        evidence:
          "Completed an AD access-audit home lab, documented hygiene campaigns (stale accounts, orphaned entitlements), and audited Entra ID sign-in logs — interactive sign-ins, failures, and Conditional Access outcomes.",
        links: [
          {
            label: "Lab: sign-in logs module",
            url: "https://github.com/dieg0y/entra-id-user-lifecycle-management/tree/main/04-sign-in-logs-audit-and-monitoring",
          },
        ],
      },
    ],
  },
  {
    id: "microsoft-identity",
    title: "Microsoft Identity Stack",
    blurb: "Directory services and the Entra ecosystem, from on-prem AD to cloud identity.",
    items: [
      {
        name: "Active Directory",
        level: "hands-on",
        evidence:
          "Home-lab audit project (users, groups, SIDs, stale access); built AD account tooling and troubleshooting guides in VaultNotes.",
      },
      {
        name: "Hybrid identity & Entra Connect",
        level: "foundational",
        evidence:
          "Password Hash Sync, Seamless SSO, and the ms-DS-ConsistencyGuid source anchor studied; the hybrid sync lab — tiered OUs, OU filtering, Tier-0 exclusion — is in progress in the IAM Engineering Labs.",
        links: [
          {
            label: "Roadmap: hybrid identity module",
            url: "https://github.com/dieg0y/iam-engineering-labs/tree/main/01-microsoft-entra-ad/02-hybrid-identity-entra-connect",
          },
        ],
      },
      {
        name: "Privileged Identity Management (PIM / JIT)",
        level: "foundational",
        evidence:
          "Time-bound admin roles and just-in-time elevation studied; the Conditional Access + PIM governance lab is in progress in the IAM Engineering Labs.",
        links: [
          {
            label: "Roadmap: CA & PIM module",
            url: "https://github.com/dieg0y/iam-engineering-labs/tree/main/01-microsoft-entra-ad/04-conditional-access-pim-governance",
          },
        ],
      },
      {
        name: "Microsoft Entra ID",
        level: "hands-on",
        evidence:
          "Administered a live tenant end to end in the Entra ID User Lifecycle Lab — users, security groups, sign-in logs, access reviews, and Conditional Access — on top of structured study of SSO modes, app roles, and multitenancy.",
        links: [
          {
            label: "Lab repository",
            url: "https://github.com/dieg0y/entra-id-user-lifecycle-management",
          },
        ],
      },
      {
        name: "Microsoft Graph API",
        level: "working",
        evidence:
          "Studied for IAM automation — user lifecycle queries, directory objects, and app-only auth patterns.",
      },
      {
        name: "PowerShell",
        level: "working",
        evidence:
          "IAM automation study track (ForEach, filtering, CSV pipelines) and a PowerShell analysis tool in VaultNotes.",
      },
      {
        name: "MFA & modern authentication",
        level: "hands-on",
        evidence:
          "Enforced MFA through Conditional Access policies in the Entra ID User Lifecycle Lab; deep study of NIST SP 800-63-4 guidance, MFA fatigue, and token theft scenarios. FIDO2/WebAuthn phishing-resistant deployment is in progress in the Okta module of the IAM Engineering Labs.",
        links: [
          {
            label: "Roadmap: phishing-resistant MFA module",
            url: "https://github.com/dieg0y/iam-engineering-labs/tree/main/02-okta-workforce-identity/01-adaptive-sso-phishing-resistant-mfa",
          },
        ],
      },
      {
        name: "Conditional Access",
        level: "hands-on",
        evidence:
          "Created policies in a live tenant — MFA and compliant-device grants, report-only rollout, and a break-glass admin excluded from the master policy.",
        links: [
          {
            label: "Lab: Break Glass & Conditional Access module",
            url: "https://github.com/dieg0y/entra-id-user-lifecycle-management/tree/main/07-break-glass-and-conditional-access",
          },
        ],
      },
    ],
  },
  {
    id: "identity-protocols",
    title: "Identity Protocols & Standards",
    blurb: "How identity actually flows between systems.",
    items: [
      {
        name: "JWT (issue & validate)",
        level: "hands-on",
        evidence:
          "Implemented HS256 token generation and validation with role claims in two Spring Boot microservices; built a JWT decoder tool.",
      },
      {
        name: "OAuth 2.0 & OpenID Connect",
        level: "working",
        evidence:
          "Protocol-level study including flows, ROPC deprecation (RFC 9700), and JWT signature validation. Authorization Code + PKCE and Client Credentials flows are being implemented in the Okta OIDC and Auth0 M2M modules of the IAM Engineering Labs.",
        links: [
          {
            label: "Roadmap: OIDC PKCE module",
            url: "https://github.com/dieg0y/iam-engineering-labs/tree/main/02-okta-workforce-identity/02-oidc-federation",
          },
        ],
      },
      {
        name: "SSO & federation",
        level: "working",
        evidence:
          "Studied Seamless SSO, domain federation, and managed-domain migration paths.",
      },
      {
        name: "SAML",
        level: "foundational",
        evidence:
          "Assertions, bindings, and IdP/SP trust studied. SP-initiated SAML 2.0 federation (RSA-SHA256) with XML assertion inspection is in progress in the IAM Engineering Labs.",
        links: [
          {
            label: "Roadmap: SAML federation module",
            url: "https://github.com/dieg0y/iam-engineering-labs/tree/main/02-okta-workforce-identity/03-saml-federation",
          },
        ],
      },
      {
        name: "SCIM",
        level: "foundational",
        evidence:
          "Provisioning schema and endpoints studied (RFC 7643/7644). Automated downstream lifecycle — POST /Users, PATCH deactivation — is in progress in the IAM Engineering Labs.",
        links: [
          {
            label: "Roadmap: SCIM provisioning module",
            url: "https://github.com/dieg0y/iam-engineering-labs/tree/main/02-okta-workforce-identity/04-scim-lifecycle-provisioning",
          },
        ],
      },
    ],
  },
  {
    id: "identity-security",
    title: "Identity Security & ITDR",
    blurb: "The SOC angle I keep — strictly where it strengthens identity defense.",
    items: [
      {
        name: "ITDR concepts",
        level: "working",
        evidence:
          "Studied identity attack paths; documented 102 IAM attack techniques and real incidents (Okta 2022, MGM 2023, Uber 2022).",
      },
      {
        name: "KQL & log analysis",
        level: "hands-on",
        evidence:
          "Detection queries and log correlation practiced in Blue Team labs; KQL references built into VaultNotes.",
      },
      {
        name: "Alert triage & investigation",
        level: "hands-on",
        evidence:
          "SOC labs: brute force, privilege escalation, and lateral movement investigations with escalation notes.",
      },
      {
        name: "MITRE ATT&CK mapping",
        level: "working",
        evidence:
          "Mapped lab adversary behavior to ATT&CK; built an ATT&CK explorer tool in VaultNotes.",
      },
      {
        name: "SIEM concepts (Sentinel, Splunk)",
        level: "working",
        evidence:
          "Lab exposure through security operations study; detection and connector guidance documented in VaultNotes.",
      },
    ],
  },
  {
    id: "cloud-platform",
    title: "Cloud & Enterprise IAM",
    blurb: "Where I'm heading next — studied foundations and active lab roadmap.",
    items: [
      {
        name: "Okta Workforce Identity",
        level: "foundational",
        evidence:
          "Adaptive SSO, phishing-resistant FIDO2 MFA, network zones, and SP-initiated federation studied; the full Okta track — SAML, OIDC PKCE, SCIM — is in progress in the IAM Engineering Labs.",
        links: [
          {
            label: "Roadmap: Okta lab track",
            url: "https://github.com/dieg0y/iam-engineering-labs/tree/main/02-okta-workforce-identity",
          },
        ],
      },
      {
        name: "Auth0 & fine-grained authorization (ReBAC)",
        level: "foundational",
        evidence:
          "CIAM study underway — RS256/JWKS validation, RBAC scopes, and OpenFGA relationship models; the FastAPI middleware, FGA, and M2M modules are in progress in the IAM Engineering Labs.",
        links: [
          {
            label: "Roadmap: Auth0 & FGA track",
            url: "https://github.com/dieg0y/iam-engineering-labs/tree/main/03-auth0-customer-m2m-identity",
          },
        ],
      },
      {
        name: "Non-human identities (NHI) & M2M tokens",
        level: "foundational",
        evidence:
          "NHIM Fundamentals credential earned (2026); token lifecycle, secret management, and workload identity governance studied — the Client Credentials M2M module is in progress in the IAM Engineering Labs.",
        links: [
          {
            label: "Roadmap: NHI & M2M module",
            url: "https://github.com/dieg0y/iam-engineering-labs/tree/main/03-auth0-customer-m2m-identity/03-m2m-non-human-identity-auth",
          },
        ],
      },
      {
        name: "AWS IAM",
        level: "foundational",
        evidence:
          "Users, roles, policies, and trust relationships studied — no cloud deployment yet.",
      },
      {
        name: "PAM concepts",
        level: "foundational",
        evidence:
          "Privileged access patterns, vaulting (CyberArk-style), and just-in-time elevation studied; JIT elevation is being practiced through the Entra PIM module of the IAM Engineering Labs.",
      },
      {
        name: "Enterprise IGA platforms (SailPoint, Saviynt)",
        level: "foundational",
        evidence:
          "Workforce identity and IGA platform architecture studied — SailPoint Identity Security Leader and Saviynt Identity Security for AI Age coursework completed via 2026 vendor credentials; no administrator experience.",
      },
    ],
  },
  {
    id: "scripting",
    title: "Scripting & Automation",
    blurb: "The engineering base under the identity work.",
    items: [
      {
        name: "Python",
        level: "hands-on",
        evidence:
          "Shipped a layered-architecture CLI tool with strict input validation; automation scripts for study workflows.",
      },
      {
        name: "TypeScript / React",
        level: "hands-on",
        evidence:
          "Built VaultNotes (188-file offline PWA) and this portfolio in Next.js + TypeScript strict mode.",
      },
      {
        name: "Java / Spring Boot",
        level: "hands-on",
        evidence:
          "Two academic microservices with Spring Security, JWT filters, and hexagonal architecture.",
      },
      {
        name: "SQL",
        level: "working",
        evidence: "Academic database coursework; MySQL persistence in microservice projects.",
      },
      {
        name: "Git & GitHub",
        level: "hands-on",
        evidence: "All projects versioned with structured commit history and CI workflows.",
      },
    ],
  },
  {
    id: "systems",
    title: "Systems & Networking",
    blurb: "Foundation layers every identity system runs on.",
    items: [
      {
        name: "Linux & Windows administration",
        level: "working",
        evidence:
          "Tutoring labs on Linux CLI and system fundamentals; SysAdmin study with systemd, permissions, and firewall references.",
      },
      {
        name: "TCP/IP, DNS & subnetting",
        level: "hands-on",
        evidence: "Academic networking coursework; built and shipped a subnetting CLI tool.",
      },
      {
        name: "Directory-adjacent networking (LDAP, DNS for AD)",
        level: "working",
        evidence: "LDAP/DN parsing tool built; directory services study phase completed.",
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Projects — one unified list, collapsible on the page                */
/* ------------------------------------------------------------------ */

type ProjectClass =
  | "iam"
  | "identity-security"
  | "soc-complementary"
  | "systems";

export const PROJECT_CLASS_META: Record<
  ProjectClass,
  { label: string; description: string }
> = {
  iam: {
    label: "IAM",
    description: "Core identity and access management implementation.",
  },
  "identity-security": {
    label: "Identity Security / ITDR",
    description: "Identity threat detection and security knowledge work.",
  },
  "soc-complementary": {
    label: "SOC — complementary",
    description: "Blue Team work kept only where it supports identity defense.",
  },
  systems: {
    label: "Systems & Networks",
    description: "Foundational infrastructure and networking work.",
  },
};

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  classification: ProjectClass;
  type: "personal" | "academic";
  featured?: boolean;
  repo: string;
  /** companion repositories for multi-repo projects (e.g. merged systems) */
  extraRepos?: { label: string; url: string }[];
  tags: string[];
  highlights: string[];
  stats?: { stars?: number; forks?: number; language?: string; updatedAt?: string };
}

export const projects: Project[] = [
  {
    id: "vaultnotes",
    title: "VaultNotes",
    tagline: "Offline-first cybersecurity knowledge platform with a dedicated IAM pillar",
    description:
      "A local-first, 100% offline PWA I built to study IAM the way the job actually works. Its IAM pillar bundles 50 simulated identity tickets, 50 knowledge-base articles, 50 runbooks, and 30 troubleshooting guides — covering JML, Active Directory, Entra ID, Graph automation, SSO & federation, MFA, IGA, PAM, ITDR, cloud IAM, Zero Trust, and GRC.",
    classification: "iam",
    type: "personal",
    featured: true,
    repo: "https://github.com/dieg0y/VAULTNOTES",
    tags: ["TypeScript", "Next.js 16", "React 19", "Dexie / IndexedDB", "PWA", "Zod", "Zustand"],
    highlights: [
      "IAM tools I coded: JWT decoder, SID/RID analyzer, LDAP DN parser, and RBAC analyzer",
      "IAM attack explorer with 102 documented identity attack techniques and a 203-entry vulnerability catalog",
      "Ticket simulations for access reviews, JML cases, and identity troubleshooting with closure notes",
      "Offline ZIP backup system with strict Zod validation, anti zip-bomb checks, and DOMPurify sanitization",
    ],
    stats: { language: "TypeScript", updatedAt: "2026-10-29T17:56:52Z" },
  },
  {
    id: "entra-lifecycle-lab",
    title: "Entra ID User Lifecycle Lab",
    tagline: "Hands-on lab — the complete Joiner-Mover-Leaver cycle in a live Microsoft Entra ID tenant",
    description:
      "A manual, hands-on lab where I ran identity operations the way they happen on the job: onboarding a user with full job attributes, managing access through security groups, resetting passwords and disabling leaver accounts, auditing sign-in logs, simulating a promotion and an offboarding, running an Access Review with required justification, and protecting tenant access with Conditional Access plus a break-glass administrator. Every module is documented as a step-by-step walkthrough with screenshots.",
    classification: "iam",
    type: "personal",
    repo: "https://github.com/dieg0y/entra-id-user-lifecycle-management",
    tags: [
      "Microsoft Entra ID",
      "JML Lifecycle",
      "Conditional Access",
      "Access Reviews",
      "Break Glass",
      "Identity Governance",
    ],
    highlights: [
      "Full Joiner–Mover–Leaver simulation: onboarding, promotion, and offboarding through group membership",
      "Access Review with required justification, the My Access reviewer flow, and verified results",
      "Conditional Access with MFA and compliant-device grants, report-only rollout, and a break-glass account excluded from the master policy",
      "Security-first documentation: the password screenshot was redacted, and no tenant IDs or secrets are published",
    ],
    stats: { updatedAt: "2026-11-15T03:22:42Z" },
  },
  {
    id: "iam-engineering-labs",
    title: "IAM Engineering Labs",
    tagline: "Multi-platform identity lab program — hybrid AD & Entra, Okta federation, Auth0 ReBAC & NHI (in progress)",
    description:
      "An actively-built lab program that extends my Entra ID lifecycle work across three platforms: hybrid Active Directory with Entra Connect sync (tiered OUs, AGDLP, bulk CSV onboarding, PHS with OU filtering), Okta workforce federation (adaptive SSO with phishing-resistant FIDO2, OIDC PKCE, SP-initiated SAML 2.0, SCIM 2.0 provisioning), and Auth0 customer identity (RS256/JWKS validation, OpenFGA fine-grained authorization, Client Credentials M2M with non-human identity governance). The roadmap with all eleven modules is published; each folder receives its walkthrough, scripts, and evidence as the lab lands.",
    classification: "iam",
    type: "personal",
    repo: "https://github.com/dieg0y/iam-engineering-labs",
    tags: [
      "Microsoft Entra ID",
      "Okta",
      "Auth0 / FGA",
      "SAML 2.0",
      "OIDC / OAuth 2.0",
      "SCIM 2.0",
      "Non-Human Identity",
    ],
    highlights: [
      "Hybrid AD & Entra Connect: tiered OU hierarchy with AGDLP, GPO auditing, idempotent PowerShell CSV onboarding, PHS + Seamless SSO with ms-DS-ConsistencyGuid",
      "Automated JML with PowerShell + Microsoft Graph: immediate disablement, refresh-token revocation, orphaned-account cleanup, and Entitlement Management access packages",
      "Okta federation: FIDO2 with network zones, SP-initiated SAML (RSA-SHA256), OIDC PKCE with custom claims, and SCIM lifecycle operations (POST /Users, PATCH active:false)",
      "Auth0 & FGA: FastAPI RS256/JWKS middleware with RBAC scopes, multi-tenant ReBAC (organization → folder → document), and M2M Client Credentials with cached short-lived tokens",
      "Security-first from day one: zero secrets committed, sanitized artifacts, and skills on this site only go hands-on as each module is completed",
    ],
    stats: { updatedAt: "2026-11-21T23:03:33Z" },
  },
  {
    id: "plazoleta",
    title: "plazoleta",
    tagline: "Authentication & authorization microservices — Spring Security, JWT, RBAC",
    description:
      "An academic microservices system built around identity. A user service issues JWTs (HS256) carrying user id, role, and email claims, hashes passwords with BCrypt, and enforces role-based endpoint authorization across ADMINISTRADOR / PROPIETARIO / CLIENTE roles; a companion service validates those same tokens through a shared signing secret — a small but real exercise in service-to-service trust.",
    classification: "iam",
    type: "academic",
    repo: "https://github.com/dieg0y/plazoleta-usuarios",
    extraRepos: [
      { label: "plazoleta-restaurante", url: "https://github.com/dieg0y/plazoleta-restaurante" },
    ],
    tags: ["Java", "Spring Boot", "Spring Security", "JWT", "RBAC", "BCrypt", "MySQL", "Docker"],
    highlights: [
      "Role-gated endpoints: creating employees requires PROPIETARIO, listing users requires ADMINISTRADOR",
      "Stateless session policy with a custom JwtAuthenticationFilter and authentication entry point",
      "Shared signing secret design so the companion service validates tokens without calling back",
      "Owner validation performed through the user service port, not duplicated locally",
    ],
    stats: { language: "Java", updatedAt: "2026-10-29T15:29:57Z" },
  },
];

/* ------------------------------------------------------------------ */
/* Certifications — real statuses only                                 */
/* ------------------------------------------------------------------ */

export interface Certification {
  title: string;
  issuer: string;
  status: "verified" | "in-progress";
  statusLabel: string;
  headline?: string;
  description: string;
  details?: { label: string; value: string }[];
  bullets?: string[];
  link?: string;
  linkLabel?: string;
  showModal?: boolean;
  /** path to the official certificate PDF; shown in the on-site viewer
   * when the file exists, with the detailed report as fallback */
  pdf?: string;
}

export const certifications: Certification[] = [
  {
    title: "Linguaskill General — CEFR B2",
    issuer: "Cambridge Assessment English",
    status: "verified",
    statusLabel: "Verified certificate",
    headline: "Average score 172 (B2) · Listening C1",
    description:
      "Official Cambridge English proficiency certificate. It supports the part of the job I care about most: working in English-speaking remote teams — reading technical documentation, writing access-review and incident notes, and collaborating across time zones.",
    details: [
      { label: "Average score", value: "172 — CEFR B2" },
      { label: "Listening", value: "180+ (C1)" },
      { label: "Reading", value: "177 (B2)" },
      { label: "Writing", value: "169 (B2)" },
      { label: "Speaking", value: "158 (B1)" },
      { label: "Organisation", value: "Open English" },
      { label: "Centre / Ref", value: "UX790" },
    ],
    bullets: [
      "Technical reporting and documentation in English",
      "Remote-team collaboration across global time zones",
    ],
    showModal: true,
    pdf: "/certs/linguaskill-diego-yonoff.pdf",
  },
  {
    title: "Identity Security Leader",
    issuer: "SailPoint",
    status: "verified",
    statusLabel: "Verified credential · 2026",
    headline: "Earned 2026",
    description:
      "SailPoint Identity University credential covering the identity security model end to end — governance, access certification, and how an IGA platform operationalizes them. It anchors the IGA platform study track in my Skills matrix and pairs with the IGA concepts I practice in VaultNotes.",
    bullets: [
      "Identity governance and access certification workflows at platform level",
      "SailPoint IdentityIQ foundations and architecture",
    ],
    link: "https://university.sailpoint.com/path/identity-security-leader",
    linkLabel: "SailPoint Identity University — program",
  },
  {
    title: "NHIM Fundamentals",
    issuer: "Non-Human Identity Management Group",
    status: "verified",
    statusLabel: "Verified credential · 2026",
    headline: "Earned 2026",
    description:
      "The non-human identity management certification — covering NHI inventory, ownership, secret hygiene, and governance for service accounts, tokens, and workload identities. It directly supports the M2M / non-human identity track I am building in the IAM Engineering Labs.",
    bullets: [
      "NHI inventory, ownership, and lifecycle governance",
      "Secret hygiene and token rotation for workload identities",
    ],
    link: "https://www.oasis.security/nhim-certification",
    linkLabel: "NHIM certification program",
  },
  {
    title: "Identity Security for AI Age (ISAA)",
    issuer: "Saviynt",
    status: "verified",
    statusLabel: "Verified credential · 2026",
    headline: "Earned 2026",
    description:
      "Saviynt's credential on identity security in the AI era — how AI and agentic workloads change access risk, and where identity governance controls extend to cover them. It complements my non-human identity study track as machine identities become the fastest-growing access surface.",
    bullets: [
      "Identity risk introduced by AI and agentic workloads",
      "Access governance for machine identities",
    ],
    link: "https://saviynt.com/certification-saviynt-identity-security-for-ai-age",
    linkLabel: "Saviynt certification page",
  },
  {
    title: "Microsoft SC-300 — Identity and Access Administrator",
    issuer: "Microsoft",
    status: "in-progress",
    statusLabel: "In progress",
    headline: "Exam preparation",
    description:
      "The exam I am actively preparing for — user lifecycle, Entra ID governance, access reviews, and Conditional Access at administrator depth. It is the spine of my current IAM study path, and my Entra ID labs are the hands-on practice ground for its core domains.",
    bullets: [
      "Implement user & group lifecycle in Entra ID",
      "Access reviews, Conditional Access, and identity governance",
      "Identity protection and workload identities",
    ],
    link: "https://learn.microsoft.com/en-us/credentials/certifications/identity-and-access-administrator/",
    linkLabel: "Microsoft SC-300 curriculum",
  },
];

/* ------------------------------------------------------------------ */
/* Education                                                           */
/* ------------------------------------------------------------------ */

export const education = {
  degree: "BSc Systems Engineering",
  school: "Universidad Simón Bolívar",
  period: "2024 – present",
  location: "Barranquilla, Colombia",
  points: [
    "Coursework: operating systems, computer networks & Cisco routing, relational databases (Oracle SQL), software engineering, and data structures & algorithms.",
    "Analytical foundation in Linux/Windows administration and TCP/IP networking.",
  ],
};

/* ------------------------------------------------------------------ */
/* Blog disclaimer — appended to the bottom of every article           */
/* ------------------------------------------------------------------ */

/**
 * The owner of the site asked for it to be always present: AI was used to
 * organize the documents, but all information, research, and investigation
 * is his own. Kept here (pure data, no node:fs) so client components can
 * import it safely.
 */
export const AI_DISCLAIMER = {
  kicker: "A note on how this article was produced",
  text: "AI tools were used to organize and format this document. All the information, research, and investigation behind it was done by Diego Yonoff Molina.",
};

/* ------------------------------------------------------------------ */
/* Site metadata — page-based navigation (hash routes)                 */
/* ------------------------------------------------------------------ */

export const site = {
  /** hash-route pages rendered by the client router in src/components/portfolio/router.tsx */
  pages: [
    { href: "#/about", label: "About" },
    { href: "#/skills", label: "Skills" },
    { href: "#/projects", label: "Projects" },
    { href: "#/certifications", label: "Certifications" },
    { href: "#/blog", label: "Blogs" },
    { href: "#/contact", label: "Contact" },
  ],
  identityLine: "IAM & Identity Security Analyst · Barranquilla, Colombia",
};
