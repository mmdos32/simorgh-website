---
title: Requirements
description: Firmware, hardware, and what is not supported yet.
order: 8
---

## Minimums and recommendations

| | Requirement |
| --- | --- |
| Firmware | UEFI only |
| CPU | 64-bit x86_64 |
| Memory | 4 GiB RAM recommended |
| Disk | 25 GiB or more recommended |
| Network | Internet for updates and bundles |

zram swap (`min(ram/2, 4GiB)`, zstd) helps on machines with less memory,
and the Btrfs layout with zstd compression keeps disk usage modest.

## Not supported in v1

- **Legacy BIOS boot.** Simorgh is UEFI-only.
- **Secure Boot.** Not supported in v1 — disable it in firmware settings.
- **NVIDIA proprietary driver in the ISO.** The live image uses open
  drivers; the proprietary driver is a one-click install from the
  [Welcome app](../welcome/) after installation.
- **Real hardware, officially.** The current release is VM-tested and not
  yet verified on physical machines. It may well work, but it is not
  promised yet.

## Virtual machines

Any modern hypervisor works for testing. Give the VM UEFI firmware, at
least 4 GiB of RAM, and a 25 GiB virtual disk, and follow the
[Install](../install/) guide as usual.
