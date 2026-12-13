---
title: 'CERT-In Log Retention: What the 180-Day Rule Means for IT Teams'
seoTitle: 'CERT-In 180-Day Log Retention Explained for IT Teams | SellNexx'
description: 'CERT-In directions explained for IT teams: keep logs of all ICT systems for a rolling 180 days in India, report incidents within 6 hours, sync clocks, and how to prepare.'
excerpt: 'Since 2022, organizations in India must keep logs of all their ICT systems for a rolling 180 days and report listed incidents within six hours. Here is what that means in practice.'
date: 2026-12-13T04:00:00Z
author: 'SellNexx Team'
category: 'Compliance & Privacy'
product: 'guardnexx'
image: '/images/blog/cert-in-log-retention-1600.webp'
imageAlt: 'Illustration of the CERT-In directions for IT teams: a rolling 180-day log retention window stored within India, a 6-hour incident reporting clock, and clocks synchronised to an NTP time source.'
ogImage: '/og/blog-cert-in-log-retention.png'
keywords:
  - CERT-In log retention
  - CERT-In 180 days logs
  - CERT-In directions 2022
  - CERT-In 6 hour incident reporting
  - log retention India
  - cyber incident reporting India
  - NTP time synchronisation CERT-In
takeaways:
  - 'CERT-In''s directions of 28 April 2022 require service providers, intermediaries, data centres, body corporate and Government organisations to keep logs of all their ICT systems for a rolling 180 days, within Indian jurisdiction.'
  - 'Listed cyber incidents, including unauthorised access, data breaches and ransomware, must be reported to CERT-In within 6 hours of noticing them.'
  - 'ICT system clocks must be synchronised to NIC or NPL NTP servers, or a source traceable to them, so logs from different systems line up.'
  - 'Treat 180 days as a floor. Logs must be kept securely, and other obligations such as the DPDP Rules can require longer retention.'
faq:
  - q: 'What are the CERT-In log retention requirements?'
    a: 'Under the CERT-In directions issued on 28 April 2022, covered entities must enable logs of all their ICT systems, maintain them securely for a rolling period of 180 days, keep them within Indian jurisdiction, and provide them to CERT-In when reporting an incident or when directed.'
  - q: 'Who do the CERT-In directions apply to?'
    a: 'The directions apply to service providers, intermediaries, data centres, body corporate and Government organisations. Data centres, VPS, cloud and VPN service providers, and virtual asset service providers, have additional record-keeping obligations of five years.'
  - q: 'How quickly must a cyber incident be reported to CERT-In?'
    a: 'Incidents of the types listed in Annexure I of the directions must be reported within 6 hours of noticing them or being made aware of them. The list includes unauthorised access, data breaches, data leaks, malicious code such as ransomware, phishing and attacks on servers and network devices.'
  - q: 'Do logs have to be stored in India?'
    a: 'The directions say logs must be maintained within the Indian jurisdiction. If logs are kept in a cloud service or a vendor platform, check where that data and its backups are actually stored.'
  - q: 'Is 180 days of logs enough for DPDP?'
    a: 'Not necessarily. The DPDP Rules require certain logs related to personal data processing to be kept for at least one year, so many organizations set one year as their baseline and treat 180 days as the minimum for everything else. Confirm the exact requirements with counsel.'
sources:
  - title: 'Directions under section 70B(6) of the IT Act, 2000 (28 April 2022)'
    url: 'https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf'
    publisher: 'CERT-In, Ministry of Electronics and Information Technology'
  - title: 'Indian Computer Emergency Response Team (CERT-In)'
    url: 'https://www.cert-in.org.in/'
    publisher: 'CERT-In'
  - title: 'Backgrounder: Digital Personal Data Protection Rules, 2025'
    url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2190655'
    publisher: 'Press Information Bureau, Government of India'
  - title: 'SP 800-92: Guide to Computer Security Log Management'
    url: 'https://csrc.nist.gov/pubs/sp/800/92/final'
    publisher: 'NIST'
---

On 28 April 2022, CERT-In issued directions under section 70B(6) of the Information Technology Act, 2000. They took effect 60 days later, and they are short: the main text fits on four pages. Several of its requirements land directly on IT and security teams, and the one that causes the most work is a single sentence about logs.

This guide covers what the directions require, the details that catch teams out, and a checklist to get ready.

> This article is a practical overview, not legal advice. Read the directions themselves (linked under Sources) and confirm how they apply to you with counsel.

## What the CERT-In directions require

| Requirement | What the directions say |
| --- | --- |
| Log retention | Enable logs of all ICT systems and maintain them securely for a **rolling period of 180 days**, within Indian jurisdiction |
| Incident reporting | Report the incident types listed in Annexure I **within 6 hours** of noticing them or being told about them |
| Clock synchronisation | Connect ICT system clocks to the NTP servers of NIC or NPL, or to servers traceable to them |
| Point of contact | Designate a Point of Contact for CERT-In and keep the details up to date |
| Information on request | Provide logs and information to CERT-In when reporting an incident or when directed, in the format and timeframe asked |

