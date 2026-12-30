---
title: simorgh-doctor
description: A built-in health check that runs without sudo and reports plainly.
order: 6
---

`simorgh-doctor` checks the health of your system and reports what it
finds in plain language:

```bash
simorgh-doctor
```

It runs **without sudo** — it only reads. Among other things it checks:

- Package database consistency and pending `.pacnew` files
- Failed systemd units (system and user)
- Snapshot service and recent snapshots
- Disk usage and Btrfs health
- Update channel configuration (the `[simorgh]` repo and signing key)
- zram swap status
- Network, audio, fonts, and locale basics

Each check prints an `[ OK ]` line or a clear warning with a hint on what
to do next. Run it after a big update, after a rollback, or whenever
something feels off — it is the fastest way to see the state of the whole
system at once.
