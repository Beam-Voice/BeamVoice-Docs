---
title: Updating
description: Keep the BeamVoice plugin and client mod up to date from the server console.
---

## Update

1. Type `voice update` in the server console. It downloads the latest release of the server plugin and the client mod, and installs both in the background: the command answers at once, and the result shows in the console when it is done, usually after a few seconds.
2. Once the result says the new version is installed, restart the server.

Your `configs/BeamVoice.toml` is kept, and new options are added to it.

- `voice update check` only tells you if a new version is out. It also answers at once and prints the result a few seconds later.
- `voice update force` reinstalls, even on the same version.

Only one `voice update` runs at a time. If you type it again before the result shows, BeamVoice refuses it and the first one carries on.

:::note
The server plugin and the client mod are always released together, with the same version. Keep them in sync if you update by hand.
:::

## Update warnings

BeamVoice checks for a new version every hour and prints a red message in the console when one is out. Set `check_updates = false` in the config and restart the server to turn it off. The check only runs on a release version.

## Versions

`voice version` shows one of these:

| Version | Meaning |
|---|---|
| `v1.2.0` | A release. |
| `dev-1a2b3c4` or `git checkout` | A development build, from CI or a git checkout. |
| Unknown | Installed by hand from an older release. |

On a development build or an unknown version, `voice update` asks you to run `voice update force` before it replaces your install.

## Update by hand

A plugin older than v1.2.0 has no `voice update`, so update it this way once. Run the install line from [Install the plugin](/server/install/) again, or download the new zips from the [server releases](https://github.com/Beam-Voice/BeamVoice-Server/releases) and the [client releases](https://github.com/Beam-Voice/BeamVoice-Client/releases).
