---
title: "Security+ V7 Through the Eyes of an IAM Analyst"
excerpt: "This guide maps every IAM-related concept in Security+ V7: AAA, Zero Trust, SAML, RBAC, MFA, PKI, Governance, and Compliance, and explains how they appear in real environments such as Active Directory, Microsoft Entra ID, Okta, and SailPoint."
date: "2026-11-22"
tags: ["IAM", "Security+", "CompTIA", "Cybersecurity"]
cover: "/images/blog/security-plus-through-eyes-iam-analyst/portada.png"
coverAlt: "Security+ V7 Through the Eyes of an IAM Analyst cover — shield with fingerprint, key, lock and identity icons on dark blue background"
---

<div style="border: 1px solid #cbd5e1; background: #f8fafc; padding: 16px 20px; border-radius: 8px; margin: 8px 0 24px 0;">

**Estimated reading time: 60-75 minutes**

**Bookmark this guide. It is intended to be a complete Security+ to IAM reference, not a quick read.**

</div>

Have you ever wondered what IAM concepts are actually in the famous **CompTIA Security+** certification?

If you google it, you get a list of acronyms. If you open the exam objectives, you get a wall of terms. But nobody tells you how they connect, or how an IAM Analyst actually uses them at work.

Think of this guide as an IAM-focused companion to Security+.

The official Security+ objectives cover a broad range of cybersecurity topics. This guide extracts, connects, and explains all identity-related concepts in a single place, showing how they relate to real IAM work in Microsoft Entra ID, Active Directory, Okta, SailPoint, and modern identity platforms.

I am an IAM Analyst, and this is **Security+ V7 Through the Eyes of an IAM Analyst**: every IAM concept in Security+ V7, explained in plain English, with the exam logic and the real-world logic. No fluff, no memorization without meaning.

<div style="border-left: 4px solid #2563eb; background: #eff6ff; padding: 20px 24px; border-radius: 8px; margin: 24px 0;">

**KEY TAKEAWAY**

**Security+ is IAM Concepts.**

**Before someone can operate identity systems, they must understand confidentiality, authentication, authorization, trust, risk, governance, and access control.**

**Security+ teaches the security principles that modern IAM platforms are built on.**

</div>

## Who This Guide Is For

- Security+ students interested in IAM
- Help Desk professionals moving into Security
- Junior Security Analysts
- System Administrators
- Future IAM Analysts and Identity Engineers

## Table of Contents

- CIA Triad
- AAA
- Zero Trust
- PKI
- Certificates
- Hashing and Digital Signatures
- IAM
- Access Controls
- MFA
- Password Security
- Phishing
- Indicators of Compromise
- Segmentation
- Data Classification
- Risk Management
- Compliance
- PAM

## IAM Skills Mapped to Security+

If you are a recruiter, a hiring manager, or a teammate trying to understand what this guide covers, start here. These are the IAM skills this post maps directly to Security+:

- Identity and Access Management
- Account Provisioning
- Access Reviews
- Single Sign-On
- Multifactor Authentication
- Federation
- RBAC
- ABAC
- PAM
- Conditional Access
- Zero Trust
- Governance
- Compliance
- Risk Management

Each skill below is explained with what Security+ wants you to know, why it matters for IAM work, and a real example from tools like Microsoft Entra ID, Active Directory, Okta, or SailPoint. If you can explain and work with these concepts, you already understand many of the foundations behind modern IAM environments.

## How to Use This Post: Where Each Topic Lives in Security+ V7

Security+ V7 does not teach IAM as one chapter. It spreads it across the whole exam. This post puts it back together and tells you exactly where each concept lives, so you study with priority.

| Security+ V7 Domain | Weight | What you will find here |
| --- | --- | --- |
| **General security concepts** | 12% | CIA Triad, AAA, Zero Trust, PKI, Certificates, Hashing, Digital Signatures |
| **Threats, vulnerabilities, and mitigations** | 22% | Phishing, Segmentation, Access Controls as mitigation |
| **Security architecture** | 18% | Data Types and Classifications, Data Protection |
| **Security operations** | 28% | IAM, JML, SSO, MFA, Password Security, PAM, Indicators of Compromise |
| **Security program management and oversight** | 20% | Risk Management, Compliance, Governance, Auditing |

Security Operations is the largest domain in the exam and contains many of the IAM concepts most relevant to identity professionals.

For each concept below, you will get:

- **Exam:** Which V7 domain and weight it belongs to
- **Why it is critical for IAM:** What you must dominate for work and interviews
- **What Security+ wants you to know** for the exam
- **What it means in real life** in an IAM team
- **A real example** from tools like Okta, Microsoft Entra ID, or Active Directory
- **How to remember it** for the test

If you are studying for Security+ or starting in IAM, start here. Save this post. It is your index.

---

## CRITICAL FOR IAM: You Must Master These

These are the topics that show up in every IAM interview, every audit, and every day on the job. If you only remember one section, remember this one.

## CIA Triad

**Exam:** General security concepts — 12%

**Why it is critical for IAM:** This is the foundation of all IT security. Every IAM decision is a CIA decision.

[CIA Triad — Confidentiality, Integrity, Availability](/images/blog/security-plus-through-eyes-iam-analyst/cia-triad.png)

The CIA Triad is sometimes written as AIC Triad to differentiate it from the Central Intelligence Agency in the US — but everyone says CIA Triad. It has nothing to do with that agency.

### Confidentiality — Only the right people can see it

Confidentiality means preventing someone from gaining access to private information.

How we provide it:

- **Encryption:** One person encrypts data, sends it, the other decrypts it. Anyone in the middle sees only ciphertext and cannot understand it.
- **Access controls:** Limit who can access what. Marketing can see marketing presentations and edit them, but cannot see accounting data.
- **Authentication + MFA:** Someone cannot access an account unless they have the proper credentials. Adding factors increases confidentiality.

**IAM Analyst view:** Confidentiality is your daily job. Every group, role, and Conditional Access policy you create is a confidentiality control.

### Integrity — What was sent is exactly what was received

Integrity means when data travels from one person to another, the recipient gets exactly what was sent, with no changes in transit.

How we provide it:

- **Hashing:** Sender creates a hash of the data and sends data + hash. Receiver hashes again. If hashes match, data is unchanged.
- **Digital signatures:** Take a hash and encrypt it with asymmetric encryption. This proves no change *and* confirms who sent it.
- **Certificates:** Identify devices or people and add integrity when transferring data.
- **Non-repudiation:** Proof of integrity so you can confirm without doubt that the information really came from the originating party. They cannot deny they sent it.

### Availability — Systems stay up and running

Availability ensures people have access to the data they need, even while we apply security.

How we provide it:

- **Fault tolerance:** Multiple components. If one fails, another picks up and continues normally.
- **Patching:** Keep systems managed and updated. This keeps them stable and closes security holes that could be exploited.
- **Backups, redundancy, monitoring:** So a failure or attack does not take you offline.

> **The big challenge:** Make data available to others, but *only* to the right people. That tension between Availability and Confidentiality is the whole job of IAM.

> **Exam tip:** If a question says “data was encrypted so no one else could read it” = Confidentiality. “We verified the file was not modified” = Integrity. “The system stayed online during an attack” = Availability.

## Authentication, Authorization, and Accounting (AAA)

**Exam:** General security concepts — 12%

**Why it is critical for IAM:** Probably one of the most important topics in the whole exam. Literally all of IAM revolves around this. You must understand it perfectly.

[AAA Framework — Identification, Authentication, Authorization, Accounting](/images/blog/security-plus-through-eyes-iam-analyst/aaa-framework.png)

| Step | Question it answers | Example |
| --- | --- | --- |
| **Identification** | Who are you? | Username, email, employee ID |
| **Authentication** | Can you prove it? | Password + MFA |
| **Authorization** | What can you do? | Access to HR app, read-only |
| **Accounting** | What did you do? | Logs, audit trail |

In short:

- **Authentication — Who are you?** Prove your identity.
- **Authorization — What can you do?** What permissions do you get after you prove it.
- **Accounting — What did you do?** What you did, logged and auditable.

> **Exam tip:** Security+ loves to test if you can tell Authentication apart from Authorization. Authentication = proving identity. Authorization = granting permissions *after* you are authenticated. If a question says “user logged in but cannot open the file,” that is an Authorization issue, not Authentication.

### AAA in Real Life: VPN Example

Imagine logging in to a VPN:

1. You are the client on the internet. You access the VPN concentrator / firewall, which prompts for login.
2. You provide username + password.
3. The concentrator itself does not store usernames or passwords. It forwards the request to a central **AAA server**.
4. The AAA server checks the database. If it matches, it sends back “approved.”
5. The concentrator lets you in to the internal file server.

That centralization is why AAA scales. You do not manage passwords on 500 devices. You manage them once on the AAA server.

