---
title: "A+ Core 1 & 2 Through the Eyes of an IAM Analyst"
excerpt: "Most people see A+ as a hardware and help desk certification. What many don't realize is that it introduces the operational, authentication, Active Directory, automation, and identity foundations that many IAM professionals use every day. This guide brings those concepts together into a single IAM-focused roadmap and explains how they appear in environments built on Active Directory, Microsoft Entra ID, Okta, and modern identity platforms."
date: "2026-11-19"
tags: ["IAM", "A+", "CompTIA", "Cybersecurity"]
cover: "/images/blog/a-plus-through-eyes-iam-analyst/portada.webp"
coverAlt: "A+ Core 1 and 2 Through the Eyes of an IAM Analyst cover - shield with fingerprint, key, laptop and identity icons on dark blue background"
---

**Estimated reading time: 45-60 minutes**

**Bookmark this guide. It is intended to be a complete A+ to IAM reference, not a quick read.**

Have you ever wondered what IAM concepts are actually in the famous **CompTIA A+** certification?

If you google it, you get help desk and hardware. If you open the exam objectives, you get a wall of terms about printers, cables, and operating systems. But nobody tells you how they connect, or how an IAM Analyst actually uses them at work.

Think of this guide as an IAM-focused companion to A+.

The official A+ objectives cover a broad range of IT support topics. This guide extracts, connects, and explains all identity-related concepts in a single place, showing how they relate to real IAM work in Active Directory, Microsoft Entra ID, Okta, SailPoint, and modern identity platforms.

This is **A+ Core 1 & 2 Through the Eyes of an IAM Analyst**: every IAM concept in A+ V15 explained in plain English, with the exam logic and the real-world logic.

**KEY TAKEAWAY**

**A+ is IAM Operations.**

**Before someone becomes an IAM Analyst, they usually learn user support, Active Directory, devices, troubleshooting, governance, and automation.**

**A+ teaches the operational foundation that modern IAM teams rely on every day.**

## Table of Contents

- Active Directory
- Authentication and Access
- Logical Security
- Windows Security Settings
- Authentication Methods
- Mobile Device Management
- Cloud Productivity Tools
- Windows Network Technologies
- DNS Configuration
- Common Ports
- Ticketing Systems
- Document Types
- Asset Management
- Change Management
- Incident Response
- Scripting Languages
- Scripting Use Cases
- HSM and TPM

## IAM Skills Mapped to A+

If you are a recruiter, a hiring manager, or a teammate trying to understand what this guide covers, start here. These are the IAM skills this post maps directly to A+:

- Active Directory Administration
- Identity Administration
- Account Provisioning
- Access Reviews
- Single Sign-On
- Multifactor Authentication
- Federation
- RBAC and ABAC
- Group Policy
- Conditional Access
- Device Identity and Compliance
- DNS for Identity
- Scripting and Automation
- Governance
- Change Management
- Incident Response

Each skill below is explained with what A+ wants you to know, why it matters for IAM work, and a real example from tools like Active Directory, Microsoft Entra ID, Okta, or SailPoint. If you can explain and work with these concepts, you already understand many of the operational foundations behind modern IAM environments.

## Who This Guide Is For

- A+ students interested in IAM
- Help Desk technicians transitioning into Identity
- Desktop Support professionals
- System Administrators exploring IAM
- Future IAM Analysts and Identity Engineers

## How to Use This Post: Where Each Topic Lives in A+ V15

A+ V15 does not teach IAM as one chapter. It spreads it across two exams, Core 1 and Core 2. This post puts it back together and tells you exactly where each concept lives, so you study with priority.

### Core 1 V15

| A+ Core 1 Domain | Weight | What you will find here |
| --- | --- | --- |
| **Mobile devices** | 13% | MDM, BYOD, COPE, device enrollment, device compliance |
| **Networking** | 23% | DNS, ports, protocols, SOHO networks, VPN, Windows network technologies |
| **Hardware** | 25% | TPM, HSM, components, cables, peripherals, motherboards and power |
| **Virtualization and cloud computing** | 11% | Identity synchronization, cloud productivity, hybrid identity |
| **Hardware and network troubleshooting** | 28% | Diagnosing identity, network, and hardware issues |

### Core 2 V15

| A+ Core 2 Domain | Weight | What you will find here |
| --- | --- | --- |
| **Operating systems** | 28% | Active Directory, Windows Security Settings, Windows tools, scripting |
| **Security** | 28% | Logical Security, Authentication Methods, MFA, Least Privilege, HSM and TPM |
| **Software troubleshooting** | 23% | SSO failures, authentication failures, access failures |
| **Operational procedures** | 21% | Ticketing, Documentation, Asset Management, Change Management, Incident Response |

Core 2 is where most IAM lives in A+. Core 1 is where you learn the network, hardware, and cloud foundation that identity depends on. You need both.

For each concept below, you will get:

- **Exam:** Which exam and domain and weight it belongs to
- **Why it matters for IAM:** What you must dominate for work and interviews
- **What A+ wants you to know** for the exam
- **What it means in real life** in an IAM team
- **A real example** from tools like Active Directory, Microsoft Entra ID, Okta, or SailPoint
- **How to remember it** for the test

If you are studying for A+ or starting in IAM, start here. Save this post. It is your index.

---

## CRITICAL FOR IAM: You Must Master These

These are the topics that show up in every IAM interview, every help desk escalation, and every day on the job. If you only remember one section, remember this one.

## Active Directory

**Exam:** Core 2 - Operating Systems, 28 percent, plus Security, 28 percent

**Why it matters for IAM:** Active Directory is still the foundation of most enterprise environments. Everything you do later in Entra ID, Okta, or SailPoint will have roots in Active Directory.

If Security+ is the foundation of IAM concepts, Active Directory is the foundation of IAM operations.

[Active Directory - Domain Controller, Organizational Units, Users and Groups, Group Policy](/images/blog/a-plus-through-eyes-iam-analyst/active-directory.webp)

### What Active Directory Is

Active Directory is a centralized database of everything that connects to the network. Computers, user accounts, file shares, printers, anything anyone needs access to goes into this database.

Because it stores usernames, passwords, and other important details, you can use it as an authentication source. If you need to log in from anywhere on the network, you access this centralized database to check if you are using the correct credentials.

As an administrator, you determine if people can access the file shares they need, or if they can print to the corporate printer. All configuration to provide access, set permissions, and assign permission to a user is contained within the Active Directory database.

If you work on help desk, you will use this database a lot to reset passwords, confirm that people can access resources, and support the Active Directory infrastructure.

### Domain Services and Windows Domains

The core of Active Directory is the name of the Windows domain. This is a name related to this grouping of users, computers, printers, and other resources on the network. If you work at Microsoft, you are probably on the Microsoft domain. If you work at a small company, you are on that company domain.

On the network somewhere is a server responsible for maintaining this database. We call these domain controllers, and this is where all information is stored. Active Directory has a distributed database, so making changes on one domain controller will copy and replicate those changes to all other domain controllers.

On servers acting as domain controllers, you run a service known as Active Directory Domain Services. You also often see DNS, local server services, IIS web server, and other services on the same box. In Server Manager, you can see the local server name, and which domain it belongs to.

### Domain Join

A computer does not simply become part of an Active Directory domain by being plugged in. A system has to be explicitly added to the domain by someone with administrator rights.

