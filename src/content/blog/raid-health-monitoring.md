---
title: 'RAID Health Monitoring: How to Catch Disk Failures Before They Become Outages'
seoTitle: 'RAID Monitoring: Catch Disk Failures Before Outages | SellNexx'
description: 'A practical guide to RAID health monitoring: array states, why rebuilds are risky, which SMART attributes predict failure, hot spares, and what to alert on.'
excerpt: 'RAID protects you from one failed disk, not from the one nobody noticed. Here is what to monitor so a degraded array never runs for weeks unseen.'
date: 2026-12-15T01:00:00Z
author: 'SellNexx Team'
category: 'Network Operations'
product: 'nettnexx'
image: '/images/blog/raid-health-monitoring-1600.webp'
imageAlt: 'Illustration of RAID health monitoring: a server array with one disk degraded and a rebuild in progress onto a hot spare, alongside SMART warning attributes and a disk defect trend.'
ogImage: '/og/blog-raid-health-monitoring.png'
keywords:
  - RAID monitoring
  - RAID health monitoring
  - degraded RAID array
  - RAID rebuild
  - SMART disk monitoring
  - hard drive failure prediction
  - hot spare
  - server disk monitoring
takeaways:
  - 'RAID survives a disk failure, but only until the next one. A degraded array that nobody notices is how one failed disk turns into data loss.'
  - 'The rebuild is the riskiest time: every remaining disk is read end to end while carrying normal load.'
  - 'In Backblaze''s data, 76.7% of failed drives showed at least one of five SMART warning attributes above zero, against 4.2% of working drives. The rate of change matters more than the count.'
  - 'Alert on array state, rebuild progress, missing hot spares and defect trends, not just on disks that have already failed.'
faq:
  - q: 'What does a degraded RAID array mean?'
    a: 'A degraded array has lost one or more disks but is still serving data using the redundancy that remains. It works, but it has less protection, or none, until the failed disk is replaced and the rebuild completes.'
  - q: 'Is RAID a backup?'
    a: 'No. RAID keeps a server running through a disk failure. It does not protect against deletion, ransomware, corruption, controller failure or losing the whole server. You still need separate backups that you test.'
  - q: 'Which SMART attributes predict hard drive failure?'
    a: 'Backblaze tracks five: SMART 5 (reallocated sectors), 187 (reported uncorrectable errors), 188 (command timeout), 197 (current pending sectors) and 198 (uncorrectable sectors). In its data, most failed drives showed at least one of them above zero, but nearly a quarter gave no SMART warning at all, so watch array state too.'
  - q: 'How long does a RAID rebuild take?'
    a: 'It depends on disk size, RAID level, controller settings and how busy the server is. Large disks can take many hours or longer. Track rebuild progress so you know when the array is protected again.'
sources:
  - title: 'What SMART Hard Drive Errors Actually Tell Us About Failures'
    url: 'https://www.backblaze.com/blog/what-smart-stats-indicate-hard-drive-failures/'
    publisher: 'Backblaze'
  - title: 'Hard Drive Reliability and Test Data'
    url: 'https://www.backblaze.com/cloud-storage/resources/hard-drive-test-data'
    publisher: 'Backblaze'
  - title: 'SP 800-34 Rev. 1: Contingency Planning Guide for Federal Information Systems'
    url: 'https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final'
    publisher: 'NIST'
---

A RAID array is built to survive a failed disk. That is the whole point of it, and it works. The trouble starts afterwards: the array keeps serving data, the server keeps running, nobody notices the amber light in the server room, and weeks later a second disk fails.

That is why RAID needs monitoring of its own. Server uptime and ping checks will tell you the server is fine right up to the moment it is not. This guide covers what to watch on a RAID array, which warning signs actually mean something, and what to alert on.

## RAID is not a backup

It is worth saying first, because it changes what monitoring is for. RAID keeps a server running through a disk failure. It does not protect you from deleted files, ransomware, corruption, a failed controller or a lost server. Those need backups kept separately and restored regularly, as any contingency plan, including NIST's guidance, will tell you.

Monitoring RAID is about something narrower: making sure the protection you think you have is actually there.

## The array states that matter

Controller vendors use different words, but most arrays move through the same states:

| State | What it means | What to do |
| --- | --- | --- |
| Optimal | All disks present and healthy | Nothing |
| Degraded | A disk has failed or dropped out; data is still served with less redundancy | Replace the disk now |
| Rebuilding | Redundancy is being rebuilt onto a replacement or hot spare | Watch progress, avoid extra load |
| Failed or offline | More disks lost than the RAID level can tolerate | Restore from backup |