### How Do We Authenticate a Device That Cannot Type a Password?

A laptop in the field cannot type a password, and you would not want to store a password on it anyway.

Solution: **Certificates**.

1. You have a **Certificate Authority (CA)** — device or software that manages all certificates.
2. On the CA, you create a certificate just for that laptop, digitally signed by the CA.
3. You put that certificate on the laptop.
4. Anytime you authenticate, you use that certificate as a factor and verify it was signed by the CA you trust.

The CA itself has its own certificate signed by a Root CA. You compare the device certificate to the CA certificate to prove it is original. This is how a VPN concentrator verifies “this really is a company-owned laptop,” or how management software validates endpoints anywhere in the world.

### Why Authorization Models Matter: The Scaling Problem

Without an authorization model, you would map every user to every resource manually.

Example: One person in Shipping and Receiving needs: create shipping label, track shipment, view monthly reports, access customer data. Easy for one person. Now imagine tens or hundreds of people in Shipping and Receiving, and tens or hundreds of resources. Manual mapping is impossible.

Solution: **Abstraction**. Put users in a group / role called “Shipping and Receiving.” Assign permissions once to the group. Add all users to the group. One addition gives hundreds of users access to all resources.

That is the entire idea behind RBAC and modern IAM — separate users from resources with a model in the middle.

## Zero Trust

**Exam:** General security concepts — 12%

**Why it is critical for IAM:** Mandatory. This is how modern IAM works. You must understand:

- **Verify explicitly** — Always authenticate and authorize based on all available data, not on network location
- **Least privilege** — Give only what is needed, just in time
- **Assume breach** — Design as if an attacker is already inside, limit blast radius with segmentation
- **Conditional Access** — If context changes, access changes
- **Risk-based access** — High risk = stronger auth or block, low risk = smoother access

This connects directly to **Entra ID, Okta, Conditional Access**.

[Zero Trust Architecture — PEP, PDP, Policy Administrator, Untrusted to Trusted Zone](/images/blog/security-plus-through-eyes-iam-analyst/zero-trust.png)

In many old networks, once you were through the firewall, the inside was relatively open. You could move system to system with few checks. That allowed authorized people — and attackers and malware — to move anywhere.

Zero Trust changes that: **Never trust, always verify. Authenticate every time you want a resource. Every device, every process, every user.**

### What Zero Trust Requires

- MFA on login
- Encrypt data at rest and in transit
- Additional system permissions, micro-segmentation, firewalls
- Strong policies and controls

### Data Plane vs Control Plane

To implement Zero Trust, we break security devices into two planes:

- **Data Plane:** The part that does the actual work — forwarding frames, packets, NAT, routing. On a switch, this is the physical interfaces moving data.
- **Control Plane:** The part that manages the data plane — policies, firewall rules, routing tables, NAT configuration, trunking settings. When you edit a firewall rule or routing table, you are in the control plane.

This separation applies to physical devices, virtual switches/firewalls, and cloud controls.

### Adaptive Identity and Policy-Driven Access Control

Zero Trust is not just “more MFA.” It is smarter evaluation:

- **Adaptive identity:** Look beyond what the user tells you. Where is the request coming from? If data is in the US but the IP is in China, ask for stronger authentication.
- **Context:** Employee or contractor? Full-time or part-time? Physical location, connection type, IP, device health.
- **Policy-driven access control:** Combine all data points and decide what authentication is needed. Limit entry points to only inside the building or via VPN, no other methods.

### Conditional Access and Risk-Based Access in Real Life

[Conditional Access and Risk-Based Access — Location, Device Compliance, Risk Analysis, Require MFA or Block](/images/blog/security-plus-through-eyes-iam-analyst/conditional-access.webp)

This is Zero Trust in Entra ID and Okta:

- User logs in from a new country + new device + high risk score = Impossible Travel detected.
- Conditional Access policy evaluates: Location + Device Compliance + Risk Analysis.
- Result: Require MFA, or Block Access automatically if risk is too high.

No human needs to decide in real time. The policy decides.

Example policy in Entra ID: “If user is accessing Finance app from outside Colombia on an unmanaged device, require phishing-resistant MFA. If sign-in risk = High, block.”

That is Verify Explicitly + Risk-Based Access working together.

### Security Zones

Instead of one-to-one user-to-server, Zero Trust looks at the whole path:

- Untrusted zone to Trusted zone
- Internal vs External
- Separate VPNs or departments

Example: Rule that denies access automatically if someone comes from an untrusted zone to a trusted zone. Or implicit trust: if you are in the corporate office (trusted zone) accessing a database in the data center (internal zone), that path can be implicitly trusted — but still verified.

### Policy Enforcement Point, Decision Point, and Administrator

This is a classic Security+ diagram you must know:

- **Policy Enforcement Point (PEP):** The gatekeeper. All traffic must pass through it. It does not decide — it enforces.
- **Policy Decision Point / Policy Engine (PDP):** Examines the request, compares it to predefined security policies, decides grant / deny / revoke.
- **Policy Administrator:** Takes the decision from the Engine and sends it to the Enforcement Point, often with access tokens / credentials.

Flow: Subject in Untrusted Zone → Data Plane → PEP → Policy Administrator → Policy Engine (decision) → Policy Administrator → PEP → If allowed, access to Trusted Zone and Enterprise Resource.

> **Exam memory:** PEP = Enforces. PDP / Engine = Decides. Administrator = Delivers the decision.

## Public Key Infrastructure (PKI)

**Exam:** General security concepts — 12% — Cryptographic solutions

**Why it is critical for IAM:** You must understand Certificates, Public Key, Private Key, Certificate Authority, CSR, Trust Chain, Revocation.

Because:

- **SAML uses certificates**
- **HTTPS uses certificates**
- **Federation uses certificates**

If you do not understand PKI, you cannot troubleshoot SSO, federation, or TLS.

### PKI — Public Key Infrastructure

PKI is policies, procedures, hardware, and software for creating, distributing, managing, storing, revoking, and handling digital certificates. It is how we associate a certificate to a person or device, usually with a Certificate Authority (CA), to prove trust.

### Symmetric vs Asymmetric Encryption

**Symmetric encryption:** Same key to encrypt and decrypt. Also called secret key / shared secret. Fast, low overhead. Problem: You must share the secret key with everyone who needs to decrypt. Above 10 people/devices, it becomes hard to manage. Like a suitcase handcuffed to a courier — if you have the key, you can open everything.

**Asymmetric encryption:** Two different but mathematically related keys, created together at the same time:

- **Private key:** Only one person/device has it. Never share it. Often protected by a password.
- **Public key:** Anyone can see and use it.

Magic: Everyone can encrypt with your public key and send to you. Only your private key can decrypt it. Even if someone has the ciphertext + public key, they cannot reverse it. You cannot derive the private key from the public key.

Example: Alice creates a key pair, posts public key publicly, keeps private key safe. Bob writes “Hello, Alice,” encrypts with Alice public key → ciphertext. Bob sends it. Alice decrypts with her private key → “Hello, Alice.”

We use both in practice: Asymmetric to exchange keys / prove identity, Symmetric for fast bulk encryption.

**Key escrow:** Third party holds private keys, or you store them locally, so you can still decrypt data if a user leaves or moves departments. Controversial, but sometimes required for availability and for government / partner projects.

[PKI and Certificates — CA, X.509, Public vs Private Key, CRL and OCSP](/images/blog/security-plus-through-eyes-iam-analyst/pki-certificates.png)

## Certificates

**Exam:** General security concepts — 12% — Cryptographic solutions

**Why it is critical for IAM:** Probably Top 10 topics for IAM. You must understand:

- **SSL/TLS** — How HTTPS secures traffic
- **X.509** — The certificate format browsers understand
- **Root CA** — The ultimate trust anchor
- **Intermediate CA** — The middle layer that issues leaf certs
- **Certificate Revocation** — How to kill a compromised cert
- **CRL** — Certificate Revocation List
- **OCSP** — Online Certificate Status Protocol
- **CSR** — Certificate Signing Request

### Digital Certificates — X.509, CSR, CRL, OCSP

A digital certificate is a file containing a public key + digital signature. Think of it as a digital ID card, but more powerful. It provides trust.

- **Trust via CA:** A CA digitally signs your certificate. If the CA trusts you, we trust you.
- **Web of Trust:** Instead of central CA, individuals sign each other certificates. If you trust your friend, and your friend signed a third party, you trust that third party.
- **Root of Trust:** Inherently trusted component — hardware, software, firmware, HSM, Secure Enclave, CA — that provides trust for a system.

### Trust Chain — Root CA to Intermediate CA to Leaf

This is the part most students miss. Trust is not one cert. It is a chain:

**Root CA** → signs → **Intermediate CA** → signs → **Leaf Certificate** (your website / app / user)

