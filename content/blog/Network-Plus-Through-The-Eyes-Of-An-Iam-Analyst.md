---
title: "Network+ Through the Eyes of an IAM Analyst"
excerpt: "Most people see Network+ as cables and subnetting. This guide maps every IAM-related concept in Network+ — DNS, authentication, VLANs, VPNs, Zero Trust, and monitoring — and how they appear in real environments such as Active Directory, Entra ID, and Okta."
date: "2026-12-03"
tags: ["IAM", "Network+", "CompTIA", "Cybersecurity"]
cover: "/images/blog/network-plus-through-eyes-iam-analyst/portada.webp"
coverAlt: "Network+ Through the Eyes of an IAM Analyst cover - shield with fingerprint, laptop, network cables and globe on dark blue background"
---

**Estimated reading time: 45-60 minutes**

**Bookmark this guide. It is intended to be a complete Network+ to IAM reference, not a quick read.**

Have you ever wondered what IAM concepts are actually in the famous **CompTIA Network+** certification?

If you google it, you get cables, switches, and subnetting. If you open the exam objectives, you get a wall of terms about OSI, routing, and wireless. But nobody tells you how they connect, or how an IAM Analyst actually uses them at work.

Think of this guide as an IAM-focused companion to Network+.

The official Network+ objectives cover a broad range of networking topics. This guide extracts, connects, and explains all identity-related concepts in a single place, showing how they relate to real IAM work in Active Directory, Microsoft Entra ID, Okta, SailPoint, and modern identity platforms.

This is **Network+ Through the Eyes of an IAM Analyst**: the Network+ concepts that matter most in modern IAM environments, explained in plain English, with the exam logic and the real-world logic.

**KEY TAKEAWAY**

**Identity lives on top of the network.**

**Before a user can authenticate, authorize, or access a resource, the network must provide connectivity, name resolution, segmentation, trust, and visibility.**

That is the whole guide in two sentences. If the network does not give you connectivity, you cannot authenticate. If DNS does not resolve, you cannot reach the login page. If segmentation is wrong, you are in the wrong VLAN and you cannot reach the resource. If trust is not there, SSO fails. If there is no visibility, you cannot prove what happened.

And that is how the trilogy fits together:

- **Security+:** IAM Concepts
- **A+:** IAM Operations
- **Network+:** IAM Infrastructure

Security+ teaches you what identity is. A+ teaches you how identity is operated day to day. Network+ teaches you what identity runs on top of. If you only know Security+ and A+, you know identity in theory and in operations. Network+ tells you why identity breaks when the network breaks, and how to prove it.

## Table of Contents

- DNS
- Authentication
- Zero Trust
- VLANs and Trunking
- VPNs
- DHCP
- Remote Access
- Security Concepts
- Segmentation Enforcement
- Security Rules
- ARP and DNS Poisoning
- Rogue Services
- Social Engineering
- Logs and Monitoring
- Network Documentation
- Infrastructure as Code

## IAM Skills Mapped to Network+

If you are a recruiter, a hiring manager, or a teammate trying to understand what this guide covers, start here. These are the IAM skills this post maps directly to Network+:

- DNS for Identity
- Authentication Protocols
- Single Sign-On
- Federation
- Zero Trust
- Conditional Access
- Network Segmentation
- Secure Remote Access
- Certificate Management
- PKI
- Network Access Control
- Security Monitoring
- Audit Trails
- Governance
- Automation
- Incident Response

Each skill below is explained with what Network+ wants you to know, why it matters for IAM work, and a real example from tools like Active Directory, Microsoft Entra ID, Okta, or SailPoint. If you can explain and work with these concepts, you already understand many of the operational foundations behind modern IAM environments.

## Who This Guide Is For

- Network+ students interested in IAM
- Help Desk technicians transitioning into Identity
- Desktop Support professionals
- System Administrators exploring IAM
- Network Administrators exploring Identity
- Future IAM Analysts and Identity Engineers

## How to Use This Post: Where Each Topic Lives in Network+ N10-009

Network+ N10-009 does not teach IAM as one chapter. It spreads it across the whole exam. This post puts it back together and tells you exactly where each concept lives, so you study with priority.

| Network+ V9 Domain | Weight | What you will find here, in your 16 IAM sections |
| --- | --- | --- |
| **Networking Concepts** | 23 percent | DNS, Zero Trust, Infrastructure as Code. V9 also tests OSI, appliances, cloud, ports, traffic types, media, connectors, topologies, and IPv4. Those show up inside DNS and VLANs and Trunking as context, not as separate chapters. |
| **Network Implementation** | 20 percent | VLANs and Trunking, VPNs, DHCP, Remote Access. V9 also tests routing, switching, wireless, and physical installations, and those show up inside VLANs, VPNs, and Remote Access. |
| **Network Operations** | 19 percent | Logs and Monitoring, Network Documentation. V9 also tests change and config management, monitoring, disaster recovery, and network services, and those show up inside Network Documentation as governance. |
| **Network Security** | 14 percent | Authentication, Security Concepts, Segmentation Enforcement, Security Rules, Attacks. V9 also tests logical and physical security, deception, terminology, audits, and defense, and those show up inside Authentication, Security Concepts, Segmentation, and Security Rules. |
| **Network Troubleshooting** | 24 percent | Diagnosing DNS, DHCP, Authentication, VPN, and Segmentation failures. V9 tests methodology, cabling, services issues, performance, and tools, and those are the troubleshooting lens used across all 16 sections. |

Network Troubleshooting is one of the largest domains in V9, tied closely to Networking Concepts. That is not a coincidence. Most IAM troubleshooting is network troubleshooting. If DNS fails, if DHCP fails, if a VLAN is wrong, if a firewall rule blocks a port, identity fails.

**V9 note:** Network+ V9, also called N10-009, uses weights 23, 20, 19, 14, and 24. The full V9 objective list is in the Appendix at the end, so you can see the whole exam. The body of this guide stays on your 16 IAM sections. V9 details that support those sections are folded inside them, not as extra sections.

For each concept below, you will get:

- **Exam:** Which domain and weight it belongs to
- **Why it matters for IAM:** What you must dominate for work and interviews
- **What Network+ wants you to know** for the exam
- **What it means in real life** in an IAM team
- **A real example** from tools like Active Directory, Microsoft Entra ID, Okta, or SailPoint
- **How to remember it** for the test

If you are studying for Network+ or starting in IAM, start here. Save this post. It is your index.

---

## CRITICAL FOR IAM: You Must Master These

These are the topics that show up in every IAM interview, every SSO outage, and every day on the job. If you only remember one section, remember this one.

## DNS

**Exam:** Networking Concepts, 23 percent, plus Network Troubleshooting, 24 percent

**Why it matters for IAM:** If DNS fails, SSO fails.

[DNS - Name Resolution, DNS Records, SPF, DKIM, DMARC](/images/blog/network-plus-through-eyes-iam-analyst/dns.webp)

### What DNS Is

DNS, or the Domain Name System, translates names that we type into browsers into IP addresses that can be used to connect to a server. If you type a name, there is no IP address associated with that name until DNS resolves it.

This database of names is a hierarchy. At the very top is a single dot. Underneath that are Top Level Domains, or TLDs, like dot com, dot org, dot net, and country codes like dot us, dot ca, dot uk. Underneath that are names like your company domain. You can continue to add names underneath that. That full chain is a Fully Qualified Domain Name, or FQDN, like login dot company dot com.

In reality, there are many DNS servers. The root DNS servers consist of 13 separate server clusters that make up over 1,000 actual DNS servers. Those servers manage the TLDs. Your company DNS servers manage your zone.

We use DNS to resolve many services, not just web servers. We use it for Active Directory, for application access, for email, for federation. To maintain uptime, we use redundant DNS servers. That is why your computer usually has two DNS settings: primary and secondary.

The primary DNS server has all zone information. Any changes happen there. The secondary receives an update from the primary in read-only mode. From the end user perspective, it does not matter which one answered. The same information exists in both.

### Name Resolution

Name Resolution is translating a human name to an IP address. Without it, you would have to memorize IPs for every service.

If DNS fails, SSO fails, email fails, federation fails, even if Active Directory is perfect. That is why DNS troubleshooting is an IAM skill.

There is also local name resolution. If you have a test server, you might want your system to access a test IP for that server rather than the production server. You can do that with the hosts file. On Windows, it is located at Windows, System32, Drivers, Etc, Hosts. It is a text file with IP addresses and names. It is often read-only, so you must change it to read-write to edit it.

Some applications will not reference the hosts file. They will rely on the DNS server as the primary source. Check the documentation for your app to know which one it uses.

### Forward and Reverse Lookups

A forward lookup means you provide DNS with a name, and it returns an IP address. You send login dot company dot com, DNS returns the IP.

A reverse lookup is the opposite. You provide DNS with an IP address, and DNS gives you the name it believes belongs to that IP. You must configure DNS to provide both. The name you use for forward lookup might be different from the name you get back for reverse lookup.

You can test this with a utility named dig. You query a name, you see the answer section with IP addresses, how long it took, and which DNS server answered. You can also do a reverse lookup with dig and the option for reverse, plus the IP.

**IAM Analyst view:** Forward lookup is what users use every day. Reverse lookup is what logs, email servers, and security tools use to verify who a device really is. If reverse lookup is missing or wrong, email can be flagged as spam and logs become harder to read.

### Recursive Queries

A recursive query means the DNS server does the work for you. You ask your DNS server for a name. If it does not know it, it asks the root, then the TLD, then the authoritative server, until it finds the answer, then it returns the answer to you. You only asked once.

An iterative query means the server returns the best answer it has, like go ask the next server, and you do the next query yourself.

