---
title: 'SNMP Monitoring: A Practical Guide to Monitoring Network Devices with SNMP'
seoTitle: 'SNMP Monitoring Guide: v2c vs v3, OIDs, MIBs and Traps | SellNexx'
description: 'How SNMP monitoring works: polling and traps, OIDs and MIBs, SNMP v2c vs v3, which metrics to collect, how often to poll, and how to secure SNMP on your network.'
excerpt: 'SNMP is still the common language of network devices. Here is how it works, which version to use, what to collect, and the mistakes that quietly break your graphs.'
date: 2026-12-03T03:00:00Z
updated: 2026-12-12
author: 'SellNexx Team'
category: 'Network Operations'
product: 'nettnexx'
image: '/images/blog/snmp-monitoring-guide-1600.webp'
imageAlt: 'Illustration of SNMP monitoring: a NettNexx collector polls a switch, router, firewall and access point over UDP port 161, receives traps on port 162, and reads standard OIDs such as interface traffic counters and uptime using SNMPv3 with authentication and encryption.'
ogImage: '/og/blog-snmp-monitoring-guide.png'
keywords:
  - SNMP monitoring
  - SNMP v3
  - SNMP v2c vs v3
  - SNMP traps
  - SNMP OID
  - MIB
  - network device monitoring
takeaways:
  - 'SNMP lets a monitoring system read standard values from network devices (polling, UDP port 161) and receive event notifications from them (traps, UDP port 162).'
  - 'Every value has an address called an OID, described in a MIB. A small set of standard OIDs covers most day-to-day monitoring.'
  - 'Use SNMPv3 with authentication and encryption (authPriv) wherever devices support it. SNMPv1 and v2c send their community string in clear text.'
  - 'Use 64-bit interface counters on fast links. A 32-bit byte counter can wrap in about 34 seconds at 1 Gbps, which silently corrupts traffic graphs.'
faq:
  - q: 'What is SNMP monitoring?'
    a: 'SNMP (Simple Network Management Protocol) monitoring is the practice of collecting health and performance data from network devices such as switches, routers, firewalls, access points, printers and servers. A monitoring system polls each device for values like interface traffic, errors and uptime, and devices can also send alerts (traps) when something changes.'
  - q: 'What is the difference between SNMP v2c and SNMP v3?'
    a: 'SNMPv2c authenticates requests with a community string that is sent in clear text and offers no encryption. SNMPv3 adds per-user authentication and optional encryption, with three security levels: noAuthNoPriv, authNoPriv and authPriv. Use SNMPv3 with authPriv wherever devices support it.'
  - q: 'Which ports does SNMP use?'
    a: 'SNMP agents on devices listen on UDP port 161 for polling requests. Traps and informs are sent from devices to the monitoring system on UDP port 162.'
  - q: 'How often should I poll devices with SNMP?'
    a: 'For most networks, polling every one to five minutes is a good balance. Critical links can be polled more often, but very frequent polling adds load to devices and the monitoring system and rarely changes the decisions you make.'
sources:
  - title: 'RFC 3411: An Architecture for Describing SNMP Management Frameworks'
    url: 'https://www.rfc-editor.org/rfc/rfc3411'
    publisher: 'IETF / RFC Editor'
  - title: 'RFC 3414: User-based Security Model (USM) for SNMPv3'
    url: 'https://www.rfc-editor.org/rfc/rfc3414'
    publisher: 'IETF / RFC Editor'
  - title: 'RFC 3416: Version 2 of the Protocol Operations for SNMP'
    url: 'https://www.rfc-editor.org/rfc/rfc3416'
    publisher: 'IETF / RFC Editor'
  - title: 'RFC 2863: The Interfaces Group MIB'
    url: 'https://www.rfc-editor.org/rfc/rfc2863'
    publisher: 'IETF / RFC Editor'
---

Almost every switch, router, firewall, access point, UPS and printer on your network can describe its own health. The language most of them speak is **SNMP**, the Simple Network Management Protocol. It has been around since the late 1980s, and it is still the foundation of network device monitoring in most organizations.

This guide explains how SNMP monitoring works, which version to use, which metrics are worth collecting, and the configuration mistakes that quietly produce wrong graphs or insecure networks.

