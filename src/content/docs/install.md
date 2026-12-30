---
title: Install
description: Download the ISO, write it to a USB stick, and install with Calamares.
order: 2
---

> Simorgh is experimental and VM-tested. Real hardware is not yet verified,
> installation is UEFI-only, and Secure Boot is not supported in v1. Try it
> in a virtual machine first, and back up anything important.

## 1. Download the ISO

The ISO is larger than GitHub's 2 GiB per-file release limit, so it ships
in two parts with a `download-simorgh.sh` script that joins them and
verifies the sha256 checksum. See the [Download](../../download/) page.

## 2. Write it to a USB stick

Use your favourite imaging tool, or `dd` on Linux (double-check the device
name — this overwrites the target completely):

```bash
sudo dd if=simorgh-*.iso of=/dev/sdX bs=4M status=progress oflag=sync
```

## 3. Boot and install

Boot from the USB stick in UEFI mode. The live session opens the
**Calamares** installer, which walks you through language, keyboard,
partitioning, user account, and summary before installing.

The default layout is fixed and snapshot-friendly:

- Btrfs root with subvolumes `@`, `@home`, `@var_log`, and `@snapshots`,
  compressed with zstd
- A separate ext4 `/boot` partition
- `linux-lts` installed alongside the main kernel as a fallback

## 4. First boot

On first login the [Welcome app](../welcome/) offers optional bundles
(gaming, printer, virtualization, creator, backup, and more). Nothing is
installed without your confirmation.

Then check the system is healthy:

```bash
simorgh-doctor
```

And when you are ready for your first update, see [Updating](../updating/).