Most clients use recursive queries. They ask one server and expect a full answer.

**Exam tip:** If a question says the client asks one server and the server does all the work to find the answer, it is recursive. If it says the server returns a referral to another server, it is iterative.

### DNS Records

DNS configuration files contain resource records. Each record type does a different job. You must know these for the exam and for IAM:

- **Start of Authority, or SOA:** Overview of what is inside the DNS configuration, zone details, and timers.
- **A Record:** Maps a hostname to an IPv4 address. Example: www dot company dot com points to an IP.
- **AAAA Record:** Maps a hostname to an IPv6 address. Same idea as A, but for IPv6.
- **CNAME Record:** Maps one hostname to another hostname, an alias. Example: login dot company dot com is a CNAME to login dot provider dot com. You do not have to update IPs, you just point to the provider name.
- **MX Record:** Defines where email for a domain should go. If MX is wrong, email bounces, password resets fail, MFA codes fail.
- **TXT Record:** Stores text. Used for verification and for email authentication. To prove you own a domain, a provider asks you to add a TXT record with a specific value.
- **SRV Record:** Defines the location of a service, like SIP or LDAP, with priority, weight, port, and target.
- **PTR Record:** Used for reverse lookup, maps an IP to a name.
- **NS Record:** Defines which name servers are authoritative for a zone.
- **CAA Record:** Defines which Certificate Authorities are allowed to issue certificates for a domain.

**Exam tip:** If a question says alias, it is CNAME. If it says mail, it is MX. If it says IPv6 address, it is AAAA. If it says verification text, it is TXT.

### SPF, DKIM, and DMARC

These three work together to stop email spoofing, which is a major phishing vector.

- **SPF:** Sender Policy Framework. A TXT record that lists which servers are allowed to send email for your domain. If a server is not on the list, the email is suspicious.
- **DKIM:** DomainKeys Identified Mail. The sending server signs the email with a private key. The receiving server checks the public key in DNS to verify the signature. If it matches, the email was not changed.
- **DMARC:** Domain-based Message Authentication, Reporting, and Conformance. Policy that says what to do if SPF or DKIM fails: None, Quarantine, or Reject. It also tells the receiver to send reports back.

**Exam tip:** SPF is who can send. DKIM is did it change. DMARC is what to do if it fails. If a question mentions email authentication and reporting, it is DMARC.

### DNS Security

DNS is a target. Attackers poison DNS to redirect users to fake login pages. Defenses include:

- **DNSSEC:** Digitally signs DNS records so you can verify they were not changed.
- **DNS over HTTPS and DNS over TLS:** Encrypts DNS queries so no one can see or change them in transit.
- **DNS filtering:** Blocks known malicious domains.

**Real example:** An attacker tries to send a fake password reset email as helpdesk at company dot com. The receiving server checks SPF: Attacker server is not on the list, fail. Checks DKIM: Signature does not match, fail. Checks DMARC: Policy is Reject, so the email is blocked. The user never sees the phishing email. That is DNS plus SPF plus DKIM plus DMARC protecting IAM.

**IPv4, mentioned here, not as its own chapter:** You do not need a full IPv4 chapter to understand IAM. You need this much, inside DNS. An IPv4 address is 32 bits, 4 octets, like 192 dot 168 dot 1 dot 165. Private IPs cannot be routed on the public internet. RFC1918 private ranges are 10 dot 0 dot 0 dot 0 to 10 dot 255 dot 255 dot 255, 172 dot 16 dot 0 dot 0 to 172 dot 31 dot 255 dot 255, and 192 dot 168 dot 0 dot 0 to 192 dot 168 dot 255 dot 255. If your device has a private IP, it reaches the internet through NAT, which converts private to public. If DHCP fails and you get APIPA 169 dot 254 dot x dot x, you have no DHCP server and no real connectivity. That is enough IPv4 to troubleshoot identity. The rest is Network Engineer territory.

## Authentication

**Exam:** Network Security, 14 percent, plus Networking Concepts, 23 percent

**Why it matters for IAM:** These are the technologies that allow you to authenticate users and applications.

[Authentication - LDAP, RADIUS, SAML, SSO, Centralized Authentication](/images/blog/network-plus-through-eyes-iam-analyst/authentication.webp)

### AAA Framework

Authentication uses the AAA framework. Three As, plus identification before them.

- **Identification:** Who are you. Usually a username or email. This is public information. Knowing someone email does not give you access.
- **Authentication:** Can you prove it. Password, MFA, certificate, token. This is the proof.
- **Authorization:** What can you do after you prove it. What groups, what roles, what resources.
- **Accounting:** What did you do. Logs, audit trails, session records. This is how you prove later what happened.

In Network+, AAA appears as a framework for network access. In IAM, AAA appears as the whole job.

### LDAP

LDAP is Lightweight Directory Access Protocol. It is how you query a directory like Active Directory. Find a user, find a group, check attributes.

LDAP uses port 389 without encryption. LDAPS uses port 636 with TLS, encrypted. You should always use LDAPS for production, because LDAP sends queries in clear text.

**IAM Analyst view:** When a new app cannot find users, check: Can the app reach the domain controller on 389 or 636, is the firewall open, is the service account correct, and is the search base correct.

### RADIUS

RADIUS is centralized AAA for network access. Remote Authentication Dial-In User Service, even though it is no longer just dial-in.

Use it for: VPN, Wi-Fi, network devices. User tries to connect to Wi-Fi, access point forwards request to RADIUS server, RADIUS checks Active Directory or another database, sends back approved or denied.

RADIUS uses UDP, with authentication on port 1812 and accounting on port 1813. It combines authentication and authorization.

### SAML

SAML is a federation protocol for web Single Sign-On. It uses XML assertions to tell an app who the user is.

Flow in simple terms: User tries to open an app. App redirects to Identity Provider. User logs in to Identity Provider. Identity Provider sends a SAML assertion back. App trusts the Identity Provider, so it lets the user in.

**IAM Analyst view:** SAML is why you do not create a separate password for every SaaS app. You create the user once in the Identity Provider, assign the app, and the user gets in with SSO.

### Single Sign-On

Single Sign-On means log in once, access many apps without logging in again. In Windows, you log in once and get access to printers, shares, and apps. In the cloud, you log in once to Entra ID or Okta and get access to email, CRM, HR, and more.

SSO is convenient, but it also concentrates risk. If an attacker steals one SSO session, they get many apps. That is why SSO must always be paired with MFA and Conditional Access.

**Exam tip:** If a question says log in once, access many apps, it is SSO. If it says trust between different organizations or domains so identities work across them, it is Federation.

### Centralized Authentication

Centralized authentication means you do not manage passwords on 500 devices. You manage them once on a central server, like Active Directory, RADIUS, or an IdP.

Enterprise Authentication Services means that central system is highly available, monitored, audited, and integrated with HR, help desk, and cloud.

### Common Ports for IAM

| Port | Service | IAM use |
| --- | --- | --- |
| 21 | FTP | File transfer, no encryption, avoid in production |
| 22 | SSH and SFTP | Secure remote admin, secure file transfer |
| 23 | Telnet | Unencrypted terminal, never use |
| 25 | SMTP | Email sending, mail relay |
| 53 | DNS | Name resolution for SSO, federation, email |
| 67 and 68 | DHCP | Automatic IP assignment |
| 80 | HTTP | Web, no encryption |
| 88 | Kerberos | Domain authentication, tickets |
| 389 | LDAP | Directory lookup, no encryption |
| 443 | HTTPS | Secure web, SSO, federation, cloud apps |
| 636 | LDAPS | LDAP over TLS, encrypted |
| 1812 and 1813 | RADIUS | Network access, authentication and accounting |
| 3389 | RDP | Remote Desktop |
| 445 | SMB | File shares, Group Policy |
| 5060 and 5061 | SIP | Voice over IP, session initiation |

**V9 additions in Authentication:** **TACACS+** is like RADIUS, but for device administration. Uses TCP, separates AAA, encrypts the whole packet. Use TACACS+ for admin access to routers and switches, RADIUS for user access to network. **Time-Based Authentication** is TOTP codes that expire every 30 seconds. If the clock is off, it fails. That is why NTP matters. **Role-Based Access Control, or RBAC,** is access based on role, not individual. **Geofencing** is access based on location. If a login comes from another country, block or require stronger MFA.

**Exam tip:** If a question says directory lookup without encryption, it is LDAP on 389. If it says directory lookup with encryption, it is LDAPS on 636. If it says network access with UDP and combined AAA, it is RADIUS.

**Real example:** A user connects to corporate Wi-Fi. The access point asks for credentials. The request goes to RADIUS, which checks Active Directory. Active Directory says the user is valid and in the Employees group. RADIUS says approved. The user gets Wi-Fi, but only the Employee VLAN, not the Server VLAN. That is RADIUS plus Active Directory plus segmentation, all in one login.

## Zero Trust

**Exam:** Networking Concepts, 23 percent, plus Network Security, 14 percent

**Why it matters for IAM:** It is the base of Entra ID, Conditional Access, and Okta.

[Zero Trust - Policy-Based Authentication, Least Privilege, SASE, Identity-Centric Security](/images/blog/network-plus-through-eyes-iam-analyst/zero-trust.webp)

### What Zero Trust Is

Traditionally, we did a good job protecting the edges of the network. We controlled who could enter and who could leave. But once you are on the inside, the network tends to be very accessible. That creates security concerns.

Zero Trust is a holistic approach that affects every user and every application. With Zero Trust, every user, every device, and every application is inherently untrusted. We check and verify any traffic over the network to ensure only the right users are accessing the right data.

