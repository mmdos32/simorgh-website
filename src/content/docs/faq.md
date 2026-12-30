---
title: FAQ
description: Short answers to the questions people actually ask.
order: 9
---

## Is Simorgh a fork of Arch?

No. It is a remaster: Arch's own packages from the official repositories,
installed and configured for you, plus a small signed `[simorgh]` repo
that carries only Simorgh's own packages. pacman works exactly as it does
on Arch.

## Does it collect telemetry?

No. No telemetry, no ads, no forced updates. A daily check can notify you
that updates are available; installing them is always your decision.

## Why is the ISO in two parts?

GitHub limits release assets to 2 GiB per file and the ISO is bigger. The
release includes `download-simorgh.sh`, which joins the parts and verifies
the sha256 checksum. See the [Download](../../download/) page.

## What happens if an update breaks my system?

Roll back: `sudo simorgh-rollback <n>`. A snapshot is taken automatically
before every `simorgh-update`, your `/home` is preserved, and the
`linux-lts` fallback kernel covers kernel trouble. Details in
[Snapshots & rollback](../snapshots-rollback/).

## Can I use the AUR?

Yes — paru is included. Review PKGBUILDs before building, as on any Arch
system.

## Is it ready for my main machine?

Not yet, honestly. Simorgh is experimental: VM-tested, real hardware not
yet verified, UEFI-only, and Secure Boot unsupported in v1. Try it in a
virtual machine, follow along, and wait for a non-experimental release
before trusting it with your only computer.

## What license is it under?

MIT. The source is on
[GitHub](https://github.com/mmdos32/simorgh).