- **Root CA:** Kept offline, super protected, self-signed. Your browser trusts ~150 Root CAs built in. If Root is compromised, everything below it is untrusted.
- **Intermediate CA:** Online, does the day-to-day issuing. If an Intermediate is compromised, you revoke just that Intermediate, not the Root. This protects the Root.
- **Leaf / End-Entity Certificate:** The cert for `www.yourcompany.com`, for a user, or for a SAML IdP. It cannot sign other certs.

When your browser connects to a site, it checks: Leaf was signed by Intermediate, Intermediate was signed by Root, Root is in my trusted store → Trust.

If any link breaks, browser shows a warning.

**SSL/TLS:** When you go to a site using HTTPS, your browser and the server use the certificate to prove identity, then agree on symmetric keys for encrypted communication.

**X.509:** The standard format every browser understands. Contains serial number, version, signature algorithm, issuer, holder, public key, and more. When you click the lock in a browser, you see the X.509 certificate for that site.

**How trust works in browsers:** Your browser has hundreds of trusted CAs built in. A website buys a certificate from one of them. The CA validates that the buyer really owns that website — that validation is what you are buying, not just the signature. Browser sees the site cert was signed by a trusted CA → trusts the site.

**CSR — Certificate Signing Request:** To get a cert for your web server:

1. Create a CSR with your public key + identifying info (server, org).
2. Send CSR to CA.
3. CA validates you own/control that server.
4. CA signs with its private key and returns the certificate.

If CA does not validate properly, no one can trust its certs.

**Internal vs Public CA:** For internal apps only used inside your org, you can be your own CA (e.g., Microsoft Windows Certificate Services, OpenCA). Install your internal CA public cert on all company machines, and they will trust it like a public CA. No need to go external for internal services.

**Subject Alternative Name (SAN) / Wildcard:** A cert can list many DNS names, e.g., `*.birdfeeder.live`. That cert works for `www.birdfeeder.live`, `ftp.birdfeeder.live`, `mail.birdfeeder.live`. One cert for many devices in same domain — easy administration.

**Revocation — CRL:** When you decommission a server or an attacker steals a cert, you must revoke it. CRL = Certificate Revocation List — list of revoked certs kept on the CA. Example: Heartbleed in April 2014 (OpenSSL vulnerability leaked private keys) forced everyone to revoke old certs, put them on CRL, and install new ones. Browser finds CRL Distribution Points in the cert (URIs), downloads the list, checks if the site cert is revoked. If revoked, browser blocks access.

Problem: CRL is a big list, inefficient to download every time.

**OCSP — Online Certificate Status Protocol:** More efficient. Instead of downloading a whole list, you check status in real time. **OCSP Stapling:** Web server includes its OCSP status (signed by CA) in the TLS handshake when you connect. Browser can verify without contacting a third party. Much faster than CRL. Most modern browsers support it, but some older ones do not implement checks correctly.

**IAM Analyst view:** When SAML SSO breaks, 50% of the time it is a certificate: expired, wrong chain, or revoked. Learn to check: expiry date, chain (Root → Intermediate → Leaf), and revocation status first.

## Hashing and Digital Signatures

**Exam:** General security concepts — 12% — Cryptographic solutions

**Why it is critical for IAM:** You must know SHA-256, Hashing, Integrity, Digital Signature, Non-repudiation. This is how you prove data was not changed and who sent it.

[Hashing and Digital Signatures — SHA-256, Avalanche Effect, Sign with Private Key, Verify with Public Key](/images/blog/security-plus-through-eyes-iam-analyst/hashing-signatures.png)

A cryptographic hash is a short string representing data — also called message digest or fingerprint. Like a fingerprint represents a person, a hash represents data. **Hashing is NOT encryption.** You cannot recreate the data from the hash.

**SHA-256 example:** Text “My name is Professor Messer.” → 64 hex characters (256 bits). Change one character — period to exclamation mark — and the hash is completely different. This is the avalanche effect.

**Collision:** Two different inputs produce the same hash. Should never happen in practice. MD5 had collision problems found in 1996, so we no longer recommend MD5. Use SHA-256 or stronger.

**Uses of hashing:**

- **Verify downloads:** Download Linux ISO, hash it, compare to hash posted on site. If match, file is unchanged.
- **Store passwords:** Never store plaintext, never encrypt (because it could be decrypted). Store hash + salt. During login, hash the entered password and compare. If match, login succeeds.

**Salt:** Random data added during hashing to randomize the result. Every user gets a different salt. If five users all use password “dragon,” their stored hashes look completely different. This defeats **rainbow tables** — pre-compiled lists of every possible input + hash that can crack unsalted hashes in seconds. With salt, attacker must brute force, which takes days/weeks.

**Digital Signatures:** Provide Integrity + Authentication + Non-repudiation.

Process — Alice sends “You are hired, Bob” to Bob:

1. Alice email client hashes the plaintext.
2. Client encrypts the hash with Alice private key = Digital Signature.
3. Alice sends plaintext + signature (not encrypted in this example).
4. Bob client decrypts signature with Alice public key → gets original hash.
5. Bob hashes the plaintext himself.
6. If both hashes match, signature verifies — document is unchanged and really from Alice.

Note: This is almost the opposite of encryption. Encryption: encrypt with public key, decrypt with private key. Signature: sign with private key, verify with public key.

## Identity and Access Management

**Exam:** Security operations — 28% — Identity and access management

**Why it is critical for IAM:** This section is directly your future specialty. You must dominate:

- **Account Provisioning**
- **Deprovisioning**
- **SSO**
- **MFA**
- **Federation**
- **Permissions**
- **Roles**
- **Lifecycle**
- **IAM**
- **JML — Joiner, Mover, Leaver**

If you want to be an IAM Analyst, this is your core.

### Identification: How We Know Who Is Who

Identification is just claiming an identity. It is not security by itself — anyone can *claim* to be diego.yonoff.

In Security+ and in IAM, identities are not only people:

- **User accounts:** employees, contractors, partners
- **Service accounts:** apps and automation that need access without a human
- **Shared accounts:** used by a team — avoid them because you lose accountability
- **Guest accounts:** temporary, limited access
- **Privileged / admin accounts:** high-risk, tightly controlled
- **System accounts:** built into OS and devices

**IAM Analyst view:** We give every identity a unique ID, a clear owner, and a lifecycle. No shared admin passwords in a spreadsheet. No “test user” that lives forever. If you cannot trace an action to one person, you have an Accounting problem.

### The Identity Lifecycle: Joiner, Mover, Leaver — JML

This is where IAM becomes a daily operation — and Security+ tests it heavily.

- **Provisioning (Joiner):** Day 1 — create identity, assign baseline access by role, enroll in MFA, issue devices. Ideally automated from HR.
- **Mover:** Transfer or promotion — remove old access, add new access. This is where privilege creep happens if you only *add* and never *remove*.
- **Deprovisioning (Leaver):** Offboarding — disable access immediately, revoke tokens and sessions, recover devices, transfer ownership. Orphaned accounts are a top audit finding.
- **Access Reviews / Recertification:** Managers periodically confirm “Yes, my team still needs this.” If no one confirms, access is revoked.
- **Onboarding / Offboarding automation:** HR triggers IAM. No manual tickets, no delays.

> **Real IAM lesson:** The most dangerous account is not the hacker. It is the ex-employee whose account was never disabled, or the contractor who still has VPN access 6 months later. Deprovisioning is a security control, not just HR paperwork.

### Identity Proofing: Resolution, Validation, Attestation

Security+ wants a formal process to verify a user really is who they say they are, especially at account creation:

- **Resolution:** Ensure you are not assigning rights to someone who should not be on the network. Identify the person in the system.
- **Validation:** User provides something only they know — password, answers to security questions.
- **Attestation:** Additional details to verify identity — government documents like passport or driver license, in-person meeting, or automated checks like credit report questions about where they lived or assets they owned.

IAM stores for each user: name, attributes, group permissions, application access. That is the core data you protect.

### Federation, SSO, and the Protocols That Make IAM Work

This is the part that scares most Security+ students — because it is a lot of acronyms. Let us make it simple.

[SSO and Federation Flow — User logs in once to IdP, IdP sends token to apps](/images/blog/security-plus-through-eyes-iam-analyst/sso-federation.png)

### SSO and Federation in One Sentence

- **Single Sign-On (SSO):** Log in once, access many apps without logging in again. In Windows, you log in once and get access to printers, shares, apps. Usually on a timer — e.g., 24 hours — then you authenticate again.
- **Federation:** Trust between different organizations / domains so identities work across them. Your company IdP trusts a partner app, so you can log in there without a new account. Example: “Log in with Google / Facebook / LinkedIn” on a third-party site — no local account needed, the site trusts the IdP.