You can add a device in System Properties, or in Settings under System, then About, then Domain or Workgroup. You keep the same computer name, change from Workgroup to Domain, type the domain name, provide administrator credentials, and Windows shows a welcome message. Then you restart. When the system restarts, you can log in as a domain user.

This can also be done at the command line through automated scripting. You can use PowerShell to do this at scale.

**IAM Analyst view:** Domain Join is the first step of identity for a device. An unjoined device is unmanaged. A joined device can get Group Policy, can be inventoried, can be required to be compliant before it gets access. If a user says, I cannot log in, your first check is: Is this machine joined, and is it talking to a domain controller.

### Organizational Units (OU)

Active Directory databases can become very large. Hundreds or thousands of employees, each with multiple devices, plus printers and other devices. It makes sense to organize the database into logical areas. We call these Organizational Units, or OU.

You can create a hierarchy separated by location, by building, or by department. You might have a Marketing OU, a Shipping and Receiving OU, and an Accounting OU.

These OUs become very important when you start setting policies, because you generally assign those policies to an Organizational Unit. If you need one set of policies for Marketing and another for Accounting, you want both in separate OUs.

In Active Directory Users and Computers, you can access the entire tree and look at all users and computers. You will see OUs that already exist, and you can create new OUs, move users, and delegate administration.

### Users and Groups and Identity Administration

Inside an OU, you create users and groups. A user is one identity. A group is a collection of identities that should get the same access.

This is where A+ meets IAM directly. In help desk, you create the user. In IAM, you decide what that user should get on day one, based on role. That is Joiner provisioning. When the user moves teams, you move the user to a new OU and change groups. When the user leaves, you disable the account. That is Leaver deprovisioning.

**Exam tip:** If a question says a user cannot access a resource but others in the same OU can, check group membership first, then permissions. If no one in the OU can access it, check Group Policy and OU placement.

### Group Policy

Group Policy is how you push settings to many users and computers at once. Password policy, lock screen, mapped drives, software deployment, firewall rules, and many other settings.

You link a Group Policy Object to an OU, and it applies to users and computers in that OU. This is powerful, and dangerous if you link it to the wrong OU.

**IAM Analyst view:** Group Policy is an early form of policy-driven access control. Modern IAM does the same with Conditional Access in Entra ID and policies in Okta. The idea is the same: define once, apply to a group, audit the result.

### Kerberos Authentication

When a domain user logs in, Windows does not send the password over the network for every resource. It uses Kerberos.

The user authenticates once to the domain controller, gets a ticket, and presents that ticket to file servers, printers, and apps. That is why you can log in once and access many resources. That is also why time matters. If the clock on the client is more than a few minutes off from the domain controller, Kerberos tickets fail and logins fail.

**Exam tip:** Kerberos uses tickets. If a question mentions tickets, time sync, or domain login, it is Kerberos.

### Folder Redirection

Folder Redirection moves a user folder, like Documents or Desktop, from the local computer to a network share. The user sees the same files on any domain computer they log in to.

For IAM, this matters for two reasons. First, it makes the user experience consistent. Second, it means data is on a server where you can back it up, apply permissions, and audit access, instead of only on one laptop that can be lost.

**Real example:** A new hire in Accounting logs in to any workstation in the Accounting OU. Group Policy applies the Accounting password policy, maps the Accounting file share, and redirects Documents to the server. The user gets the right access without a manual ticket for every folder. That is Active Directory plus Group Policy plus Folder Redirection working as IAM.

## Authentication and Access

**Exam:** Core 2 - Security, 28 percent, plus Operating Systems, 28 percent

**Why it matters for IAM:** This is where A+ starts transitioning from traditional IT support into modern Identity and Access Management.

[Authentication and Access - SSO, SAML, Just-in-Time Access, Identity Provider](/images/blog/a-plus-through-eyes-iam-analyst/authentication-access.webp)

### SAML

SAML is a federation protocol for web Single Sign-On. It uses XML assertions to tell an app who the user is.

Flow in simple terms: User tries to open an app. App redirects to Identity Provider. User logs in to Identity Provider. Identity Provider sends a SAML assertion back. App trusts the Identity Provider, so it lets the user in.

**IAM Analyst view:** SAML is why you do not create a separate password for every SaaS app. You create the user once in the Identity Provider, assign the app, and the user gets in with SSO.

### Single Sign-On (SSO)

Single Sign-On means log in once, access many apps without logging in again. In Windows, you log in once and get access to printers, shares, and apps. In the cloud, you log in once to Entra ID or Okta and get access to email, CRM, HR, and more.

SSO is convenient, but it also concentrates risk. If an attacker steals one SSO session, they get many apps. That is why SSO must always be paired with MFA and Conditional Access.

**Exam tip:** If a question says log in once, access many apps, it is SSO. If it says trust between different organizations or domains so identities work across them, it is Federation.

### Just-in-Time Access

Just-in-Time Access means instead of giving a technician permanent admin rights, you give temporary admin access for a limited time.

Technician requests access, a vault or clearinghouse checks policy, creates temporary credentials, technician fixes the issue, credentials expire and are deleted. If an attacker breaches the technician normal account, they do not get admin access.

This is the A+ version of Privileged Access Management. You will see it again in Security+ and in real IAM as PAM and JIT.

### Mobile Device Management (MDM)

MDM is how you manage phones, tablets, and laptops. You enroll the device, push policies, push apps, check compliance, and wipe it if it is lost.

In A+, MDM appears as a way to manage mobile devices. In IAM, MDM is device identity. You do not just trust the user. You trust the user plus a compliant device.

### Identity Providers and Authentication Flows

An Identity Provider, or IdP, is the system that proves who you are. Active Directory, Entra ID, Okta, and Google Workspace are all Identity Providers.

An authentication flow is the steps: Identification, Authentication, Authorization, Accounting. Who are you, can you prove it, what can you do, what did you do. A+ does not use the AAA acronym as much as Security+, but the flow is the same.

**Real example:** A contractor needs access to a vendor portal for 30 days. You create the contractor in the IdP, assign the vendor portal app with SSO, require MFA, set an expiry date, and monitor sign-ins. On day 31, access is gone automatically. That is Authentication and Access done right.

### Enterprise Access Management

Enterprise Access Management means you do not manage access app by app. You manage it centrally, with roles, groups, and policies.

If you have 500 users and 50 apps, you do not create 25,000 manual mappings. You create groups by role, assign apps to groups, and let automation do the rest. That is the scaling lesson of IAM, and A+ introduces it through Active Directory groups and SSO.

## Logical Security

**Exam:** Core 2 - Security, 28 percent

**Why it matters for IAM:** These are the foundations that define who can access what resources and under what conditions.

[Logical Security - Least Privilege, Access Control Lists, Zero Trust, MFA, Authorization](/images/blog/a-plus-through-eyes-iam-analyst/logical-security.webp)

### Least Privilege

Least Privilege means give only the minimum access needed to do the job. No just in case admin rights. By default, every user has limited privileges. If they run malware, damage is limited to their rights.

In help desk, this means you do not give a new hire local admin on day one because it is easier. You give standard user, and you elevate only when needed, only for a short time.

### Access Control Lists (ACLs)

ACLs allow or disallow access based on user, group, source, destination, port, time, and more.

Example: Bob can read files on a resource. Fred can access the network. James can access the internal network range only on specific ports. Very granular.

ACLs also exist in operating systems: folder and file permissions, groups, users. Configure ACLs carefully, or you can lock yourself out.

### Zero Trust

