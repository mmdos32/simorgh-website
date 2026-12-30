---
title: Updating
description: One-command updates with a snapshot first, plus the daily update notification.
order: 3
---

Simorgh updates in place, straight from the official Arch repositories.
There is no separate "release upgrade" — your installed system version
rises as updates land.

## The one command

```bash
simorgh-update
```

It does two things, in order:

1. Takes a pre-update Btrfs snapshot with Snapper.
2. Runs `pacman -Syu`, syncing `core`, `extra`, and the signed
   `[simorgh]` repo (which carries only Simorgh's own packages).

If the kernel was updated, it tells you to reboot when ready. If anything
breaks, roll back to the snapshot it just took — see
[Snapshots & rollback](../snapshots-rollback/).

## Daily notification

A daily check looks for available updates and notifies you on the desktop.
It only notifies: no telemetry, no forced updates, nothing installs itself.
You decide when to run `simorgh-update`.

## Housekeeping

The pacman package cache is cleaned weekly with `paccache`, keeping the
two most recent versions of each package — enough to downgrade if you ever
need to, without the cache growing forever.

## Older installs

Installs from the first ISO can enable the signed update channel with one
command:

```bash
curl -fsSL https://simorgh.hesabist-app.ir/enable-updates.sh | sh
```

The script verifies the signing key fingerprint, adds the `[simorgh]`
repo, and installs the update tooling. It is idempotent, so running it
twice is harmless.
