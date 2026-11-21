---
title: "From Joiner to Leaver: My Hands-On Entra ID User Lifecycle Lab"
excerpt: "I ran the complete Joiner-Mover-Leaver cycle in a live Microsoft Entra ID tenant — provisioning, groups, password resets, sign-in logs, an Access Review, Conditional Access, and a break-glass account. Here is what the lab covered and what it taught me."
date: "2026-11-15"
readTime: "7 min read"
tags: ["IAM", "Microsoft Entra ID", "Identity Lifecycle", "Access Reviews", "Hands-On Labs"]
cover: "/images/blog/entra-id-user-lifecycle-management-lab/cover.png"
coverAlt: "Illustration of the identity user lifecycle: user profiles flowing through joiner, mover, and leaver stages in a cloud directory"
frameNote: "This lab is the evidence behind several hands-on upgrades in my Skills matrix — JML, provisioning, access reviews, Conditional Access, and Entra ID administration. The full walkthrough lives in the lab repository linked throughout this article."
---

Studying Identity and Access Management from books and documentation only takes you so far. At some point you have to open a real tenant and run the operations yourself — click by click, error by error. That is exactly why I built the [Entra ID User Lifecycle Management lab](https://github.com/dieg0y/entra-id-user-lifecycle-management): a hands-on project that walks the complete Joiner-Mover-Leaver (JML) lifecycle in a live Microsoft Entra ID tenant, documented module by module with screenshots.

This lab is also my practical companion to the SC-300 (Identity and Access Administrator) material I am studying — most of its domains show up here as actual administration work instead of exam objectives.

## What the Lab Covers

The lab is organized into seven modules, each one a self-contained walkthrough:

1. [User Provisioning (Joiner)](https://github.com/dieg0y/entra-id-user-lifecycle-management/tree/main/01-create-user-manually) — onboarding a joiner with full identity and job attributes.
2. [Group-Based Access Management](https://github.com/dieg0y/entra-id-user-lifecycle-management/tree/main/02-create-group-and-assign-membership) — managing access through security groups.
3. [Account Recovery and Lifecycle Operations](https://github.com/dieg0y/entra-id-user-lifecycle-management/tree/main/03-reset-password-disable-and-re-enable-an-account) — the help-desk side of identity administration.
4. [Sign-In Monitoring and Audit Logs](https://github.com/dieg0y/entra-id-user-lifecycle-management/tree/main/04-sign-in-logs-audit-and-monitoring) — auditing who signed in, from where, and whether anything failed.
5. [Role Changes and Offboarding (Mover / Leaver)](https://github.com/dieg0y/entra-id-user-lifecycle-management/tree/main/05-mover-and-leaver-promotion-and-offboarding) — role changes and exits handled through group membership.
6. [Identity Governance and Access Reviews](https://github.com/dieg0y/entra-id-user-lifecycle-management/tree/main/06-access-review) — identity governance: certifying that access is still needed.
7. [Break Glass Accounts and Conditional Access](https://github.com/dieg0y/entra-id-user-lifecycle-management/tree/main/07-break-glass-and-conditional-access) — protecting the tenant without locking yourself out of it.

## What Each Module Taught Me

### Onboarding a joiner

The first module looks trivial — create a user — until you notice how much identity data rides on a single account: user type, job title, department, employee ID, employee type, office location, manager. A joiner is not just a login; it is an HR record reflected in the directory. Getting those attributes right at creation time is what makes everything downstream (reporting, governance, access decisions) possible.

### Access through groups, not users

Module two reinforced the practice I consider the backbone of access management: permissions belong to groups, never directly to users. When a user changes role, you move them between groups and their access follows automatically — no permission-by-permission cleanup. The lab made me live that pattern instead of just reading about it.

### Passwords and account states

The third module is pure help-desk reality: reset a password, disable the account for a leaver, re-enable it when needed. The golden rule I took from it: when an employee leaves, disable the account immediately — do not wait until the end of the day. A disabled account can be re-enabled in seconds; access granted to a departed employee is a security incident waiting to happen.

### Sign-in logs as the first detection tool

Module four had me read the sign-in logs the way an analyst would: filter by user, date, status, application, location, and IP address. This is where identity administration meets monitoring — the sign-in log is your first tool to detect a possible threat, and the Conditional Access column connects your authentication policy to what actually happened at sign-in.

### Mover and Leaver in practice

The fifth module is the heart of the lab. I created four groups (New Hire, Mid Level, Senior Level, Former Employees), five users, and simulated two real events:

- A **promotion**: remove the user from Mid Level, add them to Senior Level. Access changed because group membership changed — two clicks, zero permission cleanup.
- An **offboarding**: the senior leaving was removed from their group and placed in Former Employees, whose group policy requires MFA and a compliant device for anything they touch.

Conditional Access policies backed each group (in report-only mode for the lab — the honest way to test a policy before enforcing it).

### Running a real Access Review

Module six was my favorite, because it is the governance side of IAM that rarely gets practiced: I created a demo group and an enterprise application, assigned the group to the app, and configured an Access Review with required justification and auto-apply decisions. Then I completed the review from the reviewer side through Microsoft My Access, submitted a decision with a reason, and verified the results back in the group — three users in review, one approved, two pending. Certification, justification, verification: the whole recertification loop in miniature.

### Break Glass and Conditional Access

The last module answers the question every CA administrator should fear: what happens if your policy locks everyone out? I created a BreakGlassAdmin account and deliberately excluded it from the master Conditional Access policy — the policy requires MFA (and can require a compliant device) for all users except that one emergency account. The break-glass account is the seatbelt: uncomfortable to think about, indispensable when you need it.

## IAM Skills Demonstrated

This lab allowed me to practice and document the following Identity and Access Management capabilities:

- User provisioning and deprovisioning
- Role-based access management (RBAC)
- Group-based access assignment
- Joiner-Mover-Leaver (JML) lifecycle management
- Conditional Access administration
- Sign-in log auditing and monitoring
- Identity Governance and Access Reviews
- Break Glass account design
- Microsoft Entra ID administration

## What Is Next

The manual, click-by-click version of the lifecycle is done. The next iteration is exactly that: the [IAM Engineering Labs](https://github.com/dieg0y/iam-engineering-labs) repository — its full roadmap is already published — automating these same flows with the Microsoft Graph API and PowerShell (immediate disablement, refresh-token revocation, orphaned-account cleanup), and extending the work into hybrid Active Directory, Okta federation (SAML 2.0, OIDC PKCE, SCIM 2.0), and Auth0 fine-grained authorization with non-human identities. It also lines up with the SC-300 exam I am actively preparing for.

The full walkthrough with screenshots for every module lives here:

**[github.com/dieg0y/entra-id-user-lifecycle-management](https://github.com/dieg0y/entra-id-user-lifecycle-management)**
