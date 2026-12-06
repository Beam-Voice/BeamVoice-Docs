---
title: Commands
description: BeamVoice commands for the server console and the game chat.
---

## Server console

| Command | What it does |
|---|---|
| `voice status` | Tells you if the voice chat is enabled. |
| `voice players` | Lists the players in the voice chat, with their group and voice access. See [below](#voice-players). |
| `voice doctor` | Checks your setup and tells you what to fix. Start here when the voice chat does not work. See [below](#voice-doctor). |
| `voice version` | Shows the installed BeamVoice version and the version of the client mod. It is also printed when the server starts. |
| `voice update` | Installs the latest release. `voice update check` only checks, `voice update force` reinstalls. The command answers at once and prints the result in the console when it is done. See [Updating](/server/updating/). |
| `voice reauth` | Connects the server to BeamVoice again, for example after a key change that failed. Like a key change, it restarts the voice chat even when it works: every player is removed from it and has to type `/vc` to join again, and the group chats are deleted. |

`voice` alone lists these commands.

### `voice players`

```txt
3 players in the voice chat (plan limit: 32):
[0] Alice: page connected, can talk, group "Team" (speaker)
[1] Bob: page connected, can talk, group "Team" (listener)
[2] Carol: page not connected, listen only, no group
Not in the voice chat: [3] Dave, [4] Eve (not allowed in the voice chat)
```

The first line counts the players in the voice chat, with the player limit of your plan. Then one line per player, with their id and name:

- **page connected** or **page not connected**: whether the player's voice page is open in their browser (*page status unknown* when the audio node does not report it).
- **can talk** or **listen only**: the voice access other plugins can set through the [API](/api/functions/#beamvoicesetvoiceaccessplayerid-access). A listen only player hears the others, but nobody hears them.
- **group "Team" (speaker)**: their group chat and their role in it (a listener hears the group but cannot talk in it), or **no group**.

The last line lists the players on the server who are not in the voice chat, followed by *(listen only)* or *(not allowed in the voice chat)* when their voice access is restricted. While the voice chat is disabled, the command says so and only lists the players with a restricted voice access.

### `voice doctor`

Checks your setup and prints one line per check, then a summary. Each line starts with **[OK]**, **[WARN]** (something to check) or **[FAIL]** (something to fix), and says what to do when something is wrong.

```txt
[OK] Config: configs/BeamVoice.toml is valid.
[FAIL] Key: authentication failed, the auth server refused the key: invalid or inactive key (HTTP 401), check it on https://beamvoice.net.
[FAIL] Audio node: not connected, no valid authentication (see Key). Run voice reauth to retry once fixed.
[OK] Client mod: 1.2.0 (Resources/Client/BeamVoice.zip).
[WARN] Updates: v1.2.1 is out (installed v1.2.0), run voice update.
2 problems, 1 warning.
```

| Line | What it checks |
|---|---|
| Config | `configs/BeamVoice.toml`: syntax errors, misspelled options or sections, and wrong values. |
| Key | That a key is set and has the right format, then the last answer of the BeamVoice auth server, with its reason when it refused the key. |
| Plan | That your plan includes the audio effects or radio sounds you turned on. Shown only when it does not: they stay off. |
| Audio node | The connection to the voice service: time since its last answer and round trip time, or why it is down and when BeamVoice retries. |
| Player limit | That `MaxPlayers` in `ServerConfig.toml` is not above the player limit of your plan. Shown only when it is. |
| Client mod | The `BeamVoice.zip` your players download, and that its version matches the plugin. |
| Updates | Asks GitHub for the latest release, even with `check_updates = false`, so the command can take a few seconds. |

`voice doctor` does not reconnect anything: the Key and Audio node lines show the last connection attempt. Once you have fixed the problem, save the config or run `voice reauth`, then run `voice doctor` again.

## Game chat

| Command | What it does |
|---|---|
| `/vc` or `/voice` | Joins the voice chat, or leaves it if you are already in. |

Group chats have no built-in commands: they come from other plugins on your server, through the [Lua API](/api/).
