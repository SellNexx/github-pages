---
title: 'IT Offboarding Checklist: Accounts, Devices and Data When an Employee Leaves'
seoTitle: 'IT Offboarding Checklist for Departing Employees | SellNexx'
description: 'A practical IT offboarding checklist: what to do before the last day, on the day and 30 days after, covering accounts, devices, data, access and evidence.'
excerpt: 'Joiners get a ticket and a welcome pack. Leavers often get a disabled email account and nothing else. Here is the checklist that closes the rest.'
date: 2026-12-15T02:00:00Z
author: 'SellNexx Team'
category: 'Device & Data Security'
product: 'guardnexx'
image: '/images/blog/it-offboarding-checklist-1600.webp'
imageAlt: 'Illustration of an IT offboarding checklist across three stages, before the last day, on the last day and 30 days after, with an alert for a laptop still assigned to a former employee.'
ogImage: '/og/blog-it-offboarding-checklist.png'
keywords:
  - IT offboarding checklist
  - employee offboarding checklist
  - offboarding security
  - revoke access when employee leaves
  - leaver process IT
  - device return and wipe
takeaways:
  - 'Offboarding is a security process with three stages: before the last day, on the day, and a follow-up check about 30 days later.'
  - 'Disabling the directory account is not enough. Revoke active sessions, tokens, VPN or ZTNA access and remote support rights, and rotate any shared credentials.'
  - 'Devices that are not returned should be locked or wiped, and returned devices sanitized before they are reissued.'
  - 'The 30-day check finds what slipped through: devices still assigned to leavers, accounts outside single sign-on, and forwarding rules or API keys left behind.'
faq:
  - q: 'What should IT do when an employee leaves?'
    a: 'Disable the person''s accounts and revoke active sessions, remove remote access, collect and sanitize their devices, transfer ownership of their data, rotate any shared credentials they knew, and record what was done. Then check again after about 30 days for anything missed.'
  - q: 'Is disabling the user account enough?'
    a: 'Usually not. Existing sessions and tokens can stay valid after an account is disabled, and applications outside single sign-on have their own accounts. Revoke sessions, check apps that are not connected to SSO, and remove API keys and forwarding rules the person created.'
  - q: 'What if a departing employee does not return their laptop?'
    a: 'For a company-owned managed device, lock it remotely and, if it is not recovered, wipe it. For a personal device enrolled in device management, remove work data and apps rather than wiping the whole device, in line with your BYOD policy.'
  - q: 'Why keep a record of offboarding actions?'
    a: 'It is your evidence. Auditors, customers and data protection obligations such as India''s DPDP Act expect access to be removed promptly, and a record of what was revoked and when is how you show it was.'
sources:
  - title: 'SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (PS-4 Personnel Termination)'
    url: 'https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final'
    publisher: 'NIST'
  - title: 'SP 800-88 Rev. 2: Guidelines for Media Sanitization'
    url: 'https://csrc.nist.gov/pubs/sp/800/88/r2/final'
    publisher: 'NIST'
  - title: 'Insider Threat Mitigation Guide'
    url: 'https://www.cisa.gov/resources-tools/resources/insider-threat-mitigation-guide'
    publisher: 'CISA'
---

When someone joins, there is a ticket, a laptop, a set of accounts and usually a welcome message. When someone leaves, there is often a disabled email account and not much else.

What gets left behind is quiet: a laptop that was never returned, an account in a tool that is not connected to single sign-on, a mailbox rule forwarding mail to a personal address, a device still listed against a name in the asset system months later. None of it is dramatic. All of it is access that nobody is watching. CISA's insider threat guidance treats unintentional insider threats alongside intentional ones, and much of what closes this gap is ordinary process rather than suspicion.

This checklist covers the three stages of a good IT offboarding: before the last day, on the day, and the check afterwards that most teams skip.

## Before the last day

For a planned departure, IT should hear about it as soon as HR does. The work before the last day is mostly preparation.