This means we implement technologies inside the network, like authentication, encryption, and additional firewalls, not just at the edge.

### Policy-Based Authentication

Policy-Based Authentication means access is not just yes or no. It is yes, if conditions are met.

Example: If the user is in the office on a compliant device, access is smooth. If the user is in a new country on an unmanaged device, require stronger authentication or block. That policy is enforced at every request, not just at login.

In Entra ID, this is Conditional Access. In Okta, this is a sign-on policy. In Network+, this is the idea of policy-based authentication.

### Least Privilege

Least Privilege means give only the minimum access needed to do the job. No just in case admin rights. By default, every user has limited privileges. If they run malware, damage is limited to their rights.

In networking, Least Privilege also means: A device in Guest VLAN should not be able to reach Server VLAN. A printer should not be able to reach the domain controller. A contractor should not be able to reach Finance servers.

### SASE

SASE, or Secure Access Service Edge, combines network and security in the cloud. Instead of backhauling all traffic to a data center to check it, you check it in the cloud, close to the user.

SASE combines: SD-WAN, Firewall as a Service, Secure Web Gateway, Cloud Access Security Broker, and Zero Trust Network Access.

**IAM Analyst view:** SASE is Zero Trust for remote work. The user is at home, the app is in the cloud, the check happens in the cloud. No VPN hairpin to the office just to get to a cloud app.

### Identity-Centric Security

Identity-Centric Security means the network does not just ask, What IP are you. It asks, Who are you, and what device are you on. Based on identity, it puts you on the right VLAN, gives you the right firewall rules, and logs your activity.

That is the shift from IP-based networking to identity-based networking. It is the core of modern IAM.

**Exam tip:** If a question says never trust, always verify, it is Zero Trust. If it says access based on policy and conditions, it is Policy-Based Authentication. If it says cloud-delivered network plus security, it is SASE.

**Real example:** An employee tries to open a Finance app from a personal phone that is not enrolled and not encrypted. Entra ID Conditional Access says: Device is not compliant, require enrollment and MFA, and only allow web access, no download. The user enrolls, enables encryption, passes compliance, and gets full access. That is Zero Trust plus Policy-Based Authentication plus Least Privilege.

## VLANs and Trunking

**Exam:** Network Implementation, 20 percent, plus Network Security, 14 percent

**Why it matters for IAM:** It limits lateral movement when an identity is compromised.

[VLANs and Trunking - VLANs, Segmentation, Broadcast Separation, Network Isolation](/images/blog/network-plus-through-eyes-iam-analyst/vlans-trunking.webp)

### What a VLAN Is

A LAN is a group of devices in the same broadcast domain. When you connect devices to a switch, all those devices are in the same broadcast domain.

A VLAN, or Virtual LAN, lets you create separate broadcast domains on a single switch. You do not need a separate physical switch for each network. You logically separate them.

Example: You have one switch with 24 interfaces. You put 8 ports in VLAN 10 for Sales, 8 ports in VLAN 20 for Engineering, 8 ports in VLAN 30 for Guest. Devices in Sales cannot talk directly to devices in Engineering, even though they share the same physical switch, unless a router or firewall allows it.

### Segmentation and Broadcast Separation

Segmentation means separating networks so that traffic is isolated. Broadcast separation means broadcast traffic stays inside its VLAN. It does not flood the whole network.

This helps performance: Less broadcast traffic. It helps security: A device in Guest cannot see broadcast traffic from Finance.

### Network Isolation

Network Isolation is the security result of segmentation. If an attacker compromises one device in Guest VLAN, they cannot directly reach Server VLAN. They must go through a firewall, which can block them, log them, and alert.

This is why VLANs matter for IAM. If you only control who can log in, but you do not control what network they are on, an attacker who steals one credential can move laterally to everything. VLANs plus firewall rules limit that movement.

### Trunking and 802.1Q

Trunking is how you carry multiple VLANs over one physical link between switches, or between a switch and a router.

The standard is 802.1Q. It tags each Ethernet frame with a VLAN ID. The switch and router read the tag and keep traffic separated, even though it travels over the same cable.

- **Access port:** Belongs to one VLAN only. A laptop plugs into an access port and is in one VLAN.
- **Trunk port:** Carries multiple VLANs. A link between two switches is usually a trunk.
- **Native VLAN:** The VLAN that carries untagged traffic on a trunk. You must configure it consistently, or traffic can leak.
- **Voice VLAN:** A separate VLAN for voice traffic, like IP phones, so voice quality stays high and voice traffic is isolated.

**IPv4, mentioned here too:** Each VLAN usually gets its own subnet. That is why VLANs and subnetting go together. Example: VLAN 20 Engineering is 10 dot 10 dot 20 dot 0 with mask 255 dot 255 dot 255 dot 0, VLAN 30 Guest is 192 dot 168 dot 30 dot 0 with same mask. Subnetting divides a network into smaller subnets. VLSM and CIDR let you use variable subnet sizes so you do not waste IPs. Classes: A, B, and C are unicast, D is multicast, E is reserved. Traffic Types: Unicast is one to one, Multicast is one to many, Anycast is one to nearest, Broadcast is one to all. DHCP Discover is broadcast. DNS and CDN use anycast. When you see an IP, think: What subnet, what VLAN, what firewall rules apply to this subnet. That tells you what that identity can reach.

**V9 additions in VLANs and Trunking:** **Spanning Tree, STP,** prevents loops. If you connect two switches with two links, you create a loop and broadcast storm. STP blocks one link and unblocks it if the other fails. **MTU, Maximum Transmission Unit,** is largest packet size, default 1500 bytes for Ethernet. **Jumbo Frames** are larger MTU, like 9000 bytes, for data center and SAN. Must be configured on all devices in path. **Interface Configuration** is speed, duplex, VLAN membership, trunk vs access, PoE. A misconfigured interface puts a port in the wrong VLAN. **V9 topologies context:** Most office networks are Star, Hub and Spoke. Data centers use Spine and Leaf. Three-Tier is Core, Distribution, Access. Collapsed Core collapses Core and Distribution. Mesh is every node to every node. Hybrid is mix. Point-to-Point is two devices directly.

**Exam tip:** If a question says multiple VLANs over one link, it is trunking. If it says tagging, it is 802.1Q. If it says one VLAN per port, it is an access port.

**Real example:** A user plugs a laptop into a network port in the office. The switch uses port-based authentication to ask for credentials. The user authenticates via RADIUS to Active Directory. The switch learns the user is in Engineering, so it puts the laptop on the Engineering VLAN, with access to Engineering servers, but not Finance servers. That is VLANs plus Authentication plus Identity-Centric Networking.

---

## VERY IMPORTANT FOR IAM: You Will See These Every Week

## VPNs

**Exam:** Network Implementation, 20 percent, plus Network Security, 14 percent

**Why it matters for IAM:** Secure remote access.

[VPNs - Client-to-Site, Site-to-Site, Full Tunnel, Split Tunnel](/images/blog/network-plus-through-eyes-iam-analyst/vpns.webp)

### What a VPN Is

A VPN is a Virtual Private Network. It takes information that would normally be sent in the clear and encrypts it, so you can send it over a public network like the internet.

If you are using a VPN from your workstation, you are probably connecting to a VPN concentrator. This is functionality usually built into modern firewalls that allows you to encrypt and decrypt information. You encrypt, send across the public network, the concentrator decrypts and sends it on its way.

VPN clients can be installed on many operating systems. Some operating systems include VPN support natively.

### Client-to-Site VPN

Client-to-Site VPN means one device, like a laptop, connects to a site, like the office. The user is remote, the network is in the office. The user gets a secure tunnel to the office.

This is the most common VPN for IAM. A remote employee connects, authenticates with MFA, and gets access to internal apps.

### Site-to-Site VPN

Site-to-Site VPN means one site connects to another site, like branch office to headquarters. It is always on, not per user. The routers or firewalls at each site build the tunnel.

Example: Your company opens a new branch. You set up a site-to-site VPN between branch and HQ. Users in the branch can access HQ servers without a per-user VPN client.

### Full Tunnel and Split Tunnel

- **Full Tunnel:** All traffic goes through the VPN, even internet traffic. More secure, because all traffic is inspected, but slower, because all traffic goes through the office.
- **Split Tunnel:** Only corporate traffic goes through the VPN. Internet traffic goes directly to the internet. Faster, but less secure, because internet traffic is not inspected by corporate controls.

**Exam tip:** If a question says all traffic goes through the VPN, it is Full Tunnel. If it says only corporate traffic goes through the VPN, it is Split Tunnel.

### Clientless VPN and Secure Remote Access

A clientless VPN uses a browser, no VPN client to install. You log in through a web portal and get access to specific apps.

For IAM, the key is: VPN is not just a tunnel. It is an authentication event. Who is connecting, from what device, with what MFA, to what resources, and for how long. Log it, audit it, and require MFA.

**Real example:** An employee works from a coffee shop. She connects to the VPN with password plus authenticator app. The VPN checks her group, puts her on the Employee VLAN, and allows her to reach the CRM, but not the server management VLAN. That is VPN plus MFA plus VLAN plus Authorization.

## DHCP

**Exam:** Network Implementation, 20 percent, plus Network Troubleshooting, 24 percent

**Why it matters for IAM:** Every device needs connectivity before it can authenticate.

[DHCP - DHCP Process, Reservations, Address Assignment, DHCP Options](/images/blog/network-plus-through-eyes-iam-analyst/dhcp.webp)

### What DHCP Is

We used to manually configure all IPv4 settings: IP address, subnet mask, DNS settings, and everything else. To scale, we created BOOTP, then a newer version called DHCP, or Dynamic Host Configuration Protocol.