Zero Trust means never trust, always verify. Authenticate every time you want a resource. Every device, every process, every user.

In A+, Zero Trust appears as a security principle. In IAM, it appears as Conditional Access. If the user is in the office on a compliant device, access is smooth. If the user is in a new country on an unmanaged device, require stronger authentication or block.

**IAM Analyst view:** Zero Trust is not a product. It is a mindset: Verify explicitly, Least Privilege, Assume Breach.

### Multifactor Authentication (MFA)

MFA means two or more factors from different categories:

- Something you know: password, PIN
- Something you have: phone, smart card, hardware token, authenticator app
- Something you are: fingerprint, face, iris

Password plus PIN is not MFA, both are something you know. Password plus authenticator app is MFA.

**Exam tip:** If a question says a user logged in with password plus authenticator app, that is MFA. If it says password plus security question, that is not MFA, both are knowledge factors.

### Authorization and Access Controls

Authentication proves who you are. Authorization decides what you can do after you prove it.

A+ expects you to know the basic models, even if Security+ goes deeper:

- Discretionary Access Control: Owner decides who gets access
- Mandatory Access Control: System enforces labels, user cannot change it
- Role-Based Access Control: Permissions grouped by role
- Attribute-Based Access Control: Rules based on attributes like location, time, device
- Rule-Based Access Control: Rules and conditions apply to all

In real IAM, most companies live on Role-Based plus Attribute-Based. You build roles for Joiner-Mover-Leaver, then you add conditions like location or device trust with Conditional Access.

### Security Principles

A+ also tests general security principles that IAM depends on:

- Confidentiality: Only the right people can see it
- Integrity: Data is not changed in transit
- Availability: Systems stay up and running
- Non-repudiation: A user cannot deny they did an action because you have proof
- Defense in depth: Multiple layers, not one magic control

**Real example:** A finance folder is shared only with the Finance group, with read-only for most users, edit for two managers, and auditing turned on. That is Least Privilege plus ACL plus Authorization plus Accounting, all in one folder.

## Windows Security Settings

**Exam:** Core 2 - Operating Systems, 28 percent, plus Security, 28 percent

**Why it matters for IAM:** This is where the theory of identities becomes real permissions.

[Windows Security Settings - Users and Groups, Password Policies, NTFS and Share Permissions](/images/blog/a-plus-through-eyes-iam-analyst/windows-security.webp)

### Users and Groups

In Windows, you have local users and groups, and domain users and groups. Local is only on that one computer. Domain is centrally managed in Active Directory.

Best practice: Do not assign permissions to individual users. Assign permissions to groups, then add users to groups. When a user moves teams, you change group membership, not every file permission.

### Password Policies

Password policies define length, complexity, history, age, and lockout.

Modern guidance is: Longer is better, unique per account, use a password manager, do not force rotation every 30 days unless there is a reason, and always pair passwords with MFA.

In Group Policy, you can set: Minimum length at least 8 characters, complexity required, password history to prevent reuse, lockout after failed attempts.

**Exam tip:** If a question says a user cannot reuse an old password, that is password history. If it says a user must change password every 90 days, that is password age or expiration.

### Passwordless Authentication

Passwordless means no password to steal, phish, or reuse. You authenticate with something you have plus something you are.

Examples: Windows Hello with face or fingerprint, FIDO security key, passkey in Entra ID. The private key never leaves the device. The server only stores the public key. Even if the server is breached, the attacker cannot log in as you.

**IAM Analyst view:** Passwordless is the future of IAM, and A+ introduces it through Windows Hello and modern authentication methods. When you move to Entra ID, you will see the same idea as FIDO2 and WebAuthn.

### NTFS Permissions

NTFS permissions control access to files and folders on an NTFS volume. Read, Write, Modify, Full Control, and more granular options like List Folder Contents, Read and Execute.

NTFS permissions apply whether the user is local or remote. They are cumulative: If a user is in two groups, they get the sum of permissions, except Deny overrides Allow.

**Exam tip:** NTFS plus Share permissions combine. The effective permission is the most restrictive of the two. If NTFS says Full Control but Share says Read, the user gets Read when accessing over the network.

### Share Permissions

Share permissions control access when a folder is accessed over the network. They are simpler than NTFS: Read, Change, Full Control.

Best practice: Set Share to Full Control for the group, and control the real access with NTFS. That way you do not have two places to troubleshoot. But you must know for the exam that the effective permission is the most restrictive.

**Real example:** A folder is shared as Finance, with Share set to Full Control for Finance group, NTFS set to Read for most Finance users, Modify for Finance managers. A manager accessing over the network gets Modify. A standard Finance user gets Read. A user not in Finance gets nothing.

### Authentication Methods and Local Security Configuration

Local Security Policy lets you configure: Audit policy, User rights assignment, Security options, Account policies.

Example: Audit logon events, so you can see who logged in and when. Deny log on locally for service accounts. Require smart card for admin accounts.

**IAM Analyst view:** Local Security Configuration is the last line of defense on a single workstation. Central policy is better, but you must know how to check and fix a single machine when it drifts.

---

## VERY IMPORTANT FOR IAM: You Will See These Every Week

## Authentication Methods

**Exam:** Core 2 - Security, 28 percent, plus Core 1 - Networking, 23 percent

**Why it matters for IAM:** These are the protocols that let you authenticate users and devices in enterprise environments.

[Authentication Methods - RADIUS, TACACS+, Kerberos, Centralized Authentication](/images/blog/a-plus-through-eyes-iam-analyst/auth-methods.webp)

### RADIUS

RADIUS is centralized AAA for network access. Remote Authentication Dial-In User Service, even though it is no longer just dial-in.

Use it for: VPN, Wi-Fi, network devices. User tries to connect to Wi-Fi, access point forwards request to RADIUS server, RADIUS checks Active Directory or another database, sends back approved or denied.

RADIUS combines authentication and authorization, and uses UDP.

### TACACS+

TACACS+ is AAA for device administration. Terminal Access Controller Access-Control System Plus.

Use it for: Cisco routers, switches, firewalls admin access. Admin tries to log in to a switch, switch forwards to TACACS+ server, server checks who the admin is, what commands they can run, and logs everything.

TACACS+ uses TCP, and separates all three AAA functions. That separation lets you say: This admin can view config, but cannot change it. That admin can change it.

**Exam tip:** RADIUS is for network access, like Wi-Fi and VPN. TACACS+ is for device admin, like routers and switches. If a question says separate AAA, it is TACACS+. If it says combined AAA and UDP, it is RADIUS.

### Kerberos

Kerberos is the default authentication in Windows domains. It uses tickets, as covered in Active Directory.

It is also the reason time sync matters. If clocks drift, tickets fail. If tickets fail, users cannot access resources, even with the correct password.

### Centralized Authentication and Enterprise Authentication Services

Centralized authentication means you do not manage passwords on 500 devices. You manage them once on a central server, like Active Directory, RADIUS, or an IdP.

Enterprise Authentication Services means that central system is highly available, monitored, audited, and integrated with HR, help desk, and cloud.

**Real example:** A user connects to corporate Wi-Fi. The access point asks for credentials. The request goes to RADIUS, which checks Active Directory. Active Directory says the user is valid and in the Employees group. RADIUS says approved. The user gets Wi-Fi, but only the Employee VLAN, not the Server VLAN. That is RADIUS plus Active Directory plus segmentation, all in one login.

## Mobile Device Management (MDM)

**Exam:** Core 1 - Mobile devices, 13 percent, plus Core 2 - Security, 28 percent

