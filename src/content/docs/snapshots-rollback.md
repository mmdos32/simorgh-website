---
title: Snapshots & Rollback
description: Btrfs subvolumes, Snapper snapshots, and rolling back a bad update.
order: 4
---

Simorgh's safety net is Btrfs. The root filesystem is split into
subvolumes:

| Subvolume | Mounted at | In snapshots? |
| --- | --- | --- |
| `@` | `/` | Yes — this is what rolls back |
| `@home` | `/home` | No — preserved across rollbacks |
| `@var_log` | `/var/log` | No — logs survive for debugging |
| `@snapshots` | `/.snapshots` | Holds the snapshots themselves |

Compression is zstd, and `/boot` is a separate ext4 partition.

## When snapshots are taken

- Automatically before every `simorgh-update`.
- On a schedule by Snapper's timers.
- Manually, whenever you like, with Snapper's own commands.

## Rolling back

```bash
sudo simorgh-rollback <n>
```

Replace `<n>` with the snapshot number (list them with
`snapper list`). The rollback restores the system subvolume from that
snapshot and takes effect on the next boot. You can also pick a snapshot
from the boot menu.

Two things to know:

- **`/home` is preserved.** Your files, settings, and documents are not
  touched by a rollback.
- **Kernels are not rolled back.** `/boot` is ext4, outside the snapshots,
  so the kernel stays at its current version. If a kernel update is the
  problem, boot the `linux-lts` fallback kernel from the boot menu instead.