DHCP automatically assigns IP configuration to devices when they connect. You plug in, you get an IP, you can communicate.

### DHCP Process

The DHCP process is four steps, often remembered as DORA:

- **Discover:** Client broadcasts, Is there a DHCP server out there. I need an IP.
- **Offer:** Server responds, I can offer you this IP, with this subnet mask, gateway, and DNS.
- **Request:** Client says, I want that IP.
- **Acknowledgement, or ACK:** Server confirms, It is yours for this lease time.

After the lease expires, the client must renew. If the client leaves the network, the IP becomes available again.

**Exam tip:** If a question lists Discover, Offer, Request, ACK, it is DHCP. If it says broadcast to find a server, it is Discover.

### Reservations

A reservation means a specific device always gets the same IP, based on its MAC address. The DHCP server reserves that IP for that device.

Use reservations for: Printers, servers, cameras, and any device that must always be at the same IP. You do not want a printer IP to change every day.

### Address Assignment and DHCP Options

Address Assignment is the pool of IPs the server can hand out, the scope. You define: Start IP, end IP, subnet mask, gateway, DNS, lease time.

DHCP Options are extra settings the server can hand out, like:

- Default gateway
- DNS servers
- Domain name
- NTP server for time sync
- PXE boot server

Time sync matters for IAM. If the client clock is off, Kerberos tickets fail, and logins fail. That time comes from DHCP options or from NTP.

### DHCP Relay and Troubleshooting

DHCP is broadcast-based, so it does not cross routers by default. DHCP Relay, or IP Helper, forwards DHCP broadcasts across routers to a central DHCP server.

If a device gets an APIPA address, like 169.254 dot something, it means it could not reach a DHCP server. It assigned itself a link-local address that can only talk to its local subnet, not the internet.

**IAM Analyst view:** If a user says, I cannot log in, check DHCP first. If the device has no IP, or has an APIPA IP, it cannot reach the domain controller, cannot reach DNS, cannot authenticate. Fix DHCP, then authentication works.

**Real example:** A new hire plugs in a laptop and gets no network. You check: The laptop has an APIPA address. The DHCP server is down. You restart DHCP, the laptop gets a proper IP, gets DNS, and can log in to Active Directory. That is DHCP plus DNS plus Authentication.

## Remote Access

**Exam:** Network Implementation, 20 percent, plus Network Security, 14 percent

**Why it matters for IAM:** Secure remote administration.

[Remote Access - SSH, Jump Boxes, API Access, Secure Administration](/images/blog/network-plus-through-eyes-iam-analyst/remote-access.webp)

### SSH

SSH, or Secure Shell, allows you to use a terminal to a remote device, but all traffic is encrypted. You can put in username, password, and other info, and no one can capture it.

SSH operates using TCP port 22. It is designed to replace Telnet, which uses TCP port 23, provides a similar console view, but provides no encryption. Best practice is to always use SSH and not Telnet.

**Exam tip:** If a question says encrypted terminal, it is SSH on 22. If it says unencrypted terminal, it is Telnet on 23. Never use Telnet in production.

### Jump Boxes

A Jump Box, or Bastion Host, is a hardened server that is the only way to reach internal servers. You do not connect directly to a production server from the internet. You connect to the jump box, authenticate, then jump to the production server.

This limits exposure. If an attacker compromises the jump box, you have one place to monitor and patch, not 500 servers exposed to the internet.

**IAM Analyst view:** Jump Box is Privileged Access Management for network admin. You log in to the jump box with MFA, your session is logged, and you only get access to the servers you are allowed to manage.

### API Access

API Access means you manage devices through an Application Programming Interface, not just through a GUI or CLI. You can automate: Create 50 VLANs, push a firewall rule, check device health, all via API.

For IAM, API access is how you integrate. Entra ID API, Okta API, SailPoint API, and network device APIs all let you automate provisioning and monitoring.

### Secure Administration and Out-of-Band Management

Secure Administration means: Use encrypted protocols, use MFA, use jump boxes, log everything, and use least privilege for admin accounts.

Out-of-Band Management means you manage a device through a separate management network, not through the production network. If the production network is down, you can still reach the device through the management port.

In-Band Management means you manage through the same production network. It is simpler, but if production is down, you cannot manage.

**V9 additions in Remote Access:** V9 access and management also includes **GUI** and **Console** alongside VPNs, SSH, and API. GUI is web management, Console is physical or serial console. **V9 routing context:** Static Routing is manual, Dynamic Routing is automatic. BGP is between autonomous systems, OSPF is within and shortest path, EIGRP is Cisco internal. NAT is private to public, PAT is many to one public via ports, FHRP is virtual gateway, VIP is virtual IP, Subinterfaces are logical interfaces for VLANs. **V9 wireless context:** Channels 1, 6, and 11 in 2.4 GHz are non-overlapping. 2.4 GHz is long range slow, 5 GHz is fast short, 6 GHz is fastest. SSID is Wi-Fi name. WPA3 is strongest. 802.1X is enterprise auth with RADIUS. **V9 appliances and OSI context:** OSI layers are Physical, Data Link, Network, Transport, Session, Presentation, Application. Appliances are Router, Switch, Firewall, IDS and IPS, Load Balancer, Proxy, NAS, SAN, and Wireless Devices. IDS detects, IPS blocks. Load Balancer spreads traffic for high availability.

**Exam tip:** If a question says separate management network, it is Out-of-Band. If it says manage through production network, it is In-Band.

**Real example:** An IAM admin needs to restart a switch at 2 AM. She connects via VPN with MFA to the jump box, then SSH from the jump box to the switch via the out-of-band management port, restarts it, and logs the action. That is Remote Access plus Jump Box plus SSH plus Out-of-Band plus Audit.

---

## Security Concepts

**Exam:** Network Security, 14 percent

**Why it matters for IAM:** This is the infrastructure of trust behind modern identity.

[Security Concepts - IAM, Digital Certificates, Certificate Authorities, PKI, CIA Triad](/images/blog/network-plus-through-eyes-iam-analyst/security-concepts.webp)

### CIA Triad

The CIA Triad is the foundation of security:

- **Confidentiality:** Only the right people can see it.
- **Integrity:** Data is not changed in transit.
- **Availability:** Systems stay up and running.

In networking, Confidentiality is encryption, Integrity is hashing and signing, Availability is redundancy and backups.

### IAM

IAM, or Identity and Access Management, is the practice of managing who has access to what. In Network+, IAM appears as a security concept. In real work, IAM is the team that owns identities, groups, roles, and access reviews.

### Digital Certificates and Certificate Authorities

A Digital Certificate proves that a public key belongs to a specific entity, like a website or a user. It is issued by a Certificate Authority, or CA.

A CA is a trusted third party that verifies identity and signs certificates. If you trust the CA, you trust the certificates it issues.

Example: You go to a bank website. Your browser checks its certificate. It was issued by a CA your browser trusts. The certificate is valid and not expired. Your browser shows a lock. You trust the site.

### PKI

PKI, or Public Key Infrastructure, is the whole system: CAs, certificates, keys, policies, and revocation.

PKI components:

- **Root CA:** The top of trust. Its private key is the most protected key in the organization, often in an HSM.
- **Intermediate CA:** Issues certificates on behalf of the Root. If an Intermediate is compromised, you can revoke it without losing the Root.
- **Leaf Certificate:** The certificate for the actual server or user.
- **CRL and OCSP:** Ways to check if a certificate was revoked.

**Exam tip:** If a question says trust chain, Root to Intermediate to Leaf, it is PKI. If it says revoked certificate check, it is CRL or OCSP.

### Data Security and Identity Security

Data Security means protecting data in three states:

- **Data in Transit:** Moving across the network. Protect with TLS, VPN, SSH.
- **Data at Rest:** Stored on disk. Protect with encryption, like BitLocker.
- **Data in Use:** Being processed. Protect with access controls and monitoring.

Identity Security means protecting identities themselves. If an attacker steals an admin credential, they get the keys to the kingdom. Protect identities with MFA, PAM, and monitoring.

**V9 additions in Security Concepts:** **Security Terminology:** Risk is possibility of harm, Vulnerability is weakness that can be exploited, Exploit is code that uses a vulnerability, Threat is someone or something that can cause harm. **Physical Security:** Cameras record who enters, Locks include badge readers, keypads, biometrics, mantraps. A badge is an identity, a camera log is an audit trail. **Deception Technologies:** Honeypot is a fake system that looks vulnerable to attract attackers. Honeynet is a network of honeypots, a whole fake network. **Audits and Compliance:** Data Locality is data must stay in a specific country or region. PCI DSS is rules for credit card data. GDPR is EU privacy law. **Device Hardening:** Remove unnecessary services, disable default passwords, patch, configure securely. **Key Management:** Securely generate, store, rotate, and revoke keys. **NAC, Network Access Control,** checks device compliance and user identity, then allows, isolates, or blocks.

**Real example:** A new app needs HTTPS. You request a certificate from your internal CA. The CA issues it, you install it on the server, and users connect via HTTPS. The browser verifies the certificate chain to the Root CA. That is PKI plus Certificates plus CIA Triad plus IAM.

## NETWORK SECURITY FOR IAM

## Segmentation Enforcement

**Exam:** Network Security, 14 percent, plus Network Implementation, 20 percent

**Why it matters for IAM:** It reduces the impact of a compromised account.

### Guest Networks

Guest Networks are separate networks for visitors. They get internet, but not access to internal servers, printers, or file shares.

For IAM, Guest is a role. A guest identity gets Guest VLAN, Guest firewall rules, and Guest DNS. When the guest leaves, access is gone.