**Why it matters for IAM:** Modern identity is not just the user. It also includes the device.

[Mobile Device Management - BYOD, COPE, Device Enrollment, Compliance](/images/blog/a-plus-through-eyes-iam-analyst/mdm.webp)

### BYOD

BYOD means Bring Your Own Device. Employee uses personal phone for work. You need to protect corporate data without owning the whole phone.

Solution: MDM with work profile, app management, and selective wipe. You can wipe corporate email and apps without wiping personal photos.

### COPE

COPE means Corporate Owned, Personally Enabled. Company owns the device, employee can use it for personal use within limits.

Solution: Full MDM control, but with clear privacy rules. Company can wipe the whole device if it is lost.

**Exam tip:** BYOD is employee owned. COPE is company owned, personally enabled. If a question says company owns the device but user can use it personally, it is COPE.

### Device Enrollment

Device Enrollment is the process of adding a device to MDM. User scans a QR code, logs in with corporate credentials, device gets policies, certificates, Wi-Fi, and apps automatically.

In IAM, enrollment is Joiner for devices. Just like a user gets provisioned, a device gets provisioned.

### Device Ownership and Application Management

Device Ownership defines who owns the device, who can wipe it, and what data the company can see.

Application Management defines which apps are allowed, which are required, and which are blocked. You can push a required authenticator app, and block a risky file-sharing app.

### Device Compliance and Mobile Governance

Device Compliance checks: Is the OS updated, is encryption on, is screen lock on, is the device jailbroken or rooted, is it in the right country.

If the device is not compliant, Conditional Access blocks it or limits it to web-only, read-only access. That is device identity plus user identity working together.

Mobile Governance is the policy layer: Who approves BYOD, how long a device can be offline, when to wipe, how to audit.

**Real example:** An employee tries to open email from a personal phone that is not enrolled and not encrypted. Entra ID Conditional Access says: Device is not compliant, require enrollment and MFA, and only allow web access, no download. The user enrolls, enables encryption, passes compliance, and gets full access. That is MDM plus IAM.

## Cloud Productivity Tools

**Exam:** Core 1 - Virtualization and cloud computing, 11 percent, plus Core 2 - Operating Systems, 28 percent

**Why it matters for IAM:** This introduces concepts you will later see in Microsoft Entra ID and hybrid synchronization.

### Identity Synchronization

Identity Synchronization means users created in on-premises Active Directory are synced to the cloud. The same user, same groups, same password hash or federation, in both places.

Example: You create Maria in Active Directory. Entra Connect syncs Maria to Entra ID. Maria can now log in to Microsoft 365 with the same credentials. When you disable Maria in Active Directory, she is disabled in the cloud too, after sync.

**IAM Analyst view:** Synchronization is convenient, but it is not the same as federation. Synchronization copies identity data. Federation trusts another IdP without copying passwords. You need to know the difference for troubleshooting.

### Cloud Collaboration

Cloud Collaboration tools are email, chat, file sharing, video, and project tools in the cloud. Microsoft 365, Google Workspace, Slack, and similar.

For IAM, each collaboration tool is a Service Provider that trusts your IdP. You assign the tool to a group, the user gets SSO, and when the user leaves, you remove the group and access is gone.

### Hybrid Identity Concepts

Hybrid Identity means you have both on-premises and cloud identity, and they work together.

Most enterprises are hybrid for years. They keep Active Directory for legacy apps and file shares, and Entra ID for cloud apps and MFA. Users have one identity that works in both, through synchronization and federation.

**Exam tip:** If a question says on-premises plus cloud, with sync, it is hybrid identity. If it says only cloud, with no on-premises server, it is cloud-only identity.

### Cloud-Based Productivity Platforms

Cloud-Based Productivity Platforms are the SaaS apps users use every day. Your job is not to manage the app itself, but to manage who gets it, how they log in, and what they can do in it.

That is why A+ covers cloud models: IaaS, SaaS, PaaS. You need to know who is responsible for what.

- IaaS: Provider manages hardware and virtualization, you manage OS and apps
- PaaS: Provider manages OS and runtime, you manage apps and data
- SaaS: Provider manages almost everything, you manage users, access, and data

**Real example:** Your company moves email from on-premises Exchange to Microsoft 365. Users keep the same email address, same groups, same password. Behind the scenes, you set up synchronization, federation, and Conditional Access. Users just see SSO. That is Cloud Productivity Tools plus Identity Synchronization plus Hybrid Identity.

## Windows Network Technologies

**Exam:** Core 1 - Networking, 23 percent, plus Hardware and network troubleshooting, 28 percent

**Why it matters for IAM:** This helps you understand how identities fit inside enterprise infrastructure.

### Workgroups

A Workgroup is a peer-to-peer grouping of computers. Each computer manages its own users and passwords. There is no central database. There is no central policy.

Workgroups are fine for a home network or a very small office with a few computers. They do not scale. If you have 50 computers, you would have to create the same user 50 times.

### Domains

A Domain is a centralized grouping with Active Directory. One database, one set of policies, one place to create, move, and disable users.

**Exam tip:** If a question says centralized management, Group Policy, and domain controller, it is a Domain. If it says each computer manages its own users, it is a Workgroup.

### Shared Resources

Shared Resources are files, folders, printers, and apps that many users need. In a Workgroup, you share from one computer. In a Domain, you share from a server, with permissions from Active Directory.

For IAM, shared resources are where permissions become real. If you give the wrong group access to a shared folder, you have a data leak, even if your SSO is perfect.

### Enterprise Networking and Identity-Centric Networking

Enterprise Networking means the network is designed for the whole organization, not just one office. VLANs, VPNs, segmentation, DNS, and DHCP all work together.

Identity-Centric Networking means the network does not just ask, What IP are you. It asks, Who are you, and what device are you on. Based on identity, it puts you on the right VLAN, gives you the right firewall rules, and logs your activity.

**Real example:** A user plugs a laptop into a network port in the office. The switch uses port-based authentication to ask for credentials. The user authenticates via RADIUS to Active Directory. The switch learns the user is in Engineering, so it puts the laptop on the Engineering VLAN, with access to Engineering servers, but not Finance servers. That is Windows Network Technologies plus Authentication Methods plus Identity-Centric Networking.

## DNS Configuration

**Exam:** Core 1 - Networking, 23 percent

**Why it matters for IAM:** DNS is a fundamental piece behind SSO, federation, and modern identity services.

[DNS Configuration - A, CNAME, MX, TXT, SPF, DKIM, DMARC, Name Resolution](/images/blog/a-plus-through-eyes-iam-analyst/dns.webp)

### Name Resolution

Name Resolution is translating a human name like mail.company.com to an IP address. Without DNS, you would have to memorize IPs for every service.

If DNS fails, SSO fails, email fails, federation fails, even if Active Directory is perfect. That is why DNS troubleshooting is an IAM skill.

### A Records

A Records map a hostname to an IPv4 address. Example: www.company.com points to an IP.

If you change the server for an app, you change the A Record. Users keep using the same name, but they go to the new server.

### CNAME Records

CNAME Records map one hostname to another hostname. Example: login.company.com is a CNAME to login.provider.com. You do not have to update IPs, you just point to the provider name.

In IAM, CNAME is often used for SSO and federation endpoints. The app says, Go to login.company.com, and that name points to your IdP.

### MX Records

MX Records define where email for a domain should go. Example: Mail for company.com goes to the Microsoft 365 mail servers.