## How SNMP monitoring works

SNMP has two roles:

- **The agent** runs on the device you want to monitor. It exposes the device's values, such as interface counters, uptime and temperature.
- **The manager** is your monitoring system. It asks agents for values and receives notifications from them.

Data moves in two directions:

1. **Polling (UDP port 161).** The manager regularly asks each device for specific values. This is how you build traffic graphs, error rates and availability history.
2. **Traps and informs (UDP port 162).** The device sends a message to the manager when something happens, such as a link going down or a power supply failing. An inform is a trap that the manager must acknowledge, so it is more reliable.

Polling gives you trends; traps give you speed. A good SNMP monitoring setup uses both, and adds **syslog** for the detailed event messages that SNMP does not carry.

## OIDs and MIBs: how SNMP names things

Every value a device exposes has an address called an **OID** (object identifier): a dotted string of numbers such as `1.3.6.1.2.1.1.3.0`. OIDs are organized in a tree, and a **MIB** (management information base) is the file that describes part of that tree in human-readable form: names, data types and meanings.

You do not need to memorize OIDs. A small set of standard ones covers most day-to-day monitoring:

| What you want to know | Standard object | OID |
| --- | --- | --- |
| How long since the device restarted | `sysUpTime` | 1.3.6.1.2.1.1.3.0 |
| The device's configured name | `sysName` | 1.3.6.1.2.1.1.5.0 |
| Is an interface up? | `ifOperStatus` | 1.3.6.1.2.1.2.2.1.8 |
| Traffic in (64-bit bytes) | `ifHCInOctets` | 1.3.6.1.2.1.31.1.1.1.6 |
| Traffic out (64-bit bytes) | `ifHCOutOctets` | 1.3.6.1.2.1.31.1.1.1.10 |
| Interface errors in | `ifInErrors` | 1.3.6.1.2.1.2.2.1.14 |

Vendors add their own **private MIBs** for things like CPU, memory, temperature, fans, wireless radios and firewall sessions. Load the MIBs for the vendors you run so your monitoring system can name those values properly.

## SNMP v1 vs v2c vs v3: which version to use

| Version | Authentication | Encryption | Notes |
| --- | --- | --- | --- |
| **SNMPv1** | Community string (clear text) | None | Legacy. 32-bit counters only. Avoid. |
| **SNMPv2c** | Community string (clear text) | None | Adds 64-bit counters and bulk requests. Widely supported. |
| **SNMPv3** | Per-user (for example SHA) | Optional (for example AES) | The secure choice. Use the **authPriv** level. |

SNMPv3 has three security levels:

- **noAuthNoPriv:** no authentication, no encryption. Avoid.
- **authNoPriv:** requests are authenticated, but data is readable on the wire.
- **authPriv:** requests are authenticated and data is encrypted. **Use this wherever devices support it.**

> If someone can read your SNMP traffic, they can read a detailed description of your network. With v1 and v2c, they can also read the community string that unlocks it.

Where a device only supports v2c, treat the community string like a password: make it long and unique, never use the default `public`, keep it read-only, and restrict which addresses may query the device.

## What to monitor with SNMP

Start with the metrics that answer the questions your team is asked most often.

### Availability

- **Device reachability and uptime.** A `sysUpTime` that suddenly drops means the device restarted, even if nobody noticed an outage.
- **Interface status.** Watch uplinks, WAN links and links to critical servers, not every access port.

### Performance

- **Bandwidth utilization** on uplinks and WAN links, calculated from 64-bit octet counters.
- **Errors and discards.** Rising input errors usually point to cabling, optics or duplex problems. Rising discards usually point to congestion.
- **CPU and memory** on routers, firewalls and core switches.

### Environment and hardware

- **Temperature, fans and power supplies**, from vendor MIBs. These are the early warnings that prevent hard failures.

### Wireless

- **Access point status, clients and radio health**, where the controller or access points expose them over SNMP.

## Polling intervals and counter wraps: the details that break graphs

### Choose a sensible polling interval

For most networks, polling every **one to five minutes** works well. Traffic utilization is calculated from the change in a counter between two polls, divided by the time between them. Polling every few seconds adds load to devices and to your monitoring system and rarely changes the decisions you make.