### BYOD

BYOD, or Bring Your Own Device, means employees use personal phones for work. You need to protect corporate data without owning the whole phone.

Solution: MDM with work profile, app management, and selective wipe. You can wipe corporate email and apps without wiping personal photos. You also put BYOD devices on a separate VLAN with limited access.

### Security Zones and Isolation

Security Zones are logical groupings with different trust levels. Example: Internet zone, DMZ zone, Internal zone, Server zone, Management zone. Traffic between zones must go through a firewall.

Isolation means a device in one zone cannot directly talk to a device in another zone unless explicitly allowed.

This is why segmentation enforcement matters for IAM. If a contractor laptop is compromised in Guest zone, isolation prevents it from reaching the Server zone. The blast radius is limited.

**V9 additions in Segmentation Enforcement:** V9 segmentation also includes **IIoT, Industrial Internet of Things,** **ICS, Industrial Control Systems,** and **OT, Operational Technology,** alongside IoT, SCADA, Guest, and BYOD. OT is the tech that runs factories and plants. It must be isolated from IT, because an OT failure is not just data loss, it is physical.

**Exam tip:** If a question says separate network for visitors with only internet, it is Guest Network. If it says separate network for personal devices, it is BYOD. If it says limit what devices can talk to each other, it is Segmentation.

**Real example:** An IoT camera is compromised. It is in the IoT VLAN, isolated. It cannot reach the domain controller, cannot reach Finance servers, and cannot spread. The security team isolates it, patches it, and puts it back. That is Segmentation Enforcement plus Isolation.

## Security Rules

**Exam:** Network Security, 14 percent

**Why it matters for IAM:** Authorization also exists in the network.

### Access Control Lists

ACLs allow or disallow traffic based on source, destination, port, protocol, time, and more.

Example: Allow Finance VLAN to reach Finance Server on port 443. Deny Guest VLAN to reach Finance Server on any port. Allow all to reach DNS on port 53.

ACLs can be found on routers, firewalls, operating systems, and anything that needs to make a decision about traffic.

**Exam tip:** If a question says list of allowed and denied traffic based on IP and port, it is ACL.

### Firewall Rules

Firewall Rules are ACLs with more context: Application, user, time, and threat intelligence.

A firewall rule says: If source is Engineering, destination is Internet, application is web, time is work hours, then allow, log, and inspect for malware.

Firewalls also have a default rule: Deny all, then allow specific. That is Least Privilege for the network.

### Security Zones

Security Zones define trust. Traffic from a lower trust zone to a higher trust zone is more restricted than traffic inside the same zone.

Example: Traffic from Internet to DMZ is allowed on 443 only. Traffic from DMZ to Internal is denied by default. Traffic from Internal to Internet is allowed but inspected.

### Content Filtering and Screened Subnets

Content Filtering blocks categories: Malware, phishing, gambling, social media, etc. It is not just about security, it is about policy.

Screened Subnet, or DMZ, is a subnet between the internet and the internal network. Public-facing servers live there, like web and email. If a DMZ server is compromised, the attacker is still not inside the internal network. They must go through another firewall.

**Real example:** A user tries to reach a known phishing site. The firewall checks content filtering, sees it is in the phishing category, blocks it, and logs it. The user gets a block page. That is Security Rules plus Content Filtering plus IAM awareness.

---

## ATTACKS EVERY IAM ANALYST SHOULD KNOW

## ARP and DNS Poisoning

**Exam:** Network Security, 14 percent, plus Network Troubleshooting, 24 percent

**Why it matters for IAM:** It can redirect users to fake authentication pages.

[Attacks - ARP and DNS Poisoning, Rogue Services, Social Engineering](/images/blog/network-plus-through-eyes-iam-analyst/attacks.webp)

### Spoofing and On-Path Attacks

Spoofing is when one person or device pretends to be another person or device. A fake web server is a spoofed web server. A fake DNS server is spoofing the DNS server. A fake email from a person is email spoofing.

Spoofing is commonly used for On-Path Attacks, where an attacker sits in the middle of a conversation and can monitor or change its contents. The user thinks they are talking to the real server, but they are talking to the attacker.

### DNS Poisoning

DNS Poisoning means the attacker corrupts the DNS cache so that a name resolves to the wrong IP. The user types login dot company dot com, but DNS returns the attacker IP, not the real IP. The user sees a fake login page that looks real, types their password, and the attacker steals it.

Defenses: DNSSEC, DNS over HTTPS and TLS, DNS filtering, and monitoring for unexpected DNS changes.

### ARP Poisoning

ARP, or Address Resolution Protocol, maps IP addresses to MAC addresses on a local network. ARP Poisoning means the attacker sends fake ARP replies, telling other devices: I am the gateway, send your traffic to me.

Now the attacker is in the middle. They can see traffic, steal credentials, or change traffic.

Defenses: Dynamic ARP Inspection, DHCP Snooping, and port security on switches.

**Exam tip:** If a question says DNS cache corrupted to redirect to fake site, it is DNS Poisoning. If it says fake ARP replies to become the gateway, it is ARP Poisoning. If it says attacker in the middle, it is On-Path.

**V9 additions in Attacks:** **DoS, Denial of Service,** is one attacker floods a server so it cannot respond. **DDoS, Distributed Denial of Service,** is many attackers or a botnet floods a server. If SSO is down for everyone, check for DDoS. **VLAN Hopping** is an attacker in one VLAN tricks a switch into sending traffic to another VLAN via double tagging or spoofing a trunk. Defenses: Disable auto-trunking, set native VLAN to unused. **MAC Flooding** is an attacker floods a switch with many fake MAC addresses, filling its MAC table, forcing it to flood all traffic like a hub, so the attacker can sniff. Defenses: Port security, limit MACs per port, 802.1X.

**Real example:** An employee on public Wi-Fi types the company login URL. DNS is poisoned, so she goes to a fake site. The fake site looks perfect. She types her password. The attacker captures it and tries to log in to the real site. If MFA is enabled, the attacker fails, because they do not have the second factor. That is why MFA matters even when DNS is poisoned.

## Rogue Services

**Exam:** Network Security, 14 percent

**Why it matters for IAM:** They seek to steal credentials and sessions.

### Rogue DHCP

We are accustomed to connecting to a network and receiving IP, subnet mask, gateway, and DNS from DHCP. There is no security built into DHCP. A DHCP request can be responded to by any device, whether legitimate or illegitimate.

A rogue DHCP server can hand out wrong IPs, wrong gateway, wrong DNS, causing duplicate IPs, invalid IPs, or no internet. It can also point users to a malicious gateway to intercept traffic.

Defenses: DHCP Snooping on switches, which only allows DHCP responses from trusted ports. Port security to limit MAC addresses.

### Rogue Access Points

A Rogue Access Point is an unauthorized Wi-Fi access point plugged into the network. It can be a personal hotspot, a cheap router, or an attacker device.

It creates an unmonitored entry point into the network. Users connect to it, thinking it is legitimate, and their traffic is exposed.

### Evil Twins

An Evil Twin is a fake access point that mimics a legitimate one. It broadcasts the same SSID, like Free Airport Wi-Fi or Company Wi-Fi. Users connect to it, thinking it is real, and the attacker captures their traffic.

Defenses: Wireless Intrusion Detection, 802.1X authentication for Wi-Fi, and user training to not connect to unknown Wi-Fi.

**Exam tip:** If a question says fake DHCP server handing out wrong IPs, it is Rogue DHCP. If it says fake Wi-Fi that mimics a real one, it is Evil Twin. If it says unauthorized AP plugged into the network, it is Rogue AP.

**Real example:** An attacker sets up an Evil Twin named Company Guest in the lobby. An employee connects, thinking it is the real guest network. The attacker sees the employee browsing, captures session cookies, and tries to reuse them. If the site uses HTTPS and MFA, the attacker fails. That is Rogue Services plus Social Engineering plus MFA.

## Social Engineering

**Exam:** Network Security, 14 percent

**Why it matters for IAM:** Most IAM attacks start here.

### Phishing

Phishing is social engineering with spoofing. Someone pretends to be someone else in hopes they can convince you to give up personal information.

You can often check the URL in an email to see if it is really coming from the domain you think it should be from. There is usually something off with graphics, spelling, or grammar.

Example: An email that looks like it is from a cloud provider, with a link to a fake login page that looks very much like the real provider page. If you click and log in, you give your credentials to the attacker.

**Exam tip:** If a question says email pretending to be someone else to steal credentials, it is Phishing.

### Tailgating and Piggybacking

Tailgating means following someone through a secure door without badging in yourself. The attacker waits for an employee to badge in, then walks in behind them before the door closes.

Piggybacking is similar, but the employee knowingly lets the attacker in, like holding the door for someone who says they forgot their badge.

Defenses: Mantraps, turnstiles, security awareness, and a culture where it is okay to ask, Can I see your badge.

### Shoulder Surfing and Credential Theft

Shoulder Surfing means looking over someone shoulder to see their password, PIN, or MFA code. It can happen in a coffee shop, on a plane, or in an office.

Credential Theft is the result: The attacker gets a password, a token, a session, or a badge, and uses it to get in.

Other social engineering methods in Network+ include Dumpster Diving, looking through trash for passwords or documents, and Vishing, voice phishing over the phone.

**Real example:** An attacker calls the help desk, pretends to be a new hire, says they forgot their password, and asks for a reset. The help desk does not verify identity, resets the password, and the attacker gets in. That is Social Engineering plus Credential Theft plus a failure of verification. That is why help desk must verify identity before any reset.

---

## OPERATIONS

## Logs and Monitoring