If MX is wrong, email bounces, password resets fail, MFA codes fail. That is an IAM problem that looks like an email problem.

### TXT Records

TXT Records store text. They are used for verification and for email authentication.

Example: To prove you own a domain, Microsoft asks you to add a TXT record with a specific value. You add it, Microsoft checks DNS, and it trusts you own the domain.

### SPF, DKIM, and DMARC

These three work together to stop email spoofing, which is a major phishing vector.

- **SPF:** Sender Policy Framework. TXT record that lists which servers are allowed to send email for your domain. If a server is not on the list, the email is suspicious.
- **DKIM:** DomainKeys Identified Mail. The sending server signs the email with a private key. The receiving server checks the public key in DNS to verify the signature. If it matches, the email was not changed.
- **DMARC:** Domain-based Message Authentication, Reporting, and Conformance. Policy that says what to do if SPF or DKIM fails: None, Quarantine, or Reject. It also tells the receiver to send reports back.

**Exam tip:** SPF is who can send. DKIM is did it change. DMARC is what to do if it fails. If a question mentions email authentication and reporting, it is DMARC.

**Real example:** An attacker tries to send a fake password reset email as helpdesk at company.com. The receiving server checks SPF: Attacker server is not on the list, fail. Checks DKIM: Signature does not match, fail. Checks DMARC: Policy is Reject, so the email is blocked. The user never sees the phishing email. That is DNS plus SPF plus DKIM plus DMARC protecting IAM.

## Common Ports

**Exam:** Core 1 - Networking, 23 percent, plus Hardware and network troubleshooting, 28 percent

**Why it matters for IAM:** These ports appear constantly in authentication, troubleshooting, and identity administration.

[Common Ports - LDAP, LDAPS, Kerberos, HTTPS, DNS, RDP, SMB](/images/blog/a-plus-through-eyes-iam-analyst/common-ports.webp)

### The IAM Port Cheat Sheet

| Port | Service | IAM use | Remember it as |
| --- | --- | --- | --- |
| **53** | DNS | Name resolution for SSO, federation, email | If DNS fails, IAM fails |
| **88** | Kerberos | Domain authentication, tickets | Domain login |
| **389** | LDAP | Directory lookup, find users and groups | Phonebook, no encryption |
| **636** | LDAPS | LDAP over TLS, encrypted directory lookup | Phonebook, encrypted |
| **443** | HTTPS | Secure web, SSO, federation, cloud apps | Secure web |
| **445** | SMB | File shares, Group Policy, folder access | File sharing |
| **3389** | RDP | Remote Desktop, remote admin | Remote admin |

**Exam tip:** If a question says directory lookup without encryption, it is LDAP on 389. If it says directory lookup with encryption, it is LDAPS on 636. If it says domain authentication with tickets, it is Kerberos on 88.

### LDAP and LDAPS

LDAP is Lightweight Directory Access Protocol. It is how you query a directory like Active Directory. Find a user, find a group, check attributes.

LDAPS is LDAP over TLS. Same query, but encrypted. You should always use LDAPS for production, because LDAP sends queries in clear text.

**IAM Analyst view:** When you troubleshoot a new app that cannot find users, check: Can the app reach the domain controller on 389 or 636, is the firewall open, is the service account correct, and is the search base correct.

### Kerberos, HTTPS, DNS, RDP, and SMB

- **Kerberos on 88:** Domain login. If this port is blocked, domain login fails, even if the password is correct.
- **HTTPS on 443:** SSO, federation, cloud apps. If this port is blocked, users cannot reach Entra ID, Okta, or any SaaS app.
- **DNS on 53:** Name resolution. If this port is blocked, users cannot resolve login.company.com, so SSO fails.
- **RDP on 3389:** Remote Desktop. Useful for admin, dangerous if exposed to the internet. Always require MFA and VPN for RDP.
- **SMB on 445:** File shares. If this port is blocked, users cannot access shared folders, and Group Policy may fail.

**Real example:** A user says, I cannot log in to the VPN, but I can browse the web. You check: HTTPS works, so internet works. DNS works, so name resolution works. Kerberos fails. You find the firewall is blocking port 88 to the domain controller. You open it, and login works. That is Common Ports plus troubleshooting plus IAM.

---

## OPERATIONS AND GOVERNANCE: You Will Live Here Every Day

A+ is not just technical. It is operational. Most IAM work enters through tickets, is documented in procedures, is tracked as assets, is approved through change, and is tested in incident response.

## Ticketing Systems

**Exam:** Core 2 - Operational procedures, 21 percent, plus Software troubleshooting, 23 percent

**Why it matters for IAM:** A large part of daily IAM work comes in through tickets.

[Operations and Governance - Ticketing, Documentation, Asset Management, Change Management](/images/blog/a-plus-through-eyes-iam-analyst/operations-governance.webp)

### Incident Tracking

Incident Tracking means every problem gets a ticket with an ID, a priority, a description, and a status. You can track it from open to closed, and you can audit it later.

For IAM, an incident could be: User cannot log in, MFA is not working, account is locked, or suspicious login detected.

### Service Requests

Service Requests are not incidents, they are asks. New user, new access, new app, password reset, group change.

In IAM, service requests are the bulk of the work. A good IAM team turns service requests into automation. Instead of a manual ticket for every new hire, HR triggers a workflow that provisions automatically.

### Access Requests and Escalation Processes

Access Requests are the most sensitive tickets. Who is asking, for what, why, who approved it, and when does it expire.

Escalation Processes define when to move a ticket up. If a help desk analyst cannot reset a privileged account, they escalate to IAM. If IAM sees a possible breach, they escalate to Security.

**Real example:** A manager submits a ticket: Please give Ana access to Finance app. The ticket goes to IAM. IAM checks: Is Ana in Finance, does she have manager approval, is there a SoD conflict. If yes, IAM provisions, documents the approval, and sets a review date. If no, IAM denies and explains why. That ticket is now audit evidence.

### IT Support Workflows

IT Support Workflows define the steps: Triage, diagnose, fix, verify, document, close.

For IAM, the workflow for a locked account is: Verify identity, check lockout reason, check for brute force, unlock, force password reset if needed, check logs, document.

**Exam tip:** If a question says a ticket must be documented, tracked, and closed with user approval, it is Ticketing Systems and Operational Procedures.

## Document Types

**Exam:** Core 2 - Operational procedures, 21 percent

**Why it matters for IAM:** Every Joiner-Mover-Leaver process depends on proper documentation.

### Onboarding

Onboarding documents define what a new hire gets on day one, based on role. Laptop, email, groups, apps, MFA enrollment, training.

In IAM, onboarding is Provisioning. Without a documented onboarding checklist, you will forget something, and the new hire will be blocked on day one.

### Offboarding

Offboarding documents define what happens when someone leaves. Disable accounts, revoke sessions, recover devices, transfer ownership, remove from groups, archive data.

In IAM, offboarding is Deprovisioning. This is a security control, not just HR paperwork. An account that is never disabled is an audit finding and a breach risk.

### Standard Operating Procedures (SOP)

Standard Operating Procedures are step-by-step instructions for a task. How to reset a password, how to provision a user, how to handle a locked account.

SOPs make the work consistent, even if the person changes. They also make it auditable. An auditor can check: Did you follow the SOP.

### Service Level Agreements (SLA)

Service Level Agreements define how fast you must respond and resolve. Example: Password reset in 30 minutes, new user provisioning in 4 hours, privileged access request in 1 business day.