The directions apply to service providers, intermediaries, data centres, body corporate and Government organisations. In practice, that covers most organizations running IT systems in India. Data centres, VPS, cloud and VPN providers, and virtual asset service providers, have extra record-keeping obligations of five years, which this guide does not cover.

## What "logs of all ICT systems" means in practice

The directions do not list which systems count, and "all" is broad. A sensible reading includes anything that can tell you who did what, from where, and when:

- firewalls, VPN gateways and remote access tools;
- identity providers, directory services and single sign-on;
- servers, hypervisors and databases;
- switches, routers and wireless controllers;
- endpoints, including security agents and device management;
- cloud platforms and SaaS admin consoles;
- business applications that handle sensitive data.

Start by listing them. The list itself is useful evidence: it shows you made a deliberate decision about scope, rather than keeping whatever happened to be switched on.

## The details that catch teams out

### Default retention is usually shorter

Many devices and SaaS tools keep logs for days or weeks by default. Network appliances often hold logs locally until the buffer fills. Meeting a 180-day rule usually means sending logs somewhere central, such as a syslog collector or a log platform, and setting retention there.

### "Rolling" means always

A rolling 180-day period means that on any given day, you can produce the previous 180 days. Retention that resets after an upgrade, a migration or a full disk breaks that, and you may only find out when someone asks.

### "Securely" means intact as well as stored

A log is only useful as evidence if you can show it has not been changed. Restrict who can delete or edit logs, keep them away from the systems they describe, and prefer storage that makes tampering detectable. We wrote about why that matters in [your audit log is not evidence](/blog/tamper-evident-audit-log).

### Jurisdiction covers backups and vendors

Logs must be maintained within Indian jurisdiction. That includes the copies: cloud log services, SaaS audit logs held by the vendor, and backups. Check where each one is actually stored, not just where your main servers are.

### 180 days is a floor

Other obligations can be longer. The [DPDP Rules](/blog/dpdp-compliance-checklist) require certain logs related to personal data processing to be kept for at least a year. If you are setting up central retention anyway, choosing a single, longer baseline is often simpler than tracking different periods per system.

## Six hours starts when you notice

The six-hour clock applies to the incident types listed in Annexure I of the directions. They include:

- unauthorised access to IT systems or data, and compromise of critical systems;
- data breaches and data leaks;
- malicious code such as viruses, ransomware and cryptominers;
- attacks on servers such as database, mail and DNS, and on network devices such as routers;
- identity theft, spoofing and phishing;
- denial of service attacks;
- attacks affecting cloud systems and applications.

Six hours is not long enough to investigate. It is long enough to report what you know. Decide in advance who makes the call to report, which details you will include, and how you will reach CERT-In. The current reporting methods and formats are published on the CERT-In website.

## Why clock synchronisation matters

When an incident spans a firewall, a VPN gateway, a server and a laptop, you reconstruct it by lining up their logs. If one clock is three minutes off, events appear in the wrong order and the story falls apart. Pointing every system at the same traceable time source is one of the cheapest controls in the directions, and one of the most useful during an investigation.

## A CERT-In readiness checklist

1. List your ICT systems and confirm each one produces logs.
2. Send logs to central storage and set retention to at least 180 days, or longer where other rules apply.
3. Confirm where every copy of the logs is stored, including vendors and backups.
4. Restrict who can edit or delete logs, and make tampering detectable.
5. Point all system clocks at NIC or NPL NTP servers, or a source traceable to them.
6. Write a six-hour reporting procedure: who decides, what is reported, and how.
7. Register your Point of Contact with CERT-In and keep it current.
8. Test it: pick a date from five months ago and try to reconstruct a day's activity.

## How SellNexx products help

The [GuardNexx Audit Vault](/guardnexx#autonomous-defense) never prunes its chain, because a tamper-evident chain is only as strong as its continuity. Its compliance view measures retention as the age of the oldest retained event, which is a fact about the data. It does not claim to prove where data is hosted. Jurisdiction is a fact about your deployment, so GuardNexx says so on the control, and offers [on-premises and hybrid deployment](/guardnexx#deployment) where you need to decide it yourself.

[NettNexx](/netnexx) collects syslog from switches, routers, firewalls and other network devices. Because it is self-hosted, those device logs stay on infrastructure you choose.

## Treat 180 days as the floor

The CERT-In directions ask for something simple to state and easy to get wrong: complete, intact logs for every system, going back at least 180 days, kept in India, with clocks that agree. Build it once, centrally, with a little more retention than you think you need, and test it before anyone else does.

Want to see how the Audit Vault reports retention and integrity? [Request a GuardNexx demo](/contact?product=guardnexx).