**Exam:** Network Operations, 19 percent, plus Network Troubleshooting, 24 percent

**Why it matters for IAM:** Every identity investigation ends in the logs.

[Operations and Automation - Logs, Documentation, Life Cycle, Infrastructure as Code](/images/blog/network-plus-through-eyes-iam-analyst/operations-automation.webp)

### Syslog

Syslog is a standard for sending log messages from devices to a central server. Routers, switches, firewalls, and servers all send Syslog messages.

A Syslog message includes: Timestamp, severity, facility, source, and message. Severity goes from Emergency to Debug. You can filter by severity to find critical issues.

### SIEM

SIEM, or Security Information and Event Management, collects logs from many sources, correlates them, and alerts on suspicious patterns.

Example: A user logs in from Omaha, then five minutes later logs in from Australia. SIEM correlates those two logs and alerts: Impossible travel. That is an IAM alert that comes from network logs.

### Flow Analysis

Flow Analysis, like NetFlow, is a summary of traffic flows: Source, destination, ports, bytes, duration. It does not show the full packet, just the summary.

Flow analysis is useful to see: Who talked to whom, when, on what port, for how long. If a device suddenly starts talking to a suspicious IP, flow analysis shows it.

### Monitoring and Audit Trails

Monitoring means watching the network 24 hours a day, 7 days a week, to make sure devices stay up and to see if people can authenticate properly, if there are security concerns, or how much CPU or network is used.

Audit Trails are the logs that prove what happened, who did it, and when. For IAM, audit trails are: Sign-in logs, MFA logs, provisioning logs, privilege use logs, and firewall logs. You preserve them, you do not delete them.

**V9 additions in Logs and Monitoring:** **Packet Capture** is full packets, not just summary. Use Wireshark. **Baseline Metrics** are normal performance metrics. You need a baseline to know what abnormal looks like. **Port Mirroring** copies traffic from one port to another for monitoring. **Log Aggregation** collects logs from all devices into one place, like SIEM. **API Integration** pulls monitoring data via APIs to dashboards. **V9 media context:** Wireless is 802.11 Wi-Fi, cellular, satellite. Wired is fiber, coaxial, DAC. Fiber is fast long distance, DAC is short data center. Connectors: SC is fiber square, LC is fiber latch, ST is fiber bayonet, MPO is multi-fiber, RJ11 is telephone, RJ45 is Ethernet, F-type is coaxial screw, BNC is coaxial bayonet.

**Exam tip:** If a question says central log collection and correlation, it is SIEM. If it says summary of traffic flows, it is NetFlow or Flow Analysis. If it says device sends logs to a central server, it is Syslog.

**Real example:** A user reports a suspicious MFA push they did not request. You check SIEM: The login came from a new IP, with a new device, at 3 AM. You check firewall logs: The IP is in a known bad range. You disable the account, revoke sessions, and document everything. That is Logs plus Monitoring plus SIEM plus IAM.

## Network Documentation

**Exam:** Network Operations, 19 percent

**Why it matters for IAM:** You cannot protect resources you do not know about.

### Asset Inventory

Asset Inventory is a list of all devices, systems, and apps in the organization: Laptops, servers, switches, routers, printers, cameras, and cloud resources.

For IAM, asset inventory is gold. When a user leaves, you can query inventory and find every asset they owned, every app they had, every group they were in.

### Network Maps

Network Maps show how devices connect. There are two types:

- **Physical Network Map:** Shows physical layout, cabling, equipment, and ports. If you go into the room, you can track a cable to equipment using this map.
- **Logical Network Map:** Shows IP addresses, subnets, VLANs, and logical connections. It does not show cables, it shows how traffic flows.

You can create maps with tools like Visio, and many others. You can also create them automatically with network discovery tools.

### Site Surveys

Site Surveys are assessments of a physical site: Where are the access points, where is the cabling, where are the dead zones, where is the interference.

For Wi-Fi, a site survey tells you where to place APs so users get coverage and attackers do not get signal outside the building.

**V9 additions in Network Documentation:** **Rack Diagrams** show rack layout, **Cable Maps** show cable runs, **IPAM, IP Address Management,** manages IP allocation, **SLA, Service Level Agreement,** defines expected service levels, **Wireless Surveys** show coverage and dead zones. **V9 physical installations context:** Installation Implications are rack space, cable length, airflow, access control. Power Considerations include PoE budget. Environmental Factors include temperature, humidity, dust, vibration. Hot and cold aisles manage airflow.

**Life Cycle Management, mentioned here, not as its own chapter:** In A+, life cycle made sense as IAM because onboarding, offboarding, change management, and asset lifecycle are direct IAM tasks. In Network+, it becomes Network Operations if you give it a full chapter. So here it is, where it belongs: inside Documentation. Life Cycle means from acquisition to disposal: Buy, deploy, use, maintain, retire, wipe, dispose. EOL is no new features, EOS is no patches. When a product hits EOS, you must replace it, because you will get no patches. Decommissioning means retire properly: Remove it from the network, wipe its data, revoke its certificates, remove its DNS entries, remove its firewall rules, and document it. If you do not decommission properly, you leave orphaned accounts, firewall rules, and DNS entries that attackers can use. Change Management is request tracking: Every change has a request with who, what, why, risk, and approval. Configuration Management is Production, Backup, and Baseline: Production is live, Backup is copy for restore, Baseline is standard approved config. Disaster Recovery in one line: RPO is how much data you can lose, RTO is how long you can be down. Cold Site is facilities only, Warm is facilities plus equipment, Hot is fully operational. For IAM, think of it as JML for devices: Joiner is provisioned and enrolled, Mover gets new VLAN and policies, Leaver is wiped and revoked. That is Life Cycle as documentation and governance, not as Network Operations.

**Real example:** A new branch opens. You create a physical map with switch locations and cable runs, a logical map with VLANs and subnets, and an asset inventory with all devices. When a user in that branch reports no network, you check the maps and inventory and find the switch port is in the wrong VLAN. You fix it. That is Network Documentation plus Troubleshooting plus IAM.

## AUTOMATION

## Infrastructure as Code

**Exam:** Networking Concepts, 23 percent, plus Network Operations, 19 percent

**Why it matters for IAM:** Automation of infrastructure and identity at scale.

### What Infrastructure as Code Is

Infrastructure as Code, or IaC, is a concept where you describe networking technology as code. You build a configuration file that accurately describes everything in your infrastructure. Every server, network device, firewall, switch, router, and application can be configured as code.

Instead of manually building, installing, and configuring all devices, you do that work inside code and then tell the cloud to build out all systems to your specification. You can even use this to create versions. You build a configuration, deploy it, make minor changes, redeploy, and all changes take effect.

This also means if you need to build a test environment that looks like production, you can deploy the same code and get the same infrastructure.

### Playbooks

Playbooks are step-by-step automation scripts that describe how to configure a system. In Ansible, a playbook is a YAML file that says: Install this, configure that, start this service.

Example: A playbook for a new switch: Set hostname, set VLANs, set trunk ports, set SNMP, set Syslog, save config. You run the playbook on 50 switches, and they all get the same config.

### Automation and Source Control

Automation means turning a manual process into a script or workflow. Source Control means storing that code in a system like Git, with versions, approvals, and audit trails.

If you change a firewall rule manually, no one knows who changed it or why. If you change it in code, commit it to Git, get approval, and deploy it, you have an audit trail.

**IAM Analyst view:** If you do everything manually, you will always be behind. If you automate Joiner-Mover-Leaver, you will be ahead, and you will have audit evidence for every action. IaC is the same idea for infrastructure: Define once, deploy many times, audit everything.

### Repeatable Deployments

Repeatable Deployments means you can deploy the same infrastructure over and over, with the same result, without manual errors.

In IAM, repeatable deployments are: New hire gets the same groups, same apps, same MFA enrollment, every time. In networking, repeatable deployments are: New branch gets the same VLANs, same firewall rules, same DHCP scope, every time.

**V9 cloud context in Infrastructure as Code:** **NFV, Network Function Virtualization,** runs network functions like firewalls as software. **VPC, Virtual Private Cloud,** is an isolated network in public cloud. **Network Security Groups** are cloud firewall rules. **Cloud Gateways** connect VPC to internet or on-premises. Deployment: Public, Private, Hybrid. Service: SaaS is ready software, PaaS is platform, IaaS is infrastructure.

**Exam tip:** If a question says describe infrastructure as code, it is IaC. If it says step-by-step automation script, it is Playbook. If it says version control for infrastructure, it is Source Control.

**Real example:** Your company opens a new branch every month. Instead of configuring each branch manually, you have an IaC template: VLANs, DHCP, DNS, VPN, firewall rules, and IAM groups. You deploy the template, the branch is ready in an hour, with the same security as every other branch. That is IaC plus Automation plus Repeatable Deployments plus IAM.

---


## What an IAM Analyst Actually Does With All This

Theory is nice. Here is what a week in IAM looks like when you start from Network+:

**Monday:** Help desk tickets. Password resets, unlocks, access requests. You check Active Directory, check group membership, check DNS, and check if the device got a proper IP from DHCP.

**Tuesday:** Joiner automation. 8 new hires from HR auto-provisioned, with correct VLAN, groups, and MFA enrollment. You verify each one.

**Wednesday:** Troubleshoot SSO. A new app fails because DNS CNAME is wrong. You check DNS, fix the CNAME, test SSO, and document.

**Thursday:** Device compliance. You check for rogue APs, check for non-compliant devices, block them with Conditional Access, and help users enroll.

**Friday:** Offboarding. 2 leavers deprovisioned, sessions revoked, devices wiped, firewall rules cleaned, audit log exported. You update the Risk Register and close tickets.