**How it works:** You log in to your Identity Provider (IdP) — like Okta or Entra ID. The IdP sends a secure token to the app (the Service Provider). The app trusts the IdP, so it lets you in.

### The Protocol Cheat Sheet

| Protocol | What it does | Used for | Remember it as |
| --- | --- | --- | --- |
| **SAML** | Federation + SSO for web apps | Enterprise SSO (Okta to Salesforce) | XML, older, enterprise web SSO |
| **OAuth** | Authorization (delegated access) | “Allow Zapier to access my Google Drive” without sharing password | Authorization, *not* authentication |
| **OpenID Connect (OIDC)** | Authentication on top of OAuth | Modern SSO, mobile + web apps | Authentication, JSON tokens |
| **LDAP** | Directory lookup | Query Active Directory, find users/groups | Phonebook for directories |
| **Kerberos** | Authentication in Windows domains | Active Directory login, ticket-based | Tickets, AD default |
| **RADIUS** | Centralized AAA for network access | VPN, Wi-Fi, network devices | Network AAA |
| **TACACS+** | AAA for device admin | Cisco routers/switches admin access | Device admin AAA, separates AAA |
| **802.1X (Port-Based Network Access Control)** | Network port authentication | Wi-Fi / wired before you get network access | Port-based control |

> **Classic exam traps:**
> - OAuth = Authorization. OIDC = Authentication. Do not mix them.
> - SAML = XML. OIDC = JSON / JWT. If the question mentions XML assertions, it is SAML.
> - Kerberos uses tickets. RADIUS uses UDP and combines authentication + authorization. TACACS+ uses TCP and separates all three AAA functions.

### SAML Flow Step-by-Step

1. Client wants a URL on the Resource Server, but is not logged in.
2. Resource Server sends encrypted SAML request and redirects to Authorization Server / IdP.
3. User provides credentials to IdP, IdP checks and creates SAML token.
4. Client presents SAML token to Resource Server and gains access.

SAML was not designed for mobile. That is why OAuth + OIDC are better for mobile and multi-device.

### OAuth Example

You want Zapier to use your Google Drive. You go to Zapier, tell it you want Google resources. Zapier asks for authorization to see, edit, create, delete in Drive. You click Allow. Now Zapier and Google are linked via OAuth — Zapier never sees your Google password.

### LDAP and Directory Services

- **LDAP — Lightweight Directory Access Protocol:** Protocol for accessing large directories. Standard is X.500 from ITU. Original version was DAP on OSI, updated to LDAP for other OSs.
- **Distinguished Names (DN):** Format is attribute=value, e.g., CN=Diego, OU=IT, O=Company, C=CO. CN = Common Name.
- **Directory Information Tree:** Hierarchical tree of container objects (Country → Organization → Organizational Unit → Leaf objects like users/devices).

- **Active Directory (AD):** Microsoft on-prem directory — users, groups, Group Policy, Kerberos.
- **Microsoft Entra ID (formerly Azure AD):** Cloud identity, modern SSO, Conditional Access.
- **Cloud IdPs:** Okta, Entra ID, Google Workspace — where modern IAM lives.

### Interoperability

When choosing tech, check interoperability:

- New VPN concentrator supports LDAP? Perfect if you already have AD / LDAP.
- New app uses OAuth? You need an API to provide authentication, then OAuth for authorization.

Decisions must fit the broader org goals, not just one app.

## Access Controls

**Exam:** Threats, vulnerabilities, and mitigations — 22% — Mitigation techniques

**Why it is critical for IAM:** Very important for interviews. You must know:

- **RBAC**
- **ABAC**
- **DAC**
- **MAC**
- **Least Privilege**
- **Privileged Access**

If you cannot explain RBAC vs ABAC in an interview, you will not get the IAM job.

Once you are authenticated, Authorization decides your permissions.

[Access Control Models — DAC, MAC, RBAC, ABAC, Rule-Based + Data Classification](/images/blog/security-plus-through-eyes-iam-analyst/access-controls.png)

### The Access Control Models — The Must-Know Table

| Model | How it works | Real example | Remember it as |
| --- | --- | --- | --- |
| **DAC — Discretionary Access Control** | Owner decides who gets access | You share your Google Drive file, set read-only vs edit | Owner decides |
| **MAC — Mandatory Access Control** | System enforces labels, user cannot change it | Military: Top Secret / Secret / Confidential | System decides, labels rule |
| **RBAC — Role-Based Access Control** | Permissions grouped by role | All “Help Desk” get password-reset rights | Role decides |
| **ABAC — Attribute-Based Access Control** | Rules based on attributes | Only Finance in Colombia, 9am-6pm, on corporate device | Attributes decide |
| **RuBAC — Rule-Based Access Control** | Rules / conditions apply to all | No logins after 10pm, only Chrome can fill form | Rule decides |

> **Exam trick:** If the question mentions **roles, job titles, or departments**, it is RBAC. If it mentions **location, time, device, department *combined* in a policy**, it is ABAC. If it mentions **clearance labels that users cannot change**, it is MAC. If it mentions **a rule like “only 9am-5pm”**, it is RuBAC.

In real IAM, most companies live on **RBAC + ABAC**. You build roles for Joiner-Mover-Leaver (JML), then you add conditions like location or device trust with Conditional Access in Entra ID or Okta.

### The Principles That Govern Authorization

- **Least Privilege:** Give only the minimum access needed to do the job. No “just in case” admin rights. By default, every user has limited privileges. If they run malware, damage is limited to their rights.
- **Separation of Duties (SoD):** No one person should complete a sensitive process alone. The person who requests access should not be the one who approves it.
- **Job Rotation and Mandatory Vacations:** If someone is always the only person who can do a task, fraud can hide. Rotating roles exposes it.
- **Need-to-Know:** Even if you have clearance, you only get access if your job requires it.
- **Time-of-Day Restrictions:** Access only during work hours or for a limited window. Example: Training room network inaccessible midnight-6am, R&D databases only 8am-6pm. For global orgs, include time zone.
- **Implicit Deny:** By default, deny everything. Then allow explicitly. This is the Zero Trust mindset.

**IAM Analyst view:** Least privilege is not a one-time project. People change teams, get promoted, take on side projects. Without regular reviews, they accumulate access — this is called **privilege creep**. Your job is to catch it.

## Multifactor Authentication (MFA)

**Exam:** Security operations — 28% — Identity and access management

**Why it is critical for IAM:** Mandatory. You must know:

- **Something you know**
- **Something you have**
- **Something you are**
- **Passwordless**
- **FIDO**
- **WebAuthn**

This is the biggest IAM area in Security+.

[MFA and Passwordless — Something You Know, Have, Are + FIDO2 and WebAuthn Passkeys](/images/blog/security-plus-through-eyes-iam-analyst/mfa-passwordless.webp)

### The 5 Authentication Factors

Security+ expects you to know these by heart:

- **Something you know:** password, PIN, security question, unlock pattern
- **Something you have:** phone, smart card, hardware token, authenticator app, USB security key
- **Something you are:** fingerprint, face, iris, voiceprint — biometrics
- **Somewhere you are:** location, IP, geofencing, GPS
- **Something you do:** typing pattern, voice pattern, behavior

> **MFA vs 2FA:** 2FA = exactly two factors. MFA = two *or more*. The key rule: they must be from **different categories**. Password + PIN is NOT MFA — both are “something you know.” Password + authenticator app IS MFA.

### Biometrics — Details That Matter for the Exam

Biometrics store a mathematical representation, not a picture of your fingerprint. That is why it is hard to change — you cannot reset a fingerprint like a password. It can be circumvented, so it is usually used with another factor.

### Somewhere You Are — Geolocation

If a login is attempted from a different country than 10 minutes ago, the system may block it. IP address gives a rough location, but it is not perfect — especially with IPv6. Combining IP + GPS + other location services makes a stronger factor.

### Passwordless, FIDO, WebAuthn

Passwordless is the future of IAM, and Security+ V7 expects you to know it:

- **Passwordless:** No password to steal, phish, or reuse. You authenticate with something you have + something you are.
- **FIDO / FIDO2:** Fast Identity Online standard. Your private key never leaves your device (phone, security key). The server only stores your public key. Even if the server is breached, attacker cannot log in as you.
- **WebAuthn:** Web standard that lets browsers use FIDO2. Example: You go to a site, it asks for your passkey, you unlock with fingerprint on your phone, you are in. No password typed.
- **Passkeys:** The modern implementation of FIDO2 + WebAuthn. Synced across your devices, phishing-resistant because they only work on the real domain.

Example: Face recognition to unlock phone, PIN to log in to Windows Hello, passkey to log in to Entra ID. Often used after an initial password login, then passwordless takes over.

