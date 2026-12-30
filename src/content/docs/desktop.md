---
title: Desktop
description: KDE Plasma on Wayland, Firefox, Flatpak, paru, and Persian input.
order: 7
---

## KDE Plasma on Wayland

Simorgh ships a clean KDE Plasma desktop running on Wayland, with a small
set of KDE applications. It is stock Plasma, not a heavily rethemed fork —
the Simorgh identity shows up in the logo, the amber accent, the boot
splash on installed systems, and fastfetch, which displays the Simorgh
logo and system version.

## Applications

- **Firefox** as the default browser.
- **Flatpak** for sandboxed desktop apps (Discover is available from the
  [Welcome app](../welcome/)).
- **paru** as the AUR helper. As always with the AUR, review the
  PKGBUILD before building — paru shows it to you; read it.

## Persian support

Persian works out of the box:

- Keyboard layout toggle on **Alt+Shift**
- **Vazirmatn** fonts installed
- The Welcome app has a Persian right-to-left mode

## Memory: zram

Simorgh configures zram swap sized at `min(ram/2, 4GiB)` with zstd
compression, so smaller machines stay responsive without a swap partition.