That is Network+ in real life: DNS, Authentication, Zero Trust, VLANs, VPNs, DHCP, Remote Access, Security, Segmentation, Attacks, Logs, Documentation, and Automation, every day, all feeding IAM.

If you want to break into IAM, do not just memorize ports. Learn to explain why each control exists and what happens if you skip it. That is what interviewers and auditors want to hear.


**The central message:**

Security+ is IAM Concepts. A+ is IAM Operations. Network+ is IAM Infrastructure.

You do not need to be a Network Engineer to be a great IAM Analyst. You need to understand the infrastructure that identity lives on top of. When DNS fails, identity fails. When segmentation fails, access fails. When logs are missing, you cannot prove what happened. That is Network+ through the eyes of an IAM Analyst.
## IAM Recruiter Ranking: What Matters Most

If you are a recruiter reading this, or an IAM Analyst trying to prioritize, this is how the 16 sections rank in real IAM hiring. This is not CompTIA order. This is IAM order.

### Tier 1: If you do not know these, you cannot do IAM

- **DNS**
- **Authentication**
- **Zero Trust**

DNS is name resolution. Authentication is proving who you are. Zero Trust is never trust, always verify. If any of these fail, identity fails. These are non-negotiable.

### Tier 2: You will use these every week

- **VLANs and Trunking**
- **VPNs**
- **Remote Access**
- **PKI and Security Concepts**

VLANs are segmentation. VPNs are secure remote connectivity. Remote Access is how admins and users get in. PKI and Security Concepts are certificates, trust, and encryption. This is the infrastructure that makes Zero Trust real.

### Tier 3: This is how you prove and protect

- **Logs and Monitoring**
- **Segmentation Enforcement**

Logs are audit trails. Segmentation is blast radius. If you cannot log it, you cannot prove it. If you cannot segment it, one breach becomes everything.

### Tier 4: You need to know these, but they are not the core

- **DHCP**
- **Rogue Services**
- **ARP and DNS Poisoning**
- **Social Engineering**
- **Infrastructure as Code**

DHCP is how devices get IPs. Rogue Services, ARP and DNS Poisoning, and Social Engineering are the attacks you must recognize. Infrastructure as Code is how you scale and repeat. Important, but they support Tier 1 to Tier 3, they do not replace them.

**Recruiter takeaway:** If a candidate can explain DNS, Authentication, and Zero Trust clearly, and can walk you through VLANs, VPNs, Remote Access, and PKI, they already understand IAM Infrastructure. The rest is depth.

---

## Network+ V9 Exam Cheat Sheet: IAM by Exam Domain

Use this to review before the exam. V9 weights are Networking Concepts 23 percent, Network Implementation 20 percent, Network Operations 19 percent, Network Security 14 percent, Network Troubleshooting 24 percent. Only your 16 IAM sections. IPv4 and Life Cycle are not separate entries. IPv4 lives inside DNS and VLANs and Trunking. Life Cycle lives inside Network Documentation.

**Networking Concepts, 23 percent**
- **DNS =** Name to IP. A is IPv4, AAAA is IPv6, CNAME is alias, MX is mail, TXT is verification. SPF is who can send, DKIM is did it change, DMARC is what to do if it fails. If DNS fails, IAM fails. IPv4 in one line: Private IPs are RFC1918, 10, 172 dot 16 to 172 dot 31, 192 dot 168. NAT converts private to public. APIPA 169 dot 254 means no DHCP.
- **Zero Trust =** Never trust, always verify. Policy-Based Authentication, Least Privilege, SASE, Identity-Centric.
- **Infrastructure as Code =** Describe infrastructure as code, playbooks, source control, repeatable deployments. V9 cloud context: NFV is network as software, VPC is private cloud network, Security Groups are cloud firewall, Gateway connects. SaaS is ready software, PaaS is platform, IaaS is infrastructure. Deployment: Public, Private, Hybrid.

**Network Implementation, 20 percent**
- **VLANs and Trunking =** Separate broadcast domains on one switch. Trunk carries many VLANs with 802.1Q tagging. Access port is one VLAN. IPv4 in VLANs: Each VLAN gets its own subnet. VLSM and CIDR let you use variable sizes. Traffic: Unicast is one to one, Multicast is one to many, Anycast is one to nearest, Broadcast is one to all. V9 switching: STP prevents loops, MTU is 1500, Jumbo Frames are 9000, Interface Config is speed, duplex, VLAN.
- **VPNs =** Client-to-Site is one device to office, Site-to-Site is office to office. Full Tunnel is all traffic through VPN, Split Tunnel is only corporate traffic.
- **DHCP =** Discover, Offer, Request, ACK. Reservation is same IP for same MAC. APIPA means no DHCP server.
- **Remote Access =** SSH is encrypted on 22, Telnet is unencrypted on 23. Jump Box is the only way in. Out-of-Band is separate management network. V9 access also includes GUI and Console. V9 routing: Static is manual, Dynamic is automatic. BGP is between autonomous systems, OSPF is within and shortest path, EIGRP is Cisco internal. NAT is private to public, PAT is many to one public via ports, FHRP is virtual gateway, VIP is virtual IP, Subinterfaces are logical interfaces for VLANs. V9 wireless: Channels 1, 6, 11 in 2.4 GHz are non-overlapping. 2.4 is long range slow, 5 is fast short, 6 is fastest. SSID is Wi-Fi name. WPA3 is strongest. 802.1X is enterprise auth with RADIUS.

**Network Operations, 19 percent**
- **Logs and Monitoring =** Syslog sends logs to central server, SIEM correlates logs, NetFlow is flow summary, Packet Capture is full packets, Baseline Metrics are normal, Port Mirroring copies traffic for monitoring, Log Aggregation collects logs, API Integration pulls monitoring data.
- **Network Documentation =** Physical map shows cables, Logical map shows IPs and VLANs. Rack Diagram shows rack, Cable Map shows cables, IPAM manages IPs, SLA is service agreement, Wireless Survey shows coverage. Asset Inventory is list of everything. Life Cycle inside Documentation: EOL is no new features, EOS is no patches. Decommission means wipe, revoke, remove DNS and firewall, document. Change Management is request tracking. Config Management is Production, Backup, Baseline. Disaster Recovery: RPO is how much data can you lose, RTO is how long can you be down. Cold is facilities only, Warm is facilities plus equipment, Hot is fully operational. Active-Active is both active, Active-Passive is one active one standby. Network Services: DHCP, SLAAC is IPv6 auto, DNS, NTP syncs time, PTP is precise time, NTS is secure NTP. If time is off, Kerberos and TOTP fail.

**Network Security, 14 percent**
- **Security Concepts =** CIA Triad, PKI, Certificates, CA. Root to Intermediate to Leaf. CRL and OCSP check revocation. Encryption is data in transit and at rest. Terminology: Risk is possibility, Vulnerability is weakness, Exploit uses vulnerability, Threat is attacker. Physical Security: Cameras and Locks. Deception: Honeypot is fake system, Honeynet is fake network. Audits: Data Locality is data must stay in region, PCI DSS is card data, GDPR is EU privacy. Device Hardening removes unnecessary services. Key Management secures keys. NAC checks device and identity.
- **Authentication =** AAA is Identification, Authentication, Authorization, Accounting. LDAP is 389, LDAPS is 636, RADIUS is 1812 and 1813, TACACS+ is TCP device admin, SAML is federation, SSO is log in once. RBAC is role-based, Geofencing is location-based, Time-Based is TOTP. Ports V9: FTP 21, SSH and SFTP 22, Telnet 23, SMTP 25, DNS 53, DHCP 67 and 68, HTTP 80, Kerberos 88, LDAP 389, HTTPS 443, LDAPS 636, RADIUS 1812 and 1813, SIP 5060 and 5061, SMB 445, RDP 3389.
- **Segmentation Enforcement =** Guest, BYOD, IoT, IIoT, SCADA, ICS, OT, Security Zones, Isolation. Limit blast radius.
- **Security Rules =** ACLs, Firewall Rules, Deny all then allow specific. DMZ is screened subnet. URL and Content Filtering blocks categories.
- **ARP and DNS Poisoning =** DNS Poisoning is fake DNS cache, ARP Poisoning is fake ARP to become gateway. V9 attacks in same family: DoS is one attacker floods, DDoS is many flood. VLAN Hopping bypasses VLANs via tagging. MAC Flooding fills MAC table to force flooding.
- **Rogue Services =** Rogue DHCP is fake server, Evil Twin is fake Wi-Fi. Rogue AP is unauthorized AP.
- **Social Engineering =** Phishing is fake email to steal credentials. Dumpster Diving is trash, Shoulder Surfing is looking over shoulder, Tailgating is following through door.

**Network Troubleshooting, 24 percent**
- **Troubleshooting =** Methodology: Identify Problem, Establish Theory, Test Theory, Plan and Implement Solution, Verify Functionality, Document Findings. In order. Cabling: Incorrect Type, Signal Degradation, Improper Termination, TX and RX Transposed. Interface: Increasing Counters, Port Status. Hardware: PoE, Transceiver Mismatch, Signal Strength. Services Issues: STP, VLAN Assignment, ACLs, Routing Table, Default Routes, Address Pool Exhaustion, Incorrect Gateway, IP, Subnet Mask. Performance: Congestion, Latency, Packet Loss, Wireless Interference. Tools: Protocol Analyzer captures packets, Command Line Tools are ping traceroute dig nslookup, Cable Tester tests continuity, Wi-Fi Analyzer shows channels.

**Remember:**

**Identity lives on top of the network. Before a user can authenticate, authorize, or access a resource, the network must provide connectivity, name resolution, segmentation, trust, and visibility.**