**Why this matters for phishing:** A normal MFA push can be phished with MFA Fatigue. A FIDO2 passkey cannot — it is bound to the real domain. If you are on a fake site, the passkey simply will not work. That is why companies are moving to phishing-resistant MFA.

### Just-in-Time (JIT) Permissions

Instead of giving a technician permanent admin rights, JIT gives temporary admin access for a limited time with temporary credentials:

1. Technician requests access from a central clearinghouse / password vault.
2. Vault checks policy and creates ephemeral credentials based on primary credentials — primary credentials are never shown.
3. Technician fixes the issue, credentials expire and are deleted.

If an attacker breaches the technician normal account, they do not get admin access.

### Authentication Attacks You Must Recognize

- **Brute force:** Trying many passwords. Mitigation: lockout, throttling, MFA.
- **Credential stuffing:** Reusing leaked passwords from another breach. Mitigation: unique passwords, MFA, breached-password detection.
- **Password spraying:** Trying one common password against many accounts. Harder to detect than brute force.
- **Phishing / Social engineering:** Tricking the user. Mitigation: phishing-resistant MFA (FIDO2), training, conditional access.
- **Man-in-the-Middle / Session hijacking:** Stealing a session after login. Mitigation: TLS, secure cookies, short session timeouts.

If you understand the attack, the control makes sense. That is how you pass Security+ — and how you defend a real environment.

## Password Security

**Exam:** Security operations — 28% — Identity and access management

**Why it is critical for IAM:** You must know Password Managers, Password Policies, Passwordless, Credential Management. Passwords are still the most attacked credential.

### Password Security

Forget “change your password every 30 days.” Modern Security+ guidance is:

- **Entropy:** How unpredictable a password is. Avoid single words or obvious phrases. Use upper + lower + numbers + special characters. Longer is better.
- **Minimum length:** At least 8 characters, but requirements are increasing as computers get faster.
- **Password age / expiration:** Timer that forces change after 30 / 60 / 90 days. If you do not change it, you cannot log in.
- **Password history:** System remembers old passwords so you cannot reuse them. Critical systems may require change every 15 or 7 days.
- **Unique passwords per account:** Prevents one breach from unlocking many accounts.

**Password managers:** Store all passwords in one encrypted database. You access it with MFA. Good managers show health, detect compromised passwords, and generate random unique passwords automatically. Enterprise managers do this for all employees.

**Credential Management:** In IAM, you do not just set a policy. You manage the whole lifecycle: creation, rotation, vaulting, revocation, and monitoring for leaked credentials. If a password appears in a breach, force a reset automatically.

**Passwordless:** See MFA section above — FIDO2, WebAuthn, passkeys. The goal is to remove passwords entirely where possible.

---

## VERY IMPORTANT FOR IAM: You Will See These Every Week

## Phishing

**Exam:** Threats, vulnerabilities, and mitigations — 22% — Threat vectors + Security program management and oversight — 20% — Security awareness

**Why it is very important for IAM:** Phishing is how most IAM breaches start. You must know:

- **Credential Theft** — Attacker steals username + password via fake login page
- **MFA Fatigue** — Attacker spams MFA pushes until user approves one out of tiredness
- **Social Engineering** — Tricking a human, not hacking a system

Phishing is social engineering via communication methods to make you think something is real when it is not, to get you to give up private info — username, password, financial data.

[Phishing Types — Email Phishing, Smishing, Vishing, Typosquatting, Pretexting](/images/blog/security-plus-through-eyes-iam-analyst/phishing-types.png)

### Real Example: Fake Rackspace Email

Email in spam folder: “Dear user, we notice your email has not been confirmed for the new upgraded service. You will be blocked from sending and receiving emails if not confirmed.” With a button “Confirm Email Now.”

Red flags:

- Sender is icloud.com but message is about Rackspace — mismatch.
- Spacing / fonts look wrong.
- Urgency / deadline: “You will be blocked.”
- Link goes to a fake Rackspace login page that looks almost real, but side-by-side you see differences — same suspicious image added to make it look legitimate.

If attacker gets your email, they can reset passwords for PayPal and other services via email, or get you to click a link that downloads malware.

> **Best practice:** Never click links in email. Go directly to the site by typing the address.

### Phishing Techniques You Must Know for Security+

- **Phishing (Email):** Fake email impersonating trusted sender, malicious links/attachments.
- **Smishing (SMS Phishing):** Text message. Example: Fake USPS message: “Package suspended due to incorrect address, click link.” Clicking gives attacker your login.
- **Vishing (Voice Phishing):** Phone call. Spoofed caller ID, “We are from Visa, your automated payment failed, give us details.” Or “We are from your bank.”
- **Typosquatting:** Fake domain that looks like real one. Example: professormessor.com (double S) vs real professormesser.com. One letter difference tricks you.
- **Pretexting:** Outright lying — made-up story to drag you into drama so you click or log in. “Hi, we are from Visa...” is also pretexting.
- **Fake check scam, phone verification code scam, and many others:** All rely on trust + urgency.

### MFA Fatigue — The Attack That Bypasses MFA

[Phishing and MFA Fatigue — Attacker spams MFA pushes until user approves one](/images/blog/security-plus-through-eyes-iam-analyst/phishing-mfa-fatigue.webp)

This is critical and very exam-relevant in V7:

1. Attacker already has your password (from phishing or breach).
2. They try to log in. You get an MFA push: “Approve?”
3. You deny it. They try again. And again. And again — 20, 50, 100 times at 3am.
4. Tired, confused, half asleep, you tap Approve just to make it stop. Attacker is in.

Mitigations an IAM Analyst must implement:

- **Number matching:** Instead of just Approve / Deny, user must type the number shown on login screen. Attacker cannot see that number.
- **Limit push attempts:** Lock account after X denied pushes, alert SOC.
- **Phishing-resistant MFA:** FIDO2 / WebAuthn passkeys do not have pushes to fatigue. No push = no fatigue.
- **Conditional Access:** Block logins from impossible travel or high-risk IPs before MFA is even sent.

In Entra ID Protection, MFA Fatigue shows up as repeated failed / denied MFA attempts + suspicious authentication. You must know how to spot it in logs.

## Indicators of Compromise (IoCs)

**Exam:** Security operations — 28% — Alerting and monitoring + Data sources

**Why it is very important for IAM:** This appears continuously in Entra ID Protection. You must know:

- **Impossible Travel**
- **Failed Logins**
- **Account Lockouts**
- **Suspicious Authentication**

Accounting is logging, monitoring, and auditing. Without it, you cannot prove who did what.

Security+ expects you to know:

- **Audit logs:** Who logged in, when, from where, what they accessed, what changed
- **SIEM:** Central tool that collects and correlates logs (Splunk, Microsoft Sentinel)
- **Non-repudiation:** A user cannot deny they did an action because you have proof — logs + MFA + certificates
- **Accountability:** Every action traces back to one identity

In IAM, accounting is how you survive an audit. When an auditor asks “Who had admin access to finance in March and what did they do?” you should be able to answer in minutes, not weeks.

### Indicators of Compromise (IoCs)

An IoC is evidence where you are highly confident there has been a compromise.

[Indicators of Compromise — Lockout, Impossible Travel, Resource Spike, Out-of-Cycle Logging, Missing Logs, Exfiltration](/images/blog/security-plus-through-eyes-iam-analyst/indicators-of-compromise.png)

- **Account lockout:** Account locked after too many failed attempts, even though you did not try. Could also be administratively disabled by someone — if no one was tasked to do it, that is an IoC. Attackers may intentionally lock an account to call help desk pretending to be the user and get a password reset. That is why password reset processes must be strong.
- **Impossible travel / Impossible logins:** Login from Omaha, Nebraska, then a few minutes later login from Australia for the same user. Physically impossible. Check auth logs for time + location. Note: legitimate users can have multiple devices, but impossible speed + distance is a red flag.
- **Failed Logins:** Spike in failed logins for one user or across many users = brute force or password spraying. In Entra ID, look for “Sign-in failed” with error codes for wrong password + MFA denied.
- **Suspicious Authentication:** Login at 3am, from a Tor IP, from a device never seen before, with a legacy auth protocol (IMAP, POP) that bypasses MFA. All of these are high-risk signals in Entra ID Protection.
- **Resource consumption:** Attacker transferring files out, or malware running. Spike in traffic at 3am, high CPU, firewall logs showing unusual flows. Sometimes a breach is only noticed by one small file transfer at an unusual time.
- **Resource inaccessibility:** Server suddenly inaccessible because attacker tried an exploit and crashed it, or network disrupted to run other exploits elsewhere. Data suddenly encrypted = possible ransomware. Account locked = possible brute force.
- **Out-of-cycle logging:** Logs that should not be there at that time. Example: Patches are normally pushed on a known schedule. If you see installs at an unexpected time, that is out-of-cycle. Firewall logs showing transfers at unusual times are also IoCs.
- **Missing / deleted logs:** Attackers delete logs to hide. Set alerts for missing logs, not just for logs that exist.
- **Private data on the internet:** Your sensitive data suddenly public. Often combined with ransomware — attackers exfiltrate first, encrypt, then threaten to release if you do not pay. Researchers may find it on a public server before you know you were breached.
- **Blocked updates:** Malware disables antivirus updates / security patches to stay longer. If you cannot reach security sites or download patches, that is an IoC.
- **Unusual traffic:** Most traffic is domestic, but you see uptick from international sites, DNS modified, files being read far more than normal.

