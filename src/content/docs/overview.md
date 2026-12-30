---
title: Overview
description: What Simorgh is, what it is not, and the principles behind it.
order: 1
---

Simorgh is an **Arch Linux remaster**: Arch itself, with a KDE Plasma
desktop on Wayland, a graphical installer, Btrfs snapshots, and a small set
of Simorgh tools on top. It is not a fork of Arch and it does not replace
Arch's infrastructure.

## Principles

- **Official Arch repositories.** Packages come from Arch's own repos via
  pacman. The signed `[simorgh]` repository carries only Simorgh's own
  packages (`simorgh-keyring`, `simorgh-core`, `simorgh-welcome`).
- **No telemetry, no ads, no forced updates.** Nothing phones home, nothing
  is advertised, and updates happen when you run them. A daily check can
  *notify* you that updates exist; it never installs them for you.
- **Snapshots underneath everything.** The system lives on Btrfs with
  Snapper snapshots, so a bad update can be rolled back.
- **MIT licensed.** The whole project is open source under the MIT license.

## What you get

| Piece | Choice |
| --- | --- |
| Base | Arch Linux (official repos, pacman) |
| Desktop | KDE Plasma on Wayland |
| Installer | Calamares |
| Filesystem | Btrfs (`@`, `@home`, `@var_log`, `@snapshots`, zstd) + ext4 `/boot` |
| Browser | Firefox |
| Extras | Flatpak, paru (AUR helper) |
| Fallback kernel | linux-lts |

## Honest status

Simorgh is **experimental**. The current ISO is tested in virtual machines
and has not yet been verified on real hardware. It is UEFI-only, and Secure
Boot is not supported in v1. Treat it as a system to explore in a VM first.

Next: [Install](../install/) or check the [Requirements](../requirements/).