In IAM, SLAs matter because access is productivity. If a new hire waits 3 days for access, the business loses 3 days.

### Incident Reports and Documentation Standards

Incident Reports document what happened, when, who was affected, what was done, and what will change to prevent it.

Documentation Standards define how you write: Clear, dated, with who did what, with evidence. No screenshots of passwords, no personal data in public tickets.

**Real example:** A user reports a suspicious MFA push they did not request. You document: Time, user, IP, device, action taken, blocked or not, escalated to Security. That document is now part of incident response and audit.

## Asset Management

**Exam:** Core 2 - Operational procedures, 21 percent, plus Core 1 - Hardware, 25 percent

**Why it matters for IAM:** You need to know who owns what to manage access correctly.

### Device Ownership and User Ownership

Device Ownership answers: Who owns this laptop, is it BYOD or COPE, who can wipe it.

User Ownership answers: Who owns this account, who owns this service account, who owns this shared mailbox.

If you do not know the owner, you cannot decide if access is still needed. Orphaned accounts and orphaned devices are top audit findings.

### Configuration Management Databases (CMDB)

A CMDB is a database of all assets and their relationships. This laptop belongs to Ana, runs Windows 11, is in the Finance OU, has these apps, was last patched on this date.

In IAM, CMDB is gold. When Ana leaves, you can query CMDB and find every asset she owned, every app she had, every group she was in.

### Lifecycle Management and Asset Tracking

Lifecycle Management means from acquisition to disposal. Buy, deploy, use, maintain, retire, wipe, dispose.

Asset Tracking means you know where each asset is, who has it, and its status at all times. You use barcodes, asset tags, and MDM to track.

**Real example:** A laptop is reported lost. You check Asset Management: It belongs to Carlos in Sales, it is COPE, it is encrypted, it is enrolled in MDM. You wipe it remotely, disable Carlos sessions, and document the wipe. That is Asset Management plus MDM plus Incident Response plus IAM.

## Change Management

**Exam:** Core 2 - Operational procedures, 21 percent

**Why it matters for IAM:** No important access change should be made outside the change control process.

### Change Approval

Change Approval means someone with authority approves the change before you make it. Not after.

Example: You want to change Group Policy for the whole company. You need approval from IAM lead, Security, and IT manager. You do not just change it on Friday afternoon.

### Risk Evaluation

Risk Evaluation means: What could go wrong, how likely is it, how bad is it, and how do we roll back.

If you are changing a core router, risk is high. If you are changing software used by three people, risk is low. You document risk, and you plan for it.

### Governance Processes and Change Control Boards

Governance Processes define who can approve what, how you document, and how you audit.

A Change Control Board looks over all information and determines if the change can proceed. In retail, you may not be able to make changes during holiday season. After the first of the year, changes are easier.

After making the change, the end user approves that the change was successful. You get feedback that they tested it and everything works as expected.

### Enterprise Change Procedures and Rollback

Enterprise Change Procedures define: Request, scope, devices affected, impact, when, who, and rollback plan.

A Rollback Plan is a set of processes to bring everything back to the original configuration if it goes wrong. If it is a virtual machine, roll back to a snapshot. If it is firmware, you may need to swap equipment. Always have a backup.

A Backup Plan is Plan B, C, and so on. If the internet is down during a firewall upgrade, what do you do. If the download fails, what do you do. You think about it before you start, not during.

**Real example:** You need to deploy a new Conditional Access policy that requires MFA for all Finance apps. You submit a change request: Scope is Finance group, impact is all Finance users will be prompted for MFA, risk is some users may be locked out if they did not enroll, rollback is disable the policy. The Change Control Board approves it for Monday 9 AM, after a pilot with 10 users. You deploy, monitor, and get user approval. That is Change Management plus IAM.

## Incident Response

**Exam:** Core 2 - Operational procedures, 21 percent, plus Software troubleshooting, 23 percent, plus Security, 28 percent

**Why it matters for IAM:** When an identity is compromised, IAM is part of the incident response.

### Security Incident Handling

Security Incident Handling means: Detect, contain, eradicate, recover, lessons learned.

For IAM, containment often means: Disable the account, revoke sessions, force password reset, block the IP, and check what the account accessed.

### Chain of Custody

Chain of Custody means documenting who handled evidence, when, and what they did. If you collect logs for a breach, you must prove they were not changed.

In IAM, logs are evidence. Sign-in logs, MFA logs, provisioning logs, privilege use logs. You preserve them, you do not delete them.

### Documentation, Escalation Procedures, and Evidence Preservation

Documentation means you write what happened, when, who, and what you did, in real time, not from memory a week later.

Escalation Procedures define when to escalate. If help desk sees a possible breach, they escalate to IAM. If IAM sees a confirmed breach, they escalate to Security and Legal.

Evidence Preservation means you do not wipe a compromised laptop before Security has a copy. You isolate it, you preserve logs, you preserve the device.

**Real example:** A user reports an impossible travel alert: Login from Omaha, then a few minutes later login from Australia for the same user. You disable the account, revoke sessions, check logs for what was accessed, preserve logs, escalate to Security, and document everything. That is Incident Response plus IAM.

---

## AUTOMATION: The Skill That Scales IAM

## Scripting Languages

**Exam:** Core 2 - Operating Systems, 28 percent, plus Operational procedures, 21 percent

**Why it matters for IAM:** Automation is a key skill for any IAM Administrator or Analyst.

[Scripting and Automation - PowerShell, Python, User Provisioning, Process Automation](/images/blog/a-plus-through-eyes-iam-analyst/scripting-automation.webp)

### PowerShell

PowerShell is the Windows automation language. It is built into Windows, and it can manage Active Directory, Entra ID, Exchange, and many other systems.

Example: Create 12 new users from a CSV file from HR, with one PowerShell script, instead of 12 manual tickets.

**Exam tip:** If a question says Windows automation, scripting, or Active Directory automation, it is PowerShell.

### Python

Python is a general-purpose language used for automation, reporting, and integration. It can call APIs for Okta, Entra ID, SailPoint, and many other IAM tools.

Example: A Python script checks every day for accounts that have not logged in for 90 days, and sends a report to IAM for review.

### Shell Scripting

Shell Scripting is automation in Linux and macOS terminals. Bash, Zsh, and similar.

Example: A shell script checks disk space, checks service status, and restarts a service if it fails.

### JavaScript Fundamentals

JavaScript is primarily for web, but it also appears in automation, in browser extensions, and in some IAM tools.

A+ expects you to know the basics: Variables, loops, conditions, functions. You do not need to be a developer, but you need to read a script and understand what it does.

### Automation Concepts

Automation Concepts include: Variables, loops, conditions, error handling, logging, and scheduling.

A script that provisions a user should log what it did, handle errors, and be scheduled to run automatically when HR adds a new hire.

**IAM Analyst view:** If you do everything manually, you will always be behind. If you automate Joiner-Mover-Leaver, you will be ahead, and you will have audit evidence for every action.

## Scripting Use Cases

**Exam:** Core 2 - Operating Systems, 28 percent, plus Operational procedures, 21 percent

**Why it matters for IAM:** Modern IAM environments depend on automation for provisioning, reporting, and governance.

### Process Automation

Process Automation means turning a manual process into a script or workflow.

Example: New hire process: HR adds user to HR system, workflow triggers, script creates Active Directory user, creates Entra ID user, assigns groups, assigns apps, sends welcome email, creates ticket. No manual steps.