The state you most need an alert for is **degraded**, because it is the one that looks fine from the outside.

## Why the rebuild is the riskiest time

When a disk is replaced, the controller rebuilds its contents from the remaining disks. To do that, it has to read every one of them, end to end, while the server carries its normal workload.

That is a heavy test of disks that are often the same model and age as the one that just failed. On a RAID 5 array, which tolerates one failure, a second failed disk or an unreadable sector during the rebuild can mean lost data. RAID 6 and RAID 10 tolerate more, which is why they are common for larger disks. Rebuilds on large disks also take longer, which keeps the array exposed for longer.

Two practical consequences follow. Replace a failed disk as soon as you can, because the clock starts at the failure, not at the replacement. And track rebuild progress, so you know when the array is protected again.

## Warning signs before a disk fails

Disks often show signs of trouble before they fail outright. The most useful source is SMART, the self-monitoring data that drives report about themselves.

Backblaze, which publishes reliability data from the drives in its data centres, uses five SMART attributes as failure signals:

| SMART attribute | What it counts |
| --- | --- |
| 5 | Reallocated sectors |
| 187 | Reported uncorrectable errors |
| 188 | Command timeouts |
| 197 | Current pending sectors |
| 198 | Uncorrectable sectors |

In Backblaze's analysis, **76.7% of failed drives** had at least one of these five above zero, compared with **4.2% of drives still working**. That is a strong signal, with two caveats worth taking seriously.

First, **the rate matters more than the count**. Backblaze's example: a drive that jumps from zero to 20 uncorrectable errors in a day is a far better candidate for failure than one that has collected 60 over five years. Most of these attributes are cumulative, so alert on change, not on a fixed number.

Second, **23.3% of failed drives showed no warning at all** in these attributes. SMART improves your odds; it does not replace watching the array state.

Enterprise controllers add signals of their own, such as media error counts, predictive failure flags and, on SAS disks, the grown defect list. A defect list that keeps growing is the same story as a rising reallocated sector count: the disk is running out of good surface.

## Hot spares: check they are really there

A hot spare is an idle disk the controller can rebuild onto automatically, so the rebuild starts the moment a disk fails rather than when someone arrives with a replacement. It shortens the window of risk considerably.

The catch is that a hot spare is used once. After a rebuild, the spare has become part of the array, and the server has no spare until someone adds one. Alert on "no hot spare available" as well as on failures, or you will find out at the worst possible time.

## What to alert on

A good RAID alerting policy is short:

1. Any array that is not optimal.
2. Rebuild started, and rebuild finished, with progress in between.
3. Any disk with a predictive failure flag or a rising SMART warning attribute.
4. A growing defect list or media error count on any disk.
5. No hot spare available where one is expected.
6. A RAID agent or controller that has stopped reporting, because silence is not the same as healthy.

Send these to wherever your team actually looks, and make sure each alert names the server, the array and the physical slot.

## How NettNexx monitors RAID health

[NettNexx](/netnexx) includes a Server RAID Health module that watches RAID state, disk health, hot spares, rebuild progress and defect trends across your physical servers, using server RAID agents. It sits in the same self-hosted console as the network, virtualization hosts and storage, so a storage problem shows up next to the hypervisor and switch it affects, rather than in a separate vendor tool. Alerts can go to your team's chat platform.

We put RAID in a network operations product on purpose. When users report that "everything is slow", the cause is not always the network, and a degraded array mid-rebuild is a common answer that a network-only tool will never show you.

## A RAID monitoring checklist

1. List every physical server with a RAID controller, and its RAID level.
2. Install the controller's monitoring agent, or a tool that reads it, on each one.
3. Alert on degraded state, rebuilds, predictive failures and missing hot spares.
4. Track SMART warning attributes and defect counts as trends, not thresholds.
5. Keep a spare disk of each model on site.
6. Confirm backups exist separately, and test a restore.
7. Alert when a server stops reporting.

## Watch the array, not just the server

RAID buys you time when a disk fails. Monitoring decides whether you use that time. Alert on degraded arrays, watch rebuilds to completion, track the warning signs as trends, and keep a hot spare in place. Then a failed disk stays a routine ticket instead of a restore.

Want to see RAID, virtualization and network health in one self-hosted console? [Request a NettNexx demo](/contact?product=nettnexx).
