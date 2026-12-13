---
title: 'Consent Is the Feature: Building Remote Assist Employees Accept'
seoTitle: 'Consent-Based Remote Support: How We Built It | SellNexx'
description: 'What we learned building remote assist that employees accept: mandatory reasons, single-use tokens, no override, real transcripts, and the bugs that taught us most.'
excerpt: 'What we learned building remote assist that an employee will actually accept, including a WebSocket bug that 80 passing tests missed.'
date: 2026-12-13T02:00:00Z
author: 'SellNexx Engineering'
category: 'Device & Data Security'
product: 'guardnexx'
image: '/images/blog/consented-remote-assist-1600.webp'
imageAlt: 'Illustration of a consented remote assist prompt on an employee laptop: a named technician requests screen control for a stated ticket, with Accept and Decline buttons and a visible session indicator.'
ogImage: '/og/blog-consented-remote-assist.png'
keywords:
  - consent-based remote support
  - secure remote assist
  - remote desktop consent
  - remote support without VPN
  - remote access audit trail
  - WebSocket backpressure
takeaways:
  - 'Start from what the person at the keyboard would accept willingly; the security design follows from that.'
  - 'Require a reason before anything connects, use single-use 60-second tokens, and show a prompt that names the technician and the exact capability.'
  - 'If the user declines, the session ends. A consent prompt with an override is theatre.'
  - 'A test suite that generates both sides of a protocol tests consistency, not correctness. At least one end must be something you did not write.'
  - 'For screen sharing, drop frames when the link is backed up. Queueing them adds delay that never recovers.'
faq:
  - q: 'Can remote support be secure without a VPN?'
    a: 'Yes. Endpoints can connect outbound to a relay, so no VPN and no inbound firewall rule is needed on the endpoint. Security then comes from short-lived, single-use session tokens, user consent and a recorded reason for every session.'
  - q: 'Should employees be able to decline a remote support session?'
    a: 'We think so. In GuardNexx, screen and control sessions show a prompt naming the technician and the capability requested, and declining ends the session. There is deliberately no administrator override.'
  - q: 'Why does remote screen control feel laggy even at a high frame rate?'
    a: 'Often because frames queue up when the network is slower than the encoder, and that backlog never drains on its own. Checking how much data is still waiting to be sent, and dropping a frame instead of queueing it, fixes the delay without raising the frame rate.'
  - q: 'What permissions does remote control need on macOS?'
    a: 'The user must grant Screen Recording, and Accessibility for control. These are user actions by Apple design, and no vendor can grant them silently.'
sources:
  - title: 'RFC 6455: The WebSocket Protocol'
    url: 'https://www.rfc-editor.org/rfc/rfc6455'
    publisher: 'IETF / RFC Editor'
  - title: 'WebSocket: bufferedAmount property'
    url: 'https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/bufferedAmount'
    publisher: 'MDN Web Docs'
  - title: 'Remote Desktop portal'
    url: 'https://flatpak.github.io/xdg-desktop-portal/docs/doc-org.freedesktop.portal.RemoteDesktop.html'
    publisher: 'XDG Desktop Portal'
  - title: 'Control access to screen and system audio recording on Mac'
    url: 'https://support.apple.com/guide/mac-help/control-access-to-screen-and-system-audio-recording-mchld6aa7d23/mac'
    publisher: 'Apple Support'
---

Remote support tools have a reputation problem, and it is deserved.

The standard design is a permanent service on every endpoint that will open a screen or a shell
on request. The request comes from a console. Whoever has the console has the screen. In many
products the user is told afterwards, if at all, and the record of what was done is a line
saying a session occurred.

Employees are not wrong to dislike this. It is a standing backdoor on every machine in the
organisation, usually reachable across a VPN that is itself a larger risk than whatever it was
deployed to fix. (More on that in [zero trust vs VPN](/blog/zero-trust-vs-vpn).)

When we built remote assist, we started from the opposite end: **what would have to be true for
the person at the keyboard to accept it willingly?** Everything else followed from that answer.

## Five properties, and what each one cost

### 1. A reason is mandatory

A session cannot be created without a ticket reference or a free-text reason. It is stored
**before anything connects** — not written afterwards by whoever remembers.

This sounds trivial. It is the single most effective control in the feature. A technician who
must type a reason into a box that will be read later behaves differently from one who clicks
"connect".

### 2. The token is single-use, short-lived and leg-bound

Creating a session issues a token valid for **60 seconds** and for **one connection**, bound to
one side of the relay. The technician's token will not work on the endpoint's leg. Presenting
it twice fails.

A session URL that leaks into a chat message is useless a minute later, and useless immediately
if the technician has already connected.

### 3. Nothing is shown until the user accepts

Screen and control sessions present a prompt on the endpoint naming the technician and stating
the exact capability requested. Not a euphemism — the control prompt says the technician *will
be able to move your mouse and type*.

If the user declines, the session ends. **There is no override.** We were asked for one during
design. The answer is no, and it has to be no, because an override that exists will be used,
and a consent prompt with an override is theatre.

A visible indicator stays up for the whole session, and a notification confirms the end.

### 4. The transcript is real

For shell sessions, keystrokes are reassembled from the character stream into readable command
lines and stored with the session. Not "a shell session occurred" — the commands.

### 5. Closing the window ends the session

If the technician's socket drops, the endpoint is told immediately and the shell is terminated
after a five-second grace. Closing the browser tab is a legitimate way to end a session.

This matters more than it seems. Most "forgotten" remote sessions are not malicious; they are a
tab someone left open. Make the obvious action the safe one.

## The protocol, and a bug worth telling you about

The relay is a hand-written RFC 6455 WebSocket implementation inside the API. We chose that over
a library so that every frame, timeout and teardown path lives in one readable file — the code
that decides whether a stranger can see an employee's screen should be code you can read in an
afternoon.

That choice also gave us a bug that is worth describing, because the shape of it is instructive.

Browsers rejected every handshake. Endpoints connected perfectly. Eighty automated tests passed.

The WebSocket handshake requires the server to prove it understood the request by returning:

```
Sec-WebSocket-Accept = base64( SHA-1( Sec-WebSocket-Key + "258EAFA5-E914-47DA-95CA-C5AB0DC85B11" ) )
```

That GUID is fixed by the specification. Ours had been typed from the spec by hand, and two
characters were transposed.

Both ends of our own system agreed with each other — the agent and the test client carried the
same typo, so everything we controlled worked, and the test suite was green. Only the browser,
which implements the specification rather than our copy of it, disagreed.

**The lesson is not "do not hand-roll protocols".** It is narrower and more useful: *a test
suite that generates both sides of a protocol tests your consistency, not your correctness.*
Where a specification defines a constant, at least one end of your tests must be something you
did not write. For us that is a browser. We should have had that from the first day.

The fix also had to be staged, which is its own lesson. Shipped agents **enforce** the accept
hash, so correcting both sides at once would have knocked every deployed endpoint off the air.
The relay now signs the two legs differently — the specification's value for browsers, the old
value for agents that have not yet updated — with an explicit note in the code saying to delete
the compatibility path once the fleet has moved. Backwards compatibility that nobody has written
down becomes permanent.

## Control, and the thing that actually made it usable

Adding mouse and keyboard was, we assumed, mostly a matter of injecting events on three
platforms: the desktop portal on Linux, `SendInput` on Windows, `CGEventPost` on macOS.

It worked, and it felt terrible. Everything arrived about two seconds late, smoothly, like
watching a recording.

The instinct was to raise the frame rate. We did — from 2 frames per second to 16 — and it
changed nothing. Still two seconds behind.

The actual bug was that the sender never asked whether the link could carry what it was
producing. Frames went out on a timer. When the connection was slower than the encoder, they
queued in the socket buffer, and **a backlog like that never recovers on its own**. Every frame
added to the delay permanently. What the technician was watching was a perfectly smooth video
of a minute ago.

The fix is three lines of judgement and almost no code: before sending a frame, check how much
is still waiting to go out, and if there is a backlog, **drop the frame instead of queueing it**.

Dropping a frame costs a moment of staleness. Queueing one costs every moment from then on.
Another frame is along in a fraction of a second anyway.

Two details we got wrong first and want to save you:

**Shell output is never dropped.** The same relay carries terminal bytes, and a terminal with
holes in it is worse than a slow one. The backpressure rule applies to screen frames only.

**Do not hide the operator's own cursor.** Our first version hid it so the remote pointer would
be the only one visible. The result is that you aim with a picture that is always a frame
behind. Keep the local cursor, let the remote one follow it, and the whole thing suddenly feels
responsive — at the same frame rate.

## What we tell customers it cannot do

Three things, stated in the product rather than discovered in a proof of concept.

**macOS needs the user's permission, twice.** Screen recording, and additionally Accessibility
for control. These are user actions by Apple's design. No vendor can grant them silently, and
one claiming otherwise is describing a vulnerability.

**On Linux, the compositor is in charge, not us.** Capture and input both go through the
desktop's own portal. The user's grant is remembered with a restore token so they are not asked
every time, but the desktop can withdraw it, and that is correct.

**Do not evaluate it on the machine you are sitting at.** Capturing a screen that contains its
own live picture creates a feedback loop. It makes latency look far worse than it is, and every
first test does exactly this.

## The part that is not engineering

The design above is not primarily a security architecture. It is an argument you can make to
your staff, to a works council, and to a customer's security questionnaire, and win.

You can say: nobody can see your screen without you accepting a prompt that names them. Nobody
can start a session without writing down why. You will see an indicator the whole time. If you
say no, nothing happens, and there is no override. Everything that was typed is recorded, and
you can ask to see it.

Every one of those sentences is a technical decision with a cost. Together they are the reason
the feature gets adopted instead of quietly disabled.

Consent is not the compliance wrapper around the feature. It is the feature.

For a vendor-neutral version of these lessons, see our [secure remote support checklist](/blog/secure-remote-support-checklist). Consented remote assist (shell, screen and full control across Windows, macOS and Linux, with no VPN and no inbound firewall rule on the endpoint) is part of [GuardNexx](/guardnexx#remote-assist).
