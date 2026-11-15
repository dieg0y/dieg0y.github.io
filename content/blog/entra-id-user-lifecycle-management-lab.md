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

1. [Create a user manually](https://github.com/dieg0y/entra-id-user-lifecycle-management/tree/main/01-create-user-manually) — onboarding a joiner with full identity and job attributes.
2. [Create a group and assign membership](https://github.com/dieg0y/entra-id-user-lifecycle-management/tree/main/02-create-group-and-assign-membership) — managing access through security groups.
3. [Reset password, disable, and re-enable an account](https://github.com/dieg0y/entra-id-user-lifecycle-management/tree/main/03-reset-password-disable-and-re-enable-an-account) — the help-desk side of identity administration.
4. [Sign-in logs: audit and monitoring](https://github.com/dieg0y/entra-id-user-lifecycle-management/tree/main/04-sign-in-logs-audit-and-monitoring) — auditing who signed in, from where, and whether anything failed.
5. [Mover and Leaver: promotion and offboarding](https://github.com/dieg0y/entra-id-user-lifecycle-management/tree/main/05-mover-and-leaver-promotion-and-offboarding) — role changes and exits handled through group membership.
6. [Access Review](https://github.com/dieg0y/entra-id-user-lifecycle-management/tree/main/06-access-review) — identity governance: certifying that access is still needed.
7. [Break Glass and Conditional Access](https://github.com/dieg0y/entra-id-user-lifecycle-management/tree/main/07-break-glass-and-conditional-access) — protecting the tenant without locking yourself out of it.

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

## Five Lessons That Stayed With Me

- **Groups are the unit of access.** Every role change and every departure in the lab resolved into a group membership change.
- **Disable first, delete later.** Offboarding means immediate disablement; deletion can wait for the retention process.
- **Report-only before enforce.** Conditional Access in report-only mode shows you what a policy *would* do — the responsible rollout path.
- **Break glass is not optional.** If a policy can lock you out, you need an account that policy does not touch.
- **Logs close the loop.** Administration without monitoring is half a job — the sign-in log ties it together.

## Publishing a Lab Safely

Since the lab is public, it also became an exercise in operational security. The temporary password screenshot was redacted before publishing (the original never made it to the repository), no tenant IDs, object IDs, or secrets appear anywhere, and the sign-in log screenshots note that IP addresses should be cropped or blurred for public documentation. Doing the lab was identity work; publishing it without leaking anything was security work.

## What Is Next

The manual, click-by-click version of the lifecycle is done. The next iteration is automating these same flows with the Microsoft Graph API and PowerShell — creating users, managing group membership, and pulling sign-in logs programmatically instead of through the portal. That is the natural step from this lab, and it lines up with the SC-300 exam I am actively studying toward.

The full walkthrough with screenshots for every module lives here:

**[github.com/dieg0y/entra-id-user-lifecycle-management](https://github.com/dieg0y/entra-id-user-lifecycle-management)**