**IAM Analyst view in Entra ID Protection:** Check daily: Risky Users, Risky Sign-ins, Impossible Travel, Leaked Credentials, MFA Fatigue patterns. Those four dashboards are your IoC watchlist.

## Segmentation and Access Control

**Exam:** Threats, vulnerabilities, and mitigations — 22% — Mitigation techniques

**Why it is very important for IAM:** Segmentation is how you limit blast radius. You must know:

- **ACLs**
- **Access Control**
- **Least Privilege**

Segmentation limits the scope of a security event by splitting the network into smaller pieces.

- **Physical segmentation:** Physically separating devices.
- **Logical segmentation:** VLANs on switches.
- **Virtual segmentation:** Cloud / VM architectures.

Why segment?

- **Performance:** Dedicate a subnet to high-bandwidth app so other users do not affect it.
- **Security:** Users should not talk directly to database server. Users → App Server → Database Server. Firewall / ACL enforces this.
- **Compliance:** PCI DSS requires credit card data completely separate from rest of network.

### Access Control Lists (ACLs)

ACLs allow / disallow traffic through network, OS, or other tech based on source IP, destination IP, port, time of day, user, and more.

Example: Bob can read files on a resource. Fred can access network. James can access the internal network range only on TCP 80, 443, 8088. Very granular.

ACLs also exist in OS: Folder/file permissions, groups, users.

Important: Configure ACLs carefully or you can lock yourself out from building other ACLs.

### Application Allow Lists and Deny Lists

OS can allow / deny which apps can run:

- **Allow list:** Nothing runs unless specifically approved. Restricted, secure. Only what is on list runs.
- **Deny list:** Everything runs except what is on bad list. More flexible. Example: Antivirus — allows everything until it identifies known bad virus/malware, then blocks it.

Windows controls:

- **Application hash:** Identify app by hash, not name. If app changes, hash no longer matches, rule does not apply.
- **Digital signature:** If app is signed by Microsoft, Adobe, Google, allow it. If not signed, block it.
- **Path:** Allow / deny apps running from a specific directory.
- **Network zones:** Private vs Public network rules.

## Data Types and Classifications

**Exam:** Security architecture — 18% — Data protection

**Why it is very important for IAM:** Classification drives your access model. You must know:

- **PII**
- **Sensitive Data**
- **Restricted Data**
- **Confidential Data**

[Data Classification — Public, Private, Sensitive, Confidential, Critical](/images/blog/security-plus-through-eyes-iam-analyst/data-classification.webp)

Data is the most important asset an org owns, but not all data is the same.

### Types of Data

- **Regulated data:** Third party sets rules. Example: Credit card data must comply with PCI DSS. Government laws dictate storage and retention.
- **Trade secrets:** Secrets / processes known only to org. Competitors want them. Must be protected.
- **Intellectual Property (IP):** Others can see it, but protected by copyright / trademark law.
- **Legal information:** Much is public (court records, judge, attorney), but PII and sensitive details are stored separately, often in different systems.
- **Financial details:** Internal company finances private, plus your personal bank / payment info private.
- **Human-readable vs Non-human-readable:** Document / spreadsheet = human-readable. Encoded data / barcode = non-human-readable. Some formats are both — barcode + numbers at bottom for humans.

### Sensitive Data Categories

- **Proprietary data:** Data unique to that org, only used by that org, not found outside.
- **PII — Personally Identifiable Information:** Details that tie back to an individual: name, date of birth, mother maiden name, biometric info, address.
- **PHI — Protected Health Information:** Health details specific to an individual: health status, health records, health care payments.

### Classifications

Different sensitivity = different permissions, processes, network zones.

- **Public / Unclassified:** Anyone can view.
- **Private / Classified / Restricted:** Need additional rights or NDA to view. Restricted Data = highest internal restriction, only a small group.
- **Sensitive:** Includes IP, PII, PHI. Sensitive Data = if leaked, causes harm, but not catastrophic.
- **Confidential:** More sensitive, need additional access. Confidential Data = if leaked, causes serious business harm.
- **Critical:** Must always be accessible. Create processes to maintain uptime and availability.

Example: License tag numbers may be relatively easy to reference, but medical history should never be accessible to others. So they get different sensitivity levels, different permissions, and for very sensitive data, a restricted area of the network.

**IAM Analyst view:** Classification drives your access model. If data is PHI, you need stricter RBAC, logging, encryption, and access reviews than if it is Public.

## Risk Management

**Exam:** Security program management and oversight — 20% — Risk management

**Why it is very important for IAM:** You do not just grant access. You manage risk. You must know:

- **Risk Assessment**
- **Risk Register**
- **Risk Tolerance**
- **Risk Appetite**

[Risk Management — Risk Register, Risk Appetite, Risk Tolerance, Business Impact Analysis](/images/blog/security-plus-through-eyes-iam-analyst/risk-management.webp)

Risk management identifies where risks might be and addresses them before they become larger. Threats can come from inside or outside. As org grows, risk grows.

### Key Terms You Must Know for V7

- **Risk Assessment:** The process of identifying risks, analyzing likelihood + impact, and deciding what to do. Example: “What is the risk if 200 ex-employees still have active accounts?”
- **Risk Register:** The central document / table where all risks live. Columns: Risk ID, Description, Likelihood, Impact, Risk Level, Owner, Status. Example: R-001 Unauthorized Access via Stolen Credentials — High — Owner: IAM Team — Status: Mitigating. The register is what auditors ask for first.
- **Risk Tolerance:** The maximum variance from appetite that is acceptable. Example: Appetite is “we accept moderate risk,” Tolerance is “we will not accept more than 25% deviation from that.”
- **Risk Appetite:** The amount of risk the org is *willing* to pursue to achieve objectives. Example: A startup may have high appetite for speed, a bank has low appetite for data loss.
- **Business Impact Analysis (BIA):** If a system goes down, how much does it hurt? RTO = how fast you must recover, RPO = how much data you can afford to lose. Finance: RTO 4 hrs, RPO 1 hr, Impact High.
- **Risk Strategies:** Accept, Mitigate, Transfer (insurance / third party), Avoid. Example: Transfer risk of breach costs to cyber insurance, Mitigate risk of orphaned accounts with automation.

### Types of Risk Assessments

- **One-time:** For a specific project. Example: Acquiring another org — what risk does that bring? Installing new equipment/software — what is the risk?
- **Ongoing / Change Control:** Every change goes through change control, and one step is understanding risk of that change.
- **Ad hoc (Latin: “for this”):** For one specific purpose only. Example: CEO returns from conference, learns about a new attack type, wants to know if org is susceptible. Create a committee, assess just that threat, present report, disband committee. Narrow scope, unlikely to repeat.
- **Recurring / Scheduled:** Every 3 months, 6 months, 1 year. Internal team requests updates and keeps ongoing documentation. Or required by mandate — e.g., PCI DSS requires annual risk assessment if you store credit cards.

**IAM Analyst view:** Every access request is a risk decision. “Should this contractor get admin for 6 months?” = Risk Assessment. “We have 500 orphaned accounts” = Risk Register entry. Your job is to make risk visible, not invisible.

## Compliance

**Exam:** Security program management and oversight — 20% — Security compliance + Governance + Audits

**Why it is very important for IAM:** You must know:

- **GDPR**
- **Compliance**
- **Auditing**
- **Governance**

Compliance = meeting a series of standards. Standards may come from regulations/laws or agreements with third parties. Penalties for non-compliance: fines, loss of employment, incarceration.

[Compliance and Governance — GDPR, HIPAA, SOX, GLBA, Policies, Audits, Attestation, Monitoring](/images/blog/security-plus-through-eyes-iam-analyst/compliance-governance.webp)

### Internal vs External Compliance

- **Internal:** Central Compliance Officer (CCO) ensures org complies with state, local, federal requirements, and informs others of status.
- **External:** Third-party requirements, ongoing reporting (e.g., annual compliance report). If reporting is incorrect or missed, penalties or sanctions.

### Major Regulations