### User Administration Automation

User Administration Automation is the core of IAM automation. Create, move, disable, delete, reset password, unlock, assign groups, all via script or workflow.

**Real example:** A manager moves from Sales to Marketing. HR updates the HR system. A script moves the user to the Marketing OU, removes Sales groups, adds Marketing groups, removes Sales file access, adds Marketing file access, and documents everything. That is User Administration Automation plus Joiner-Mover-Leaver.

### System Management and Automated Backups

System Management automation includes: Patching, inventory, health checks, and compliance checks.

Automated Backups means backups happen on a schedule, are tested, and are documented. You do not rely on someone remembering to run a backup.

### Repetitive Task Elimination

Repetitive Task Elimination is the goal. If you do the same task more than a few times, automate it.

In IAM, repetitive tasks are: Password resets, unlocks, group changes, access reviews, reports. Automate them, and you free time for real security work.

**Exam tip:** If a question says a task is repetitive, manual, and error-prone, the answer is automation or scripting.

---

## SECURITY FOUNDATIONS FOR IAM: Hardware Trust

## HSM and TPM

**Exam:** Core 2 - Security, 28 percent, plus Core 1 - Hardware, 25 percent

**Why it matters for IAM:** These are the foundation of many modern authentication and credential protection technologies.

[HSM and TPM - Hardware Security Module, Trusted Platform Module, Secure Key Storage](/images/blog/a-plus-through-eyes-iam-analyst/hsm-tpm.webp)

### Trusted Platform Module (TPM)

Trusted Platform Module is a chip on the motherboard that provides hardware-based trust.

It can: Store keys securely, measure boot process to detect tampering, support BitLocker encryption, support Windows Hello, and support attestation that the device is healthy.

If a laptop has TPM, you can enable BitLocker with TPM plus PIN, and the encryption key is protected by hardware, not just software.

**Exam tip:** If a question says chip on motherboard, hardware-based trust, or BitLocker, it is TPM.

### Hardware Security Modules (HSM)

Hardware Security Modules are dedicated hardware devices that manage and protect cryptographic keys.

They are used for: Certificate Authorities, code signing, key escrow, and high-security environments. A CA private key stored in an HSM is much harder to steal than a key stored in a file.

In IAM, HSM is where the Root CA private key lives. If that key is stolen, every certificate below it is untrusted. That is why you protect it with HSM.

### Hardware-Based Trust and Secure Key Storage

Hardware-Based Trust means you do not just trust software. You trust hardware that is hard to tamper with.

Secure Key Storage means keys are stored in TPM or HSM, not in a text file, not in a spreadsheet, not in email.

**IAM Analyst view:** When you move to passwordless, FIDO2, and WebAuthn, the private key lives in TPM, in a security key, or in a phone secure enclave. That is HSM and TPM in action. The user unlocks with fingerprint, the hardware signs the challenge, and the server verifies it. No password is sent.

### Cryptographic Protection

Cryptographic Protection means encryption, hashing, and signing, backed by hardware.

Example: A laptop is stolen. BitLocker with TPM protects the drive. The thief cannot read the drive without the TPM plus PIN. The user data is safe, even though the hardware is gone.

**Real example:** Your company deploys Windows Hello for Business with TPM. Users log in with face or PIN, no password. The private key is in TPM. Even if an attacker steals the laptop, they cannot extract the key. That is HSM and TPM plus Passwordless plus IAM.

---

## What an IAM Analyst Actually Does With All This

Theory is nice. Here is what a week in IAM looks like when you start from A+:

**Monday:** Help desk tickets. Password resets, unlocks, access requests. You check Active Directory, check group membership, check lockout reason, and document.

**Tuesday:** Joiner automation. 8 new hires from HR auto-provisioned with PowerShell, with correct OU, groups, and MFA enrollment. You verify each one.

**Wednesday:** Troubleshoot SSO. A new app fails because DNS CNAME is wrong. You check DNS, fix the CNAME, test SSO, and document.

**Thursday:** Device compliance. You check MDM for non-compliant devices, block them with Conditional Access, and help users enroll and encrypt.

**Friday:** Offboarding. 2 leavers deprovisioned, sessions revoked, devices wiped, audit log exported. You update the Risk Register and close tickets.

That is A+ in real life: Active Directory, DNS, ports, scripting, ticketing, asset management, change management, and incident response, every day, all feeding IAM.

If you want to break into IAM, do not just memorize hardware. Learn to explain why each control exists and what happens if you skip it. That is what interviewers and auditors want to hear.

Everything above explains the concepts. Everything below helps you pass the exam.

## A+ V15 Exam Cheat Sheet: IAM by Exam Domain

Use this to review before the exam. No domain numbers, just where it lives in V15:

**Core 1 - Mobile devices, 13 percent**
- **MDM =** BYOD is employee owned, COPE is company owned, personally enabled. Enrollment, compliance, app management.

**Core 1 - Networking, 23 percent**
- **DNS =** A is IPv4, CNAME is alias, MX is mail, TXT is verification. SPF is who can send, DKIM is did it change, DMARC is what to do if it fails.
- **Ports =** DNS 53, Kerberos 88, LDAP 389, LDAPS 636, HTTPS 443, SMB 445, RDP 3389.
- **Network =** Workgroup is peer-to-peer, Domain is centralized. Identity-Centric Networking uses who you are, not just your IP.

**Core 1 - Hardware, 25 percent**
- **TPM =** Chip on motherboard, hardware trust, BitLocker. **HSM =** Dedicated hardware for keys, CA private key lives here.

**Core 1 - Virtualization and cloud computing, 11 percent**
- **Cloud =** IaaS, PaaS, SaaS. Identity Synchronization copies users to cloud. Hybrid Identity is on-premises plus cloud.

**Core 1 - Hardware and network troubleshooting, 28 percent**
- **Troubleshooting =** Check physical, check DNS, check ports, check authentication, check permissions. If DNS fails, IAM fails.

**Core 2 - Operating systems, 28 percent**
- **Active Directory =** Domain Services, Domain Join, OU, Users and Groups, Group Policy, Kerberos, Folder Redirection.
- **Windows Security =** Users and Groups, Password Policies, NTFS plus Share, most restrictive wins. Passwordless is FIDO, Hello, passkeys.
- **Scripting =** PowerShell for Windows, Python for APIs, Shell for Linux, JavaScript basics.

**Core 2 - Security, 28 percent**
- **Logical Security =** Least Privilege, ACLs, Zero Trust, MFA, Authorization.
- **Authentication Methods =** RADIUS is network access, TACACS+ is device admin, Kerberos is tickets.
- **HSM and TPM =** Hardware trust, secure key storage.

**Core 2 - Software troubleshooting, 23 percent**
- **SSO fails =** Check DNS, check ports, check IdP, check certificate, check time sync.
- **Access fails =** Check group, check OU, check NTFS plus Share, check Conditional Access.

**Core 2 - Operational procedures, 21 percent**
- **Ticketing =** Track, document, close with user approval.
- **Documentation =** Onboarding, Offboarding, SOP, SLA, Incident Reports.
- **Asset =** Who owns what, CMDB, lifecycle.
- **Change =** Request, scope, risk, Change Control Board, rollback plan, user approval.
- **Incident =** Detect, contain, eradicate, recover, lessons learned. Preserve evidence and chain of custody.

**Remember:**

**Identity = User + Device + Access + Audit**

