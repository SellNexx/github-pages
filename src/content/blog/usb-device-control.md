---
title: 'USB Blocking Is Not One Feature'
seoTitle: 'USB Device Control on Windows, macOS & Linux | SellNexx'
description: 'How USB storage blocking really works on Windows, Linux and macOS, why compliance should report what is enforced rather than configured, and how to roll it out safely.'
excerpt: 'Three operating systems, three different answers, and why we say so out loud.'
date: 2026-12-13T03:00:00Z
author: 'SellNexx Engineering'
category: 'Device & Data Security'
product: 'guardnexx'
image: '/images/blog/usb-device-control-1600.webp'
imageAlt: 'Illustration comparing USB storage control on three platforms: Windows and Linux block the storage driver, macOS ejects the drive with an MDM profile for hard enforcement, and a compliance view shows 94 of 100 devices enforcing.'
ogImage: '/og/blog-usb-device-control.png'
keywords:
  - USB device control
  - block USB storage
  - removable media control
  - endpoint DLP
  - USB blocking macOS
  - ISO 27001 A.8.12
  - data leakage prevention
takeaways:
  - 'Blocking removable storage either watches and reacts after a drive mounts, or prevents the storage driver from binding at all. Only the second leaves no window.'
  - 'Windows and Linux support the strong approach through device-installation policy and kernel module and udev rules.'
  - 'On macOS, GuardNexx detects and ejects removable volumes today; for hard enforcement, use an MDM restriction profile.'
  - 'Score compliance on what each endpoint reports it is enforcing, not on what the policy says.'
  - 'Roll out in monitor mode first, read the exceptions, then enforce and arm one pilot group at a time.'
faq:
  - q: 'Can USB storage be blocked on macOS?'
    a: 'Yes, but not the same way as on Windows and Linux. Apple provides MDM restrictions for removable media, and its Endpoint Security framework lets entitled security agents authorise or deny mounts. GuardNexx on macOS currently detects and ejects removable volumes and recommends an MDM profile where hard enforcement is required.'
  - q: 'What is the difference between blocking and ejecting a USB drive?'
    a: 'Ejecting reacts after the drive appears, so there is a short window in which it is mounted and readable. Blocking prevents the storage driver from attaching at all, so the drive is never usable.'
  - q: 'Which ISO 27001 controls cover USB drives?'
    a: 'In ISO/IEC 27001:2022 Annex A, control 7.10 covers storage media and control 8.12 covers data leakage prevention. A lost USB drive with personal data can also be a reportable breach under Indias DPDP Act.'
  - q: 'How should USB blocking be rolled out?'
    a: 'Start in monitor mode across all devices for about a week, review the exceptions such as signature pads or lab instruments, then enforce and arm one pilot group and widen group by group, keeping exceptions as their own scoped policy.'
sources:
  - title: 'Manage Device Installation with Group Policy'
    url: 'https://learn.microsoft.com/en-us/windows/client-management/client-tools/manage-device-installation-with-group-policy'
    publisher: 'Microsoft Learn'
  - title: 'ES_EVENT_TYPE_AUTH_MOUNT'
    url: 'https://developer.apple.com/documentation/endpointsecurity/es_event_type_t/es_event_type_auth_mount'
    publisher: 'Apple Developer Documentation'
  - title: 'Endpoint Security'
    url: 'https://developer.apple.com/documentation/endpointsecurity'
    publisher: 'Apple Developer Documentation'
---

On a feature comparison grid, "USB device control" is a single row with a tick in it.

It is not a single feature. It is three different features with three different strengths, and
on one of the three platforms the usual answer is weaker than the row implies. Every vendor with that tick
knows this. Most let you find out during the proof of concept.

Here is what is actually underneath it.

## The two architectures

Broadly, products block removable storage in one of two ways.

**Watch and react.** A service subscribes to device-arrival events. A drive appears, the service
notices, and it unmounts or ejects it.

**Prevent binding.** The storage driver is prevented from attaching to removable media at all.

The difference is a window of a few hundred milliseconds to a few seconds in which, under the
first architecture, the drive is mounted and readable. For a user who plugged in a drive by
habit, that window is irrelevant. For someone deliberately copying a customer database on their
last Friday, a scripted copy that starts on device arrival is entirely sufficient.

So the honest version of the feature row is not "blocked / not blocked". It is *which
architecture, on which platform*.

## Linux: prevent binding

The kernel's module and device layers are open to policy, so the strong answer is available:
deny the storage module and add a udev rule that refuses to bind removable block devices.

The drive is never usable. There is no window, because there is no mount.

The cost is that you are now changing kernel-level configuration on a user's machine, which is
precisely why the next section exists.

## Windows: prevent binding

The same class of control is available through the operating system's own device-installation
policy. The storage driver does not attach, so there is nothing to copy from.

Both platforms therefore support the strong architecture. Two out of three.

## macOS: and here is the honest part

**This is where it gets harder.** The kernel extensions that once made this straightforward are
gone. Apple's replacement, the Endpoint Security framework, does include a mount-authorisation
event (`ES_EVENT_TYPE_AUTH_MOUNT`) that lets a security agent allow or deny a mount. Using it
requires an Endpoint Security entitlement granted by Apple and an approved system extension, and
GuardNexx's macOS agent does not block at mount time today.

What that leaves, and what GuardNexx uses:

1. **Detect and eject.** The agent sees the volume, ejects it, and raises the event. This is the
   watch-and-react architecture, with the window it implies.
2. **An MDM profile.** Apple's own management layer can restrict removable media. This is real
   enforcement, but it comes from Apple's channel, not from the agent.

Our product reports macOS devices as **auto-eject**, says so on the device, says so on the
compliance control, and recommends the MDM profile where hard enforcement is required.

We could have put a tick in the row. The ticks are the same shape.

The reason not to is simple: the customer finds out eventually. They find out during the proof
of concept, which costs us the deal and costs them two weeks. Or they find out during an
incident, which costs them considerably more and costs us the relationship. Saying it on the
first call costs one sentence.

## Report what is enforced, not what was configured

A subtler point, and the one we would most like other vendors to copy.

The intuitive way to score "is USB blocked?" is to read the policy. Policy says blocked,
therefore blocked, therefore green.

This is wrong, and it is wrong in the direction that hurts. A policy can be set and fail to
apply: a machine that has not rebooted since the rule was written, a kernel configuration that
did not take, a platform that cannot honour it at all.

Our compliance control measures the **policy plus what each endpoint reports it is actually
enforcing**. If 94 of 100 machines report enforcement, the control says 94, not 100.

The gap between those two numbers is the whole point of having the control. A scorecard that
reports intent is a scorecard that will be green on the morning of the breach.

## Scoped, and disarmed by default

Two safety properties that exist because of what this feature can do to a working day.

**Scoped.** A policy applies to the groups or organisational units you choose, never implicitly
to everything.

**Disarmed by default.** Enabling the policy is not enough. You must separately arm it. Until
you do, nothing is blocked.

This irritates people in evaluations. It stops being irritating the first time someone
configures a rule at 17:50 on a Friday and the finance team's signature pads stop working.

The pattern we recommend, and build the console to encourage:

1. Enable in **monitor** mode, scoped to everything. Change nothing; watch for a week.
2. Read the exceptions. There is always at least one — a signature pad, an external SSD
   workflow, a lab instrument that presents as mass storage.
3. Switch to **enforce** and **arm**, scoped to one pilot group.
4. Widen group by group.
5. Keep the exceptions as their own scoped policy rather than weakening the main one.

Monitor mode exists so the exceptions find you, instead of your users finding you.

## What the control is actually for

It is easy to frame USB control as preventing a deliberate insider. It does make that
materially harder on two of three platforms.

But the common case is duller and more frequent: someone copies a working file onto a drive to
take home, the drive is lost, and personal data has now left the organisation. Under the [DPDP
Act](/blog/dpdp-compliance-checklist) that is a reportable breach. Under ISO 27001 A.7.10 and A.8.12 it is a failed control. The
intent was convenience.

Which is why the logging matters as much as the blocking. Every insertion, block and approved
use is recorded with the device, the user, the volume and the time. On macOS, where the block
is weaker, the record is the same strength — and after an incident, knowing exactly what was
plugged in and when is often worth more than the block you did not have.

## The grid is the problem

Feature comparison grids reward the tick and punish the footnote. The vendor who writes
"Windows and Linux: kernel-level. macOS: auto-eject, or MDM profile for hard enforcement" looks
worse than the one who writes "Yes" — right up to the moment somebody tests it.

We would rather be the footnote. Not out of virtue: because every evaluation ends with a test,
and the vendor whose documentation already said the awkward thing is the one still in the room
afterwards.

Removable-media control in [GuardNexx](/guardnexx#device-management) works across Windows, macOS and Linux, scoped and disarmed by default, with per-device reporting of what is actually enforced rather than what was configured.