### Always use 64-bit counters on fast links

Interface counters keep counting up and then wrap back to zero. The original 32-bit counters (`ifInOctets` and `ifOutOctets`) can hold about 4.3 billion bytes. At 1 Gbps, that is roughly **34 seconds** of traffic; at 10 Gbps, about 3.4 seconds. If a counter wraps more than once between polls, your graph is simply wrong, and nothing tells you.

The fix is to use the **64-bit "HC" (high capacity) counters**, `ifHCInOctets` and `ifHCOutOctets`, which require SNMPv2c or v3.

## How to secure SNMP

SNMP is useful precisely because it reveals so much about your network. Lock it down:

1. **Use SNMPv3 with authPriv** wherever possible, with strong, unique credentials per environment.
2. **Disable SNMPv1**, and v2c where devices support v3.
3. **Make access read-only.** Monitoring does not need write access.
4. **Restrict who can query.** Allow SNMP only from your monitoring system's addresses, using access lists on the device and firewall rules.
5. **Never expose SNMP to the internet.** UDP 161 should not be reachable from outside your network.
6. **Change defaults.** Remove default communities such as `public` and `private`.

## Turning SNMP data into answers

SNMP tells you what each device reports. On its own, it does not tell you **why** users are having a problem. That usually takes context from several places: the access point the user is connected to, the switch port behind it, the WAN link that is saturated, and the firewall log that explains a blocked connection.

This is where many teams struggle: SNMP graphs live in one tool, wireless in another and firewall logs in a third.

## How NettNexx uses SNMP

[NettNexx](/netnexx) is a self-hosted network monitoring platform, and SNMP is one of its sources rather than the whole product. It collects SNMP and syslog from switches, routers, ports and WAN links, and puts that data next to wireless, firewall, virtualization and server RAID health in one console.

<figure class="post-shot">
  <img src="/images/nettnexx-network-monitoring-dashboard-1600.webp" srcset="/images/nettnexx-network-monitoring-dashboard-800.webp 800w, /images/nettnexx-network-monitoring-dashboard-1600.webp 1600w" sizes="(min-width: 1100px) 720px, 100vw" alt="NettNexx global dashboard showing access points, clients, channel utilization, band health and infrastructure health" width="1600" height="1138" loading="lazy" decoding="async" />
  <figcaption>The NettNexx global dashboard: wireless, band and infrastructure health in one view. Identifying details are masked.</figcaption>
</figure>

One design choice is worth explaining, because it applies whatever tool you use. Many teams already poll their devices with an existing system such as LibreNMS. In the environment shown above, firewalls, servers and switches are imported from LibreNMS, and NettNexx adds the layers around them. We prefer that to polling every device a second time: each extra manager adds load on device CPUs, another set of credentials to protect, and another copy of the same graphs that can disagree with the first. If a good SNMP poller is already running, reuse its data.

The other choice is where the data ends up. NettNexx runs as a single Docker service on your own infrastructure, with no telemetry egress by default, so the description of your network that SNMP produces stays on hardware you own. The [integrations list](/netnexx#integrations) shows what else it connects to.

## SNMP monitoring checklist

1. List the devices that matter: core and distribution switches, routers, firewalls, WAN links, controllers and access points.
2. Enable SNMPv3 with authPriv, or a strong read-only v2c community where v3 is unavailable.
3. Restrict SNMP access to your monitoring system's addresses.
4. Load the vendor MIBs for the hardware you run.
5. Poll every one to five minutes, using 64-bit interface counters.
6. Send traps or informs to your monitoring system, and collect syslog as well.
7. Alert on what needs action: links down, rising errors, high utilization, hardware warnings.
8. Review graphs at your busiest times, not just when something breaks.

## Where to start this week

SNMP is old, but it is still the most widely supported way to see inside network devices. If you do only three things, move to SNMPv3 with authPriv, switch fast links to 64-bit counters, and restrict which addresses can query your devices. Then add syslog, so you have the reason behind each alert as well as the graph.

If you would like to see your own devices in one self-hosted console, we would be glad to show you [NettNexx](/netnexx).