## Appendix: Complete A+ V15 Map - All Domains and Subtopics from CompTIA

This is the official V15 overview, in plain English, so you can see where every IAM topic sits and what else the exam covers around it.

### Core 1 - Mobile devices, 13 percent

- **Hardware setup:** Installing components like batteries, cameras, and Wi-Fi antennas.
- **Accessory options:** Configuring USB, Bluetooth, NFC, and docking stations.
- **Network setup:** Configuring Wi-Fi, Bluetooth, cellular data, and synchronization settings.
- **Troubleshooting:** Identifying and fixing hardware and connectivity issues.

**IAM connection:** Mobile setup is device identity setup. If you set up Wi-Fi and MDM wrong, the device will never be compliant, and Conditional Access will block it.

### Core 1 - Networking, 23 percent

- **Protocols and ports:** Learning about networking protocols, ports, and wireless technologies.
- **SOHO networks:** Setting up small office and home office networks, including IP addressing and VPNs.
- **Networking tools:** Troubleshooting with crimpers, cable testers, and Wi-Fi analyzers.

**IAM connection:** Networking is where authentication travels. If you do not understand ports, DNS, and VPNs, you cannot troubleshoot SSO, federation, or RADIUS.

### Core 1 - Hardware, 25 percent

- **Component installation:** Setting up RAM, CPUs, and storage devices.
- **Cables and connectors:** Working with HDMI, Ethernet, and USB cables.
- **Peripheral devices:** Installing and maintaining printers, scanners, and other peripherals.
- **Motherboards and power:** Configuring motherboards, power supplies, and cooling solutions.

**IAM connection:** Hardware is where TPM and HSM live. If you do not know what a TPM is, you cannot explain BitLocker or passwordless.

### Core 1 - Virtualization and cloud computing, 11 percent

- **Virtualization concepts:** Understanding virtual machines, hypervisors, and desktop virtualization.
- **Cloud models:** Learning about IaaS, SaaS, and PaaS.

**IAM connection:** Virtualization and cloud are where hybrid identity lives. A VM needs identity, a cloud app needs SSO, and a SaaS app needs provisioning.

### Core 1 - Hardware and network troubleshooting, 28 percent

- **Diagnosing issues:** Identifying and fixing hardware, network, and connectivity problems.
- **Troubleshooting tools:** Using multimeters, cable testers, and loopback plugs.

**IAM connection:** Troubleshooting is the daily IAM skill. Is it DNS, is it ports, is it authentication, is it permissions. You learn to isolate, test, and fix.

### Core 2 - Operating systems, 28 percent

- **OS installation:** Working with Windows, macOS, Linux, and mobile operating systems.
- **Windows tools:** Managing systems with Task Manager, Command Prompt, and Disk Management.
- **File systems:** Handling file systems, updates, and OS upgrades.

**IAM connection:** Operating systems are where users, groups, and permissions live. If you cannot manage a local user, you cannot manage a domain user.

### Core 2 - Security, 28 percent

- **Security measures:** Using encryption, access controls, and wireless security protocols.
- **Malware prevention:** Detecting, removing, and preventing malware threats.

**IAM connection:** Security is the IAM domain in Core 2. Least Privilege, MFA, Zero Trust, and authentication methods all live here.

### Core 2 - Software troubleshooting, 23 percent

- **OS issues:** Diagnosing and resolving problems with operating systems and applications.
- **Mobile troubleshooting:** Addressing connectivity, app, and performance issues.
- **Security concerns:** Fixing unauthorized access and malware issues.

**IAM connection:** Software troubleshooting is where you learn to tell the difference between an app bug, a permissions issue, and an authentication failure. That distinction saves hours.

### Core 2 - Operational procedures, 21 percent

- **Documentation:** Using best practices for system changes and documentation.
- **Safety and communication:** Following safety protocols and communicating effectively.
- **Backup and recovery:** Setting up workstation backups and recovery processes.

**IAM connection:** Operational procedures are governance. Ticketing, documentation, asset management, change management, and incident response are all here. This is the part of IAM that auditors check first.

## What Is Next?

### Next in This Series - A+ Core 1 & 2 Through the Eyes of an IAM Analyst

This was the map. Next, we go deep:

- **Active Directory Explained Like an IAM Analyst** - with real OU, Group Policy, and Kerberos examples
- **SAML, SSO, and Just-in-Time Access - Finally Clear** - with a lab in Entra ID
- **RBAC and ABAC: How to Design Access That Actually Works**
- **JML in Real Life: How Companies Automate Onboarding and Offboarding**
- **DNS for IAM: Why SSO Fails When DNS Fails**
- **Ports for IAM: LDAP, LDAPS, Kerberos, and Troubleshooting**
- **MDM and Device Identity: BYOD, COPE, and Compliance**
- **Scripting for IAM: PowerShell and Python for Provisioning**

Which one do you want next? Drop a comment or message me, and if you are studying for A+, save this post and use the cheat sheet above for your last review.

### Next Series - Security+ V7 Through the Eyes of an IAM Analyst

Same format, same idea, but for **CompTIA Security+ V7**.

Have you ever wondered what Security+ concepts an IAM Analyst actually uses every day? From CIA Triad and AAA to Zero Trust, SAML, SSO, RBAC, PKI, Certificates, Hashing, Phishing, and Compliance, this series explains every Security+ concept that matters for IAM, with real examples from Entra ID, Okta, and SailPoint.

Already published: Security+ V7 Through the Eyes of an IAM Analyst - The Complete Map.

### Next Series - Network+ Through the Eyes of an IAM Analyst

Same format, same idea, but for **CompTIA Network+**.

Have you ever wondered what Network+ concepts an IAM Analyst actually uses every day? From TCP/IP, DNS, and VLANs to RADIUS, TACACS+, port-based network access control, VPNs, and Zero Trust networking, this series will explain every Network+ concept that connects to identity, access, and segmentation.

Coming next: Network+ Through the Eyes of an IAM Analyst - The Complete Map.

## About This Series

This guide is part of a broader initiative to map popular IT and cybersecurity certifications to real-world Identity and Access Management work.

Current guides:

- Security+ V7 Through the Eyes of an IAM Analyst
- A+ Core 1 & 2 Through the Eyes of an IAM Analyst

Coming soon:

- Network+ Through the Eyes of an IAM Analyst

## Conclusion: A+ Through an IAM Lens

A+ is often seen as a help desk or hardware certification, but from an IAM perspective it teaches many of the foundational technologies that identity professionals use every day.

Active Directory, authentication methods, access controls, domains, identity synchronization, mobile device management, passwordless authentication, scripting, and operational procedures all appear throughout the certification.

Before someone becomes an IAM Analyst, Identity Engineer, or IAM Administrator, they often spend time supporting exactly these technologies in help desk, desktop support, system administration, or endpoint management roles.

Understanding A+ through an IAM lens helps connect everyday IT operations with the identity platforms that power modern organizations.

IAM is not just about locking doors. It is about knowing who has the keys, why they have them, and proving it later. Once you see it that way, A+ gets a lot more interesting, and IAM gets a lot clearer.

---

*Want to practice? Pick one app you use every day and ask: How do I authenticate? What authorizes me? Who reviews my access? If you can answer those three, you already think like an IAM Analyst.*

Security+ teaches you what identity is.

A+ teaches you how identity is operated.

Network+ teaches you what identity depends on.

Learn all three and you stop seeing IAM as accounts and passwords.

You start seeing it as an ecosystem of trust.