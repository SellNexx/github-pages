---
title: 'Your Audit Log Is Not Evidence'
seoTitle: 'Tamper-Evident Audit Logs: Hash Chains & Merkle Seals | SellNexx'
description: 'Why a database audit table is not evidence, and how a hash chain, Merkle seals and a signed seal chain make log tampering detectable. With the trade-offs we chose.'
excerpt: 'Why we built a Merkle seal chain instead of another database table, what verification actually does, and what this design does not solve.'
date: 2026-12-13T01:00:00Z
author: 'SellNexx Engineering'
category: 'Compliance & Privacy'
product: 'guardnexx'
image: '/images/blog/tamper-evident-audit-log-1600.webp'
imageAlt: 'Illustration of a tamper-evident audit log: audit events linked in a hash chain, folded into a Merkle tree, and sealed with a signature whose key is held outside the database.'
ogImage: '/og/blog-tamper-evident-audit-log.png'
keywords:
  - tamper-evident audit log
  - immutable audit log
  - audit log integrity
  - hash chain audit trail
  - Merkle tree log
  - log tampering detection
  - audit trail evidence
takeaways:
  - 'In most products the audit log is an ordinary database table, so deleting or editing a row leaves no trace.'
  - 'A per-event hash chain makes tampering visible, but someone with database write access can recompute it.'
  - 'Merkle seals commit to batches of events in chain order; a signed seal chain, keyed outside the database, is what an attacker cannot rebuild.'
  - 'Verification should recompute everything and report the exact event where the chain breaks, not read a stored flag.'
  - 'This design detects tampering; it does not prevent it, prove where data is hosted, or protect a key stored next to the database.'
faq:
  - q: 'What is a tamper-evident audit log?'
    a: 'A tamper-evident audit log is one where altering or deleting an entry cannot be done without detection. It does not stop someone with write access from changing data, but any change breaks a cryptographic structure that verification can check.'
  - q: 'Is a hash chain enough to protect audit logs?'
    a: 'No. A hash chain shows that entries were changed, but if the chain is stored in the same database, an attacker with write access can alter an entry and recompute every later hash. A signature with a key held outside the database closes that gap.'
  - q: 'Why use HMAC instead of a public-key signature for audit seals?'
    a: 'When the signer and verifier are the same deployment, an HMAC gives the same tamper evidence at much lower cost per seal. If you need proof to a third party who does not trust the operator, external anchoring is the better answer.'
  - q: 'How long should audit logs be kept?'
    a: 'At least as long as your obligations require. In India, the CERT-In directions require logs of ICT systems to be kept for a rolling 180 days, and other rules can require longer. A chained log is easiest to defend if it is never pruned.'
sources:
  - title: 'FIPS 180-4: Secure Hash Standard (SHS)'
    url: 'https://csrc.nist.gov/pubs/fips/180-4/upd1/final'
    publisher: 'NIST'
  - title: 'RFC 2104: HMAC: Keyed-Hashing for Message Authentication'
    url: 'https://www.rfc-editor.org/rfc/rfc2104'
    publisher: 'IETF / RFC Editor'
  - title: 'SP 800-92: Guide to Computer Security Log Management'
    url: 'https://csrc.nist.gov/pubs/sp/800/92/final'
    publisher: 'NIST'
  - title: 'Directions under section 70B(6) of the IT Act, 2000 (28 April 2022)'
    url: 'https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf'
    publisher: 'CERT-In'
---

Every security product has an audit log. Open the documentation of any of them and you will
find a page describing how thoroughly it records what administrators do.

Then look at where it is stored. It is a table. `audit_events`, probably, with an `id`, an
`actor`, an `action` and a `created_at`.

Ask the question that matters: **what happens if someone deletes a row?**

In almost every product, the honest answer is *nothing*. The row is gone. No alarm, no gap, no
trace. The next row's identifier might be higher than you expect, if you are using a sequence
and somebody thinks to check, which nobody does.

An auditor who understands this will not accept the log as evidence. After an incident, neither
will a regulator. And the person most likely to delete the inconvenient row is precisely the
person with database access — which is to say, an administrator or whoever has compromised one.

So we built something else.

## Three layers, each closing the previous one's gap

### Layer 1 — a per-event hash chain

Each event commits to its predecessor:

```
hash(n) = SHA-256( hash(n-1) | id | actor | action | target | meta | createdAt )
```

Now deleting event *n* is no longer free. Event *n+1* contains a hash of event *n*, so removing
it leaves `hash(n+1)` pointing at something that is not there. Altering event *n* changes its
hash, which invalidates `hash(n+1)`, which invalidates `hash(n+2)`, and so on to the end of the
chain.

This is a real improvement. It is also not enough.

The chain is computed by the application and stored in the same database as the events. An
attacker with write access can alter an event **and recompute every subsequent hash**. It is
tedious. It is not hard. The chain verifies perfectly afterwards.

### Layer 2 — Merkle seals

Periodically, events that have not yet been sealed are gathered **in chain order** and folded
into a Merkle tree. The leaves are the event hashes; the tree is reduced pairwise until a single
root hash remains.

Chain order, not timestamp order. This matters more than it sounds: the root depends on leaf
order, so two processes sealing the same events in different orders would produce different
roots and a verification that fails for no good reason. Timestamps are not reliably ordered
under concurrency. The chain is.

A Merkle root is a compact commitment to a batch: one hash that proves the whole set. But on its
own it has the same weakness as layer 1 — it is stored next to the data it commits to, so it can
be recomputed.

### Layer 3 — the signed seal chain

This is the layer that actually does the work.

```
sealHash(n) = SHA-256( sealHash(n-1) | merkleRoot | fromId | toId | count )
signature   = HMAC-SHA256( serverKey, sealHash(n) )
```

Two things are happening.

First, the seals **chain to each other**. Seal *n* commits to seal *n−1*. Breaking one batch
breaks every batch after it, not just its own.

Second — and this is the point of the entire design — **the signing key is not in the
database.**

An attacker with full read and write access to the database can now:

- alter an event,
- recompute its hash,
- recompute every subsequent event hash,
- recompute the Merkle root,
- recompute the seal hash,

and then stop. They cannot produce the signature, because the key is not there. The seal is
provably wrong, and the verification says exactly which one and exactly where.

## What verification actually does

It is not a stored flag that says "verified". A flag can be set.

Verification **recomputes the entire structure from the stored events**: every event hash, every
Merkle root, every seal hash, and every signature. It then reports whether the chain holds and,
if not, the precise event at which it stopped holding.

That last part is worth dwelling on. A binary "tampering detected" tells an incident responder
almost nothing. "The chain is intact through event 48,201 and breaks at 48,202, sealed at
03:14" tells them when, and usually who.

In practice this is the most useful thing to do in front of an auditor. Run it live. It takes
about a minute. The conversation about whether your logs can be trusted tends to end there.

## The design decisions we would defend

**Why HMAC rather than a public-key signature?** We considered Ed25519, which we do use for
licence signing precisely because there the verifier must not be able to sign. For audit seals
the verifier and the signer are the same deployment, so a symmetric MAC gives the same tamper
evidence at a fraction of the cost per seal. The security property we need is *detection by the
operator*, not *proof to a third party who distrusts the operator*. If a customer needs the
latter, external anchoring is the right answer, not swapping the algorithm.

**Why seal in batches rather than per event?** Building a Merkle tree per event is a tree of
one, which is just the event hash again. Batching gives the seal chain something to commit to
and keeps the work off the request path. We cap the batch size so that a long-idle tenant with
a sudden burst does not build an enormous tree in one pass and block the event loop.

**Why never prune?** Because the chain is only as strong as its continuity, and because the
[CERT-In directions require 180 days of logs](/blog/cert-in-log-retention) anyway. Deletion would need a rule for rewriting
the chain across a deleted span — and any such rule is an attack. Disk is cheaper than the
argument.

## What this does not solve

Three things, which we state in the product rather than leaving to discovery.

**It does not stop tampering. It detects it.** Someone with write access to the database can
still alter a row. They cannot do so *quietly*. That is a different and more achievable
property, and it is the one every log-integrity scheme actually provides, whatever the marketing
says.

**It does not prove where the data is hosted.** We measure retention — the age of the oldest
retained event — because that is a fact about the data. Jurisdiction is a fact about your
deployment, and a product that claimed to attest to it would be lying. The compliance view says
so on the control itself.

**It does not make the key safe on its own.** The whole design rests on the signing key not
being in the database. Put it in the same backup as the database dump and you have rebuilt the
original problem with extra steps. Store it separately, and treat it as the crown jewel, because
it is.

## Why we think this is table stakes

Nothing here is novel. Merkle trees are from 1979. Hash chains are older than most of the people
reading this.

What is unusual is doing it at all. The reason most products do not is that an audit log looks
finished the moment it records things. You only discover it was never evidence at the worst
possible moment — in front of an auditor, or after an incident, when you need to prove what did
and did not happen and realise you cannot.

Three layers of hashing and one key held somewhere else. It is a week of work. It is the
difference between a log and evidence.

If you are working through log requirements for India specifically, our [DPDP compliance checklist](/blog/dpdp-compliance-checklist) and guide to [CERT-In log retention](/blog/cert-in-log-retention) cover the obligations this design is built to support. The Audit Vault is part of every [GuardNexx](/guardnexx#autonomous-defense) deployment, and verification can be run on demand from the console.