- **GDPR — General Data Protection Regulation (EU):** Protects personal data of EU residents. Key IAM impacts: Right to be forgotten (you must be able to delete a user fully), Data minimization (only collect what you need), Consent, Breach notification within 72 hours. Fines up to 20M euros or 4% of global turnover. Even if your company is in Colombia, if you handle EU user data, GDPR applies.
- **SOX — Sarbanes-Oxley Act (2002):** Public Company Accounting Reform and Investor Protection Act.
- **HIPAA — Health Insurance Portability and Accountability Act:** Medical info in US remains private. Fines: Up to $50,000 + up to 1 year prison (Class 6 Felony) for non-compliance. Under false pretenses: up to $100,000 + up to 5 years (Class 5 Felony). Intent to sell/transfer/use identifiable health info for commercial advantage / personal gain / malicious harm: up to $250,000 + up to 10 years. Civil fines: max $100 per violation, up to $25,000 total for identical requirement.
- **GLBA — Gramm-Leach-Bliley Act (1999):** Financial institutions privacy notices — the privacy note you get from your bank.

### Reputational Damage — Uber Example

October 2016: Uber breached, over 25 million names, emails, phone numbers exfiltrated. Uber did not announce until November 2017, over a year later. Allegedly paid hackers $100,000 to stay quiet via NDA.

2018: Uber paid $148M in fines. Hackers pled guilty Oct 2019. May 2023: Former CSO sentenced to 3 years probation + $50,000 fine.

If they had announced the breach originally, they would have been in compliance. Hiding it caused financial + reputational damage. Many states require disclosure if breached — disclosing can cause short-term stock drop, but hiding is far worse.

Other consequences: Lose license required to sell product (huge economic hit), other orgs limited from purchasing from sanctioned company, expensive to regain license.

Contractual compliance: Agreement between two orgs. If one breaks compliance, contract is breached. Can often be resolved between orgs without legal proceeding.

### Due Care, Due Diligence, Attestation, Monitoring, Governance, Auditing

- **Due Care:** Activities you do internally, acting in good faith.
- **Due Diligence:** Activities with a third party, acting in good faith.
- **Attestation / Acknowledgment:** Executive in charge signs off that compliance is in good standing. Executive is ultimately responsible.
- **Compliance Monitoring:** Ongoing tracking with internal tools, sometimes with third parties. Large companies automate as much as possible — automated systems collect data from people, third parties, other parts of org, compile reports, keep them up to date.
- **Governance:** The structure: policies, standards, procedures, roles, who decides, who is accountable. IAM Governance = who can approve access, how often you review, what you log.
- **Auditing:** Internal audit (your own team checks) vs External audit (third party checks). Auditors ask for: access reviews, JML evidence, MFA enforcement, PAM logs, risk register. If you cannot show evidence, you fail — even if you did the work.

## Privileged Access Management (PAM) and Governance

**Exam:** Security operations — 28% — Identity and access management

Security+ does not just want you to give access. It wants you to *control* powerful access.

- **Privileged Access Management (PAM):** Vaulting, rotating, and monitoring admin credentials. No standing admin access — use just-in-time (JIT) access that expires.
- **Privileged Account Management:** Separate admin accounts from daily accounts. Never browse email as Domain Admin.
- **Just-in-Time (JIT) / Just-Enough Access:** Grant elevated access only when needed, only for a short time, only for that task.
- **Access Control Lists (ACLs):** Rules on files, folders, firewalls that say who can do what.
- **Policy / Governance:** Who approves access? How is it documented? What does the auditor check? IAM is not just tech — it is policy.

**IAM Analyst view:** If a developer says “I need admin forever just in case,” your answer is PAM + JIT + approval workflow. Convenience is not a security control.

## Appendix: Complete Security+ V7 Map - All Domains and Subtopics from CompTIA

This is the official V7 overview, in plain English, so you can see where every IAM topic sits and what else the exam covers around it. No exam section numbers, only domain names and weights.

### General security concepts — 12%

- **Security controls:** Comparing technical, preventive, managerial, deterrent, operational, detective, physical, corrective, compensating, and directive controls.
- **Fundamental concepts:** Summarizing confidentiality, integrity, and availability (CIA), non-repudiation, authentication, authorization, and accounting (AAA), zero trust, and deception and disruption technology.
- **Change management:** Explaining business processes, technical implications, documentation, and version control.
- **Cryptographic solutions:** Using public key infrastructure (PKI), encryption, obfuscation, hashing, digital signatures, and blockchain.

**IAM connection:** Security controls are the categories you choose from when you design IAM. Example: MFA is a technical + preventive control. An access review is a managerial + detective control. A warning banner is a deterrent + directive control. Change management is why you cannot just grant admin on Friday without a ticket, approval, and rollback plan.

**Deception and disruption:** Honeypots, honeynets, and decoy accounts that attract attackers away from real assets and create high-confidence alerts. In IAM, a decoy admin account that should never be used is a classic deception control. If someone logs into it, you know it is an attack.

**Obfuscation and blockchain:** Obfuscation hides meaning without strong encryption, like masking part of a password or token in logs. Blockchain provides a tamper-evident ledger using hashing and signatures. You do not need to build a blockchain for IAM, but you need to know why hashing plus signatures makes it trustworthy.

### Threats, vulnerabilities, and mitigations — 22%

- **Threat actors and motivations:** Comparing nation-states, unskilled attackers, hacktivists, insider threats, organized crime, shadow IT, and motivations like data exfiltration, espionage, and financial gain.
- **Threat vectors and attack surfaces:** Explaining message-based, unsecure networks, social engineering, file-based, voice call, supply chain, and vulnerable software vectors.
- **Vulnerabilities:** Explaining application, hardware, mobile device, virtualization, operating system based, cloud-specific, web-based, and supply chain vulnerabilities.
- **Malicious activity:** Analyzing malware attacks, password attacks, application attacks, physical attacks, network attacks, and cryptographic attacks.
- **Mitigation techniques:** Using segmentation, access control, configuration enforcement, hardening, isolation, and patching.

**IAM connection:** Most IAM attacks start here. Phishing is a message-based vector. Password spraying and credential stuffing are password attacks. Shadow IT is a user creating an account in a tool IT never approved, outside your SSO and MFA. Your mitigation is IAM: enforce MFA, enforce access control, enforce configuration, and segment so a compromised account cannot move everywhere.

### Security architecture — 18%

- **Architecture models:** Comparing on-premises, cloud, virtualization, Internet of Things (IoT), industrial control systems (ICS), and infrastructure as code (IaC).
- **Enterprise infrastructure:** Applying security principles to infrastructure considerations, control selection, and secure communication and access.
- **Data protection:** Comparing data types, securing methods, general considerations, and classifications.
- **Resilience and recovery:** Explaining high availability, site considerations, testing, power, platform diversity, backups, and continuity of operations.

**IAM connection:** Architecture decides where identity lives. On-premises uses Active Directory. Cloud uses Entra ID, Okta, or Google Workspace. Hybrid uses federation between both. Resilience is why you need more than one IdP path, backups of directory data, and a break-glass admin account stored securely for when SSO is down.

### Security operations — 28%

- **Computing resources:** Applying secure baselines, mobile solutions, hardening, wireless security, application security, sandboxing, and monitoring.
- **Asset management:** Explaining acquisition, disposal, assignment, and monitoring and tracking of hardware, software, and data assets.
- **Vulnerability management:** Identifying, analyzing, remediating, validating, and reporting vulnerabilities.
- **Alerting and monitoring:** Explaining monitoring tools and computing resource activities.
- **Enterprise security:** Modifying firewalls, IDS and IPS, DNS filtering, DLP (data loss prevention), NAC (network access control), and EDR and XDR (endpoint and extended detection and response).
- **Identity and access management:** Implementing provisioning, SSO (single sign-on), MFA (multifactor authentication), and privileged access tools.
- **Automation and orchestration:** Explaining automation use cases, scripting benefits, and considerations.
- **Incident response:** Implementing processes, training, testing, root cause analysis, threat hunting, and digital forensics.
- **Data sources:** Using log data and other sources to support investigations.

**IAM connection:** This is your home domain. Provisioning, SSO, MFA, and privileged access tools live here. But IAM also feeds the rest: asset management needs to know who owns each account, vulnerability management needs to know which accounts can patch, alerting needs IAM logs, and incident response starts with “disable the account, revoke sessions, check what it accessed.” Automation is how JML works at scale: HR triggers a workflow, IAM provisions automatically, no manual tickets.

### Security program management and oversight — 20%

- **Security governance:** Summarizing guidelines, policies, standards, procedures, external considerations, monitoring, governance structures, and roles and responsibilities.
- **Risk management:** Explaining risk identification, assessment, analysis, register, tolerance, appetite, strategies, reporting, and business impact analysis (BIA).
- **Third-party risk:** Managing vendor assessment, selection, agreements, monitoring, questionnaires, and rules of engagement.
- **Security compliance:** Summarizing compliance reporting, consequences of non-compliance, monitoring, and privacy.
- **Audits and assessments:** Explaining attestation, internal and external audits, and penetration testing.
- **Security awareness:** Implementing phishing training, anomalous behavior recognition, user guidance, reporting, and monitoring.