**Identity = User + Device + Access + Audit**

## Appendix: Complete Network+ V9 Map - All Domains and Subtopics from CompTIA

This is the official V9 overview, in plain English, so you can see where every IAM topic sits and what else the exam covers around it. V9 weights are 23, 20, 19, 14, 24. This appendix now includes the full V9 summary you provided, not just the IAM slice.

### Networking Concepts, 23 percent

- **OSI model layers:** Physical, Data Link, Network, Transport, Session, Presentation, Application.
- **Networking appliances:** Routers, Switches, Firewalls, IDS and IPS, Load Balancers, Proxies, NAS, SAN, and Wireless Devices.
- **Cloud concepts:** NFV, VPC, Network Security Groups, Cloud Gateways, Deployment Models (Public, Private, Hybrid), Service Models (SaaS, IaaS, PaaS).
- **Ports and protocols:** FTP, SFTP, SSH, Telnet, SMTP, DNS, DHCP, HTTP, HTTPS, SNMP, LDAP, RDP, SIP.
- **Traffic types:** Unicast, Multicast, Anycast, Broadcast.
- **Transmission media:** Wireless (802.11, Cellular, Satellite), Wired (Fiber, Coaxial, DAC).
- **Transceivers and connectors:** SC, LC, ST, MPO, RJ11, RJ45, F-type, BNC.
- **Network topologies:** Mesh, Hybrid, Star and Hub and Spoke, Spine and Leaf, Point-to-Point, Three-Tier, and Collapsed Core.
- **IPv4 addressing:** Public vs Private, APIPA, RFC1918, Loopback, Subnetting (VLSM, CIDR), and Address Classes (A, B, C, D, E).

**IAM connection:** Networking Concepts is where identity lives. If you do not understand OSI, appliances, cloud, ports, and topologies, you cannot troubleshoot SSO or federation.

### Network Implementation, 20 percent

- **Routing technologies:** Static and Dynamic Routing (BGP, EIGRP, OSPF), Route Selection, NAT, PAT, FHRP, VIP, and Subinterfaces.
- **Switching technologies:** VLANs, Interface Configuration, Spanning Tree, MTU, and Jumbo Frames.
- **Wireless devices:** Channels, Frequency Options, SSID, Network Types, Encryption, Guest Networks, Authentication, Antennas, and Access Points.
- **Physical installations:** Installation Implications, Power Considerations, and Environmental Factors.

**IAM connection:** Implementation is where you build the network that identity runs on. Routing, switching, wireless, and physical installs are not just network topics. They are access topics.

### Network Operations, 19 percent

- **Documentation:** Physical vs Logical Diagrams, Rack Diagrams, Cable Maps, Network Diagrams, Asset Inventory, IPAM, SLA, and Wireless Surveys.
- **Life-cycle management:** EOL, EOS, Software Management, and Decommissioning.
- **Change management:** Request Process Tracking.
- **Configuration management:** Production, Backup, Baseline Configurations.
- **Network monitoring:** SNMP, Flow Data, Packet Capture, Baseline Metrics, Log Aggregation, API Integration, and Port Mirroring.
- **Disaster recovery:** RPO, RTO, MTTR, MTBF, Cold, Warm, and Hot Sites, Active-Active and Passive, and Testing.
- **Network services:** DHCP, SLAAC, DNS, NTP, PTP, and NTS.
- **Access and management:** VPNs, SSH, GUI, API, and Console.

**IAM connection:** Operations is governance. Logs, documentation, lifecycle, change, config, monitoring, disaster recovery, and network services are all here. This is the part of IAM that auditors check first.

### Network Security, 14 percent

- **Logical security:** Encryption (Data in Transit and Rest), PKI, IAM, MFA, SSO, RADIUS, LDAP, SAML, TACACS+, Time-Based Authentication, Authorization, Least Privilege, Role-Based Access Control, and Geofencing.
- **Physical security:** Cameras and Locks.
- **Deception technologies:** Honeypot and Honeynet.
- **Security terminology:** Risk, Vulnerability, Exploit, Threat, and CIA Triad.
- **Audits and compliance:** Data Locality, PCI DSS, and GDPR.
- **Network segmentation:** IoT, IIoT, SCADA, ICS, OT, Guest, and BYOD.
- **Types of attacks:** DoS and DDoS, VLAN Hopping, MAC Flooding, ARP Poisoning and Spoofing, DNS Poisoning and Spoofing, Rogue Devices and Services, Evil Twin, On-Path Attack, and Social Engineering (Phishing, Dumpster Diving, Shoulder Surfing, Tailgating).
- **Security features and defense:** Device Hardening, NAC, Key Management, ACL, URL and Content Filtering, Trusted vs Untrusted Zones, and Screened Subnet.

**IAM connection:** Network Security is the IAM domain in Network+. Authentication, PKI, segmentation, and attacks all live here.

### Network Troubleshooting, 24 percent

- **Troubleshooting methodology:** Identifying the Problem, Establishing a Theory, Testing, Planning, and Implementing a Solution, Verifying Functionality, and Documenting Findings.
- **Cabling and physical interface issues:** Cable Issues (Incorrect Type, Signal Degradation, Improper Termination, TX and RX Transposed), Interface Issues (Increasing Counters, Port Status), and Hardware Issues (PoE, Transceiver Mismatch, Signal Strength).
- **Network services issues:** Switching Issues (STP, VLAN Assignment, ACLs), Routing Issues (Routing Table and Default Routes), Address Pool Exhaustion, and Incorrect Gateway, IP, and Subnet Mask.
- **Performance issues:** Congestion, Latency, Packet Loss, and Wireless Interference.
- **Tools and protocols:** Protocol Analyzers, Command Line Tools, Cable Testers, and Wi-Fi Analyzers.

**IAM connection:** Troubleshooting is the daily IAM skill. Is it DNS, is it DHCP, is it authentication, is it permissions. You learn to isolate, test, and fix. V9 makes Troubleshooting a full domain because it is the job.

## What Is Next?

### Next in This Series - Network+ Through the Eyes of an IAM Analyst

This was the map. Next, we go deep:

- **DNS for IAM: Why SSO Fails When DNS Fails** - with real CNAME, SPF, DKIM, and DMARC examples
- **Authentication Protocols Explained Like an IAM Analyst** - LDAP, RADIUS, SAML, and Kerberos with labs
- **Zero Trust in Real Life: Conditional Access and SASE**
- **VLANs and Segmentation: How to Stop Lateral Movement**
- **VPNs and Remote Access: Secure Administration at Scale**
- **DHCP and IPv4: Troubleshooting Identity Connectivity**
- **PKI and Certificates: Trust Chains Finally Clear**

Which one do you want next? Drop a comment or message me, and if you are studying for Network+, save this post and use the cheat sheet above for your last review.

### Next Series - Security+ V7 Through the Eyes of an IAM Analyst

Same format, same idea, but for **CompTIA Security+ V7**.

Have you ever wondered what Security+ concepts an IAM Analyst actually uses every day? From CIA Triad and AAA to Zero Trust, SAML, SSO, RBAC, PKI, Certificates, Hashing, Phishing, and Compliance, this series explains every Security+ concept that matters for IAM, with real examples from Entra ID, Okta, and SailPoint.

Already published: Security+ V7 Through the Eyes of an IAM Analyst - The Complete Map.

### Next Series - A+ Core 1 and 2 Through the Eyes of an IAM Analyst

Same format, same idea, but for **CompTIA A+**.

Have you ever wondered what A+ concepts an IAM Analyst actually uses every day? From Active Directory and Group Policy to MDM, DNS, Scripting, and Change Management, this series explains every A+ concept that matters for IAM, with real examples from Active Directory, Entra ID, and Okta.

Already published: A+ Core 1 and 2 Through the Eyes of an IAM Analyst - The Complete Map.

## About This Series

This guide is part of a broader initiative to map popular IT and cybersecurity certifications to real-world Identity and Access Management work.

Current guides:

- Security+ V7 Through the Eyes of an IAM Analyst
- A+ Core 1 and 2 Through the Eyes of an IAM Analyst
- Network+ Through the Eyes of an IAM Analyst

## Conclusion: Network+ Through an IAM Lens

Network+ is often seen as a networking certification, but from an IAM perspective it teaches many of the foundational technologies that identity professionals use every day.

DNS, authentication, Zero Trust, VLANs, VPNs, DHCP, remote access, PKI, segmentation, security rules, attacks, logs, documentation, and automation all appear throughout the certification. IPv4 shows up inside DNS and VLANs. Life Cycle shows up inside Documentation. That is intentional. This is IAM Infrastructure, not Network Engineering.

Before someone becomes an IAM Analyst, Identity Engineer, or IAM Administrator, they often spend time supporting exactly these technologies in help desk, network administration, system administration, or security operations roles.

Understanding Network+ through an IAM lens helps connect everyday network operations with the identity platforms that power modern organizations.

IAM is not just about locking doors. It is about knowing who has the keys, why they have them, and proving it later. Once you see it that way, Network+ gets a lot more interesting, and IAM gets a lot clearer.

---

*Want to practice? Pick one app you use every day and ask: How do I authenticate? What authorizes me? Who reviews my access? If you can answer those three, you already think like an IAM Analyst.*


**Identity lives on top of the network.**

**Before a user can authenticate, authorize, or access a resource, the network must provide connectivity, name resolution, segmentation, trust, and visibility.**

Security+ teaches you what identity is.

A+ teaches you how identity is operated.

Network+ teaches you what identity depends on.

Learn all three and you stop seeing IAM as accounts and passwords.

You start seeing it as an ecosystem of trust.