- **Get a trigger from HR.** A leaver should create an IT task automatically, with the last working day, the manager and whether the departure is planned.
- **List what the person has.** Accounts in the directory and in every application, especially those outside single sign-on. Devices: laptop, phone, tokens, peripherals. Shared credentials they know. Systems where they are the only administrator.
- **Plan the handover of data.** Who takes over their files, mailbox, shared drives and the systems they own. Do this before access is removed, not after.
- **Check remote access.** Note VPN, ZTNA and remote support rights that will need removing.

## On the last day

Timing matters here. Remove access at the end of the last working day, or at the time of the conversation for an unplanned departure.

1. **Disable the identity.** Disable the directory and single sign-on account rather than deleting it, so the history stays intact.
2. **Revoke sessions and tokens.** Existing sessions can outlive a disabled account. Sign the user out everywhere and revoke refresh tokens and app passwords.
3. **Remove remote and privileged access.** VPN or [zero trust access](/blog/zero-trust-vs-vpn), remote support rights, administrator roles and group memberships.
4. **Handle MFA.** Remove registered authenticators and hardware tokens from the account.
5. **Rotate shared secrets.** Any shared password, service account credential or Wi-Fi key the person knew should change.
6. **Collect devices.** Laptop, phone, tokens and access cards, checked against the list you made earlier.
7. **Record it.** What was revoked, by whom, and when.

## Devices: returned, missing and personal

A returned laptop is not finished business. Before it is reissued, its storage should be sanitized properly; NIST's media sanitization guidelines cover the methods. Then update the asset record so the device is no longer listed against the leaver.

A laptop that is not returned should be locked remotely, and wiped if it is not recovered. For a personal phone enrolled in device management, remove work apps and data rather than wiping the whole device, and make sure your [device policy](/blog/mdm-vs-uem) says so in advance.

Before the device goes, it is also worth checking whether work data has already left on removable media. Records of [USB insertions](/blog/usb-device-control), with the device, user, volume and time, answer that question quickly.

## 30 days later: find what slipped through

This is the stage most teams skip, and the one that finds the real problems. A month after the departure, check:

- **Devices still assigned to the leaver** in your asset or inventory system. Reconciling the asset list against HR's list of leavers is the fastest way to find laptops that were never returned or never reassigned.
- **Accounts still active** in applications outside single sign-on.
- **Mail forwarding rules**, delegated mailbox access and shared links created by the person.
- **API keys, scheduled jobs and integrations** created under their name, which can stop working, or keep working when they should not.
- **Licences** still assigned and still being paid for.

## How SellNexx products help

[GuardNexx](/guardnexx#device-management) covers the device and access side. User provisioning and device grouping sit next to the device inventory, where each endpoint is approved or revoked, and lost or unreturned devices can be locked or wiped remotely. Removable-media events are recorded per device and user, and every administrative action lands in the tamper-evident [Audit Vault](/blog/tamper-evident-audit-log), which is your record of what was revoked and when.

<figure class="post-shot">
  <img src="/images/guardnexx-device-management-inventory-1600.webp" srcset="/images/guardnexx-device-management-inventory-800.webp 800w, /images/guardnexx-device-management-inventory-1600.webp 1600w" sizes="(min-width: 1100px) 720px, 100vw" alt="GuardNexx Devices page listing enrolled endpoints with approve and revoke controls, compliance and disk encryption status" width="1600" height="1138" loading="lazy" decoding="async" />
  <figcaption>The GuardNexx Devices page, where endpoints are approved or revoked and their encryption and compliance status is visible. Identifying details are masked.</figcaption>
</figure>

[NettNexx](/netnexx) handles the 30-day check from the infrastructure side. Its Assets and HR Reconciliation module connects asset information with HR data to surface devices still associated with former employees. You can also ask its AI Command Assistant in plain language, for example "Which devices are still assigned to former employees?"

## Offboarding is not finished on the last day

A good leaver process removes access on time, recovers or wipes every device, hands over data before it is locked away, and records each step. Then, a month later, it checks again. That second look is where forgotten laptops, orphaned accounts and forwarding rules turn up, and it costs far less than finding them after an incident.

Want to see devices still assigned to former employees in your own environment? [Talk to us about GuardNexx and NettNexx](/contact).