**IAM connection:** Governance is who approves access and how you prove it. Third-party risk is why vendors do not get permanent VPN and admin. You assess the vendor, sign an agreement, give least privilege, monitor, and remove access when the contract ends. Security awareness is why phishing training and reporting a suspicious MFA push matter. Audits and assessments are where your access reviews, JML evidence, and MFA enforcement are tested.

---

## Third-Party Risk, Security Awareness, and Incident Response: The IAM Side

**Exam:** Security program management and oversight — 20% — Third-party risk, Audits and assessments, Security awareness + Security operations — 28% — Incident response, Vulnerability management

These three topics are not in your CRITICAL list, but Security+ V7 tests them and IAM owns a big part of them in real life.

### Third-Party Risk

When a vendor, contractor, or partner needs access, you cannot treat them like an employee.

- **Vendor assessment and selection:** Before access, check what data they need, how they protect it, and if they had breaches.
- **Agreements:** Contract, NDA, data processing agreement. Who is liable if they leak data.
- **Monitoring:** Their accounts are monitored like any other, with extra attention to privileged access and data exfiltration.
- **Questionnaires and rules of engagement:** Formal questions about their security controls, and clear rules for what they can and cannot do.
- **Offboarding:** When the contract ends, deprovision immediately. This is the most common third-party failure.

Example: A support vendor needs access to your ticketing system for 30 days. You create a time-boxed account, with SSO + MFA, with access only to that app, with session monitoring, and an auto-expiry date. No VPN, no standing admin.

### Security Awareness

Security awareness is not just a video once a year. In V7 it means:

- **Phishing training:** Simulated phishing, how to spot credential theft, how to report.
- **Anomalous behavior recognition:** Teach users to recognize impossible travel alerts, unexpected MFA pushes, and login from a new device.
- **User guidance and reporting:** Clear steps: Do not approve an MFA push you did not request. Report it in one click. Do not click links in email, go directly to the site.
- **Monitoring:** Track who reports, who clicks, who needs more training.

IAM Analyst view: If users report MFA fatigue quickly, you can block the attacker before they get in. Awareness is a detection control.

### Incident Response and Vulnerability Management

- **Incident response:** Processes, training, testing, root cause analysis, threat hunting, and digital forensics. IAM steps in an incident: disable compromised accounts, revoke tokens and sessions, force password reset, check audit logs for what was accessed, preserve evidence.
- **Vulnerability management:** Identify, analyze, remediate, validate, and report vulnerabilities. IAM relevance: Which accounts can patch production? Who approved the change? Are service accounts using vulnerable protocols like legacy authentication that bypass MFA?
- **Data sources:** Log data and other sources to support investigations. Your IAM logs — sign-ins, MFA, provisioning, privilege use — are primary data sources for any investigation.

If you can answer “Who had access, when, from where, and what did they do?” you have already done most of incident response for an identity incident.

## What an IAM Analyst Actually Does With All This

Theory is nice. Here is what a week in IAM looks like:

**Monday:** Access review — managers confirm 200 users still need Salesforce admin.
**Tuesday:** Joiner automation — 12 new hires from HR auto-provisioned in Okta with correct RBAC roles.
**Wednesday:** Troubleshoot SAML — a new app fails because the NameID format is wrong. Fix the attribute mapping. Or certificate expired — check Trust Chain.
**Thursday:** PAM check — rotate service account secrets, review who used JIT admin this week. Check Entra ID Protection for Impossible Travel and MFA Fatigue.
**Friday:** Offboarding — 3 leavers deprovisioned, sessions revoked, audit log exported for compliance. Update Risk Register.

That is Security+ in real life: CIA, AAA, Zero Trust, JML, SSO, RBAC, PAM, PKI, and accounting — every day.

If you want to break into IAM, do not just memorize the acronyms. Learn to explain *why* each control exists and *what happens if you skip it*. That is what interviewers and auditors want to hear.

Everything above explains the concepts. Everything below helps you pass the exam.

## Security+ V7 Exam Cheat Sheet: IAM by Exam Domain

Use this to review before the exam. No domain numbers, just where it lives in V7:

**General security concepts — 12%**
- **CIA =** Confidentiality, Integrity, Availability. **AIC** = same, to avoid confusion with agency.
- **AAA =** Identification, Authentication, Authorization, Accounting. Authentication = Who are you? Authorization = What can you do? Accounting = What did you do?
- **Zero Trust =** Verify Explicitly, Least Privilege, Assume Breach, Conditional Access, Risk-Based Access. PEP enforces, PDP decides, Administrator delivers.
- **PKI =** CA, CSR, Trust Chain, Revocation. SAML / HTTPS / Federation all use certs.
- **Certificates =** SSL/TLS, X.509, Root CA → Intermediate CA → Leaf, CRL, OCSP, CSR.
- **Hashing =** SHA-256, salt defeats rainbow tables, MD5 is broken. **Digital Signature =** Hash + Private Key, verify with Public Key. Integrity + Non-repudiation.

**Threats, vulnerabilities, and mitigations — 22%**
- **Phishing =** Email, **Smishing =** SMS, **Vishing =** Voice, **Typosquatting =** Fake domain, **Pretexting =** Made-up story. **MFA Fatigue =** Spam pushes until user approves.
- **Segmentation =** Physical / Logical / Virtual, ACL, Allow list (only approved runs) vs Deny list (only bad blocked).
- **Access Controls =** DAC = Owner decides. MAC = System / labels decide. RBAC = Role decides. ABAC = Attributes decide. RuBAC = Rules decide. Least Privilege + SoD + Implicit Deny.

**Security architecture — 18%**
- **Data =** PII, PHI, Proprietary. **Classifications =** Public, Private / Restricted, Sensitive, Confidential, Critical. Classification drives access.

**Security operations — 28%**
- **IAM =** Provisioning, Deprovisioning, SSO, MFA, Federation, Permissions, Roles, Lifecycle, JML.
- **MFA =** 2+ factors from *different* categories. Passwordless = FIDO, FIDO2, WebAuthn, Passkeys — phishing-resistant.
- **Password Security =** Managers, Policies, Passwordless, Credential Management, Entropy, History.
- **PAM + JIT =** No standing admin, time-boxed elevated access.
- **Accounting =** Logs, SIEM, non-repudiation.
- **IoC =** Impossible Travel, Failed Logins, Account Lockouts, Suspicious Authentication, Resource spike, Out-of-cycle logging, Missing logs, Exfiltration. Check Entra ID Protection daily.

**Security program management and oversight — 20%**
- **Risk =** Assessment, Register, Tolerance, Appetite, BIA, Strategies (Accept, Mitigate, Transfer, Avoid). Ad hoc (one purpose), Recurring (schedule), One-time (project).
- **Compliance =** GDPR, SOX, HIPAA, GLBA, Due Care (internal) / Due Diligence (third party), Attestation, Governance, Auditing, Monitoring.

### Next Series — A+ Core 1 & 2 Through the Eyes of an IAM Analyst

Same format, same idea — but for **CompTIA A+ Core 1 & Core 2**.

Have you ever wondered what A+ concepts an IAM Analyst actually uses every day? From hardware, OS, and troubleshooting to users, permissions, and security basics — this series will explain every A+ concept that matters for IAM, with real examples from help desk to identity support.

Coming next: A+ Core 1 & 2 Through the Eyes of an IAM Analyst — The Complete Map.

### Next Series — Network+ Through the Eyes of an IAM Analyst

Same format, same idea — but for **CompTIA Network+**.

Have you ever wondered what Network+ concepts an IAM Analyst actually uses every day? From TCP/IP, DNS, and VLANs to RADIUS, TACACS+, 802.1X (Port-Based Network Access Control), VPNs, and Zero Trust networking — this series will explain every Network+ concept that connects to identity, access, and segmentation.

Coming next: Network+ Through the Eyes of an IAM Analyst — The Complete Map.

## About This Series

This guide is part of a broader initiative to map popular IT and cybersecurity certifications to real-world Identity and Access Management work.

Current guides:

- Security+ V7 Through the Eyes of an IAM Analyst

Coming soon:

- A+ Core 1 & Core 2 Through the Eyes of an IAM Analyst
- Network+ Through the Eyes of an IAM Analyst

IAM is not just about locking doors. It is about knowing who has the keys, why they have them, and proving it later. Once you see it that way, Security+ gets a lot easier — and IAM gets a lot more interesting.

Security+ teaches you what identity is.

A+ teaches you how identity is operated.

Network+ teaches you what identity depends on.

Learn all three and IAM stops looking like a collection of technologies.

You start seeing it as a complete system of trust.

---
