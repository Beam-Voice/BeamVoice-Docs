---
title: Configuration
description: Every setting of configs/BeamVoice.toml, the BeamVoice config file of your BeamMP server.
---

BeamVoice creates `configs/BeamVoice.toml` the first time the server starts. Save the file and BeamVoice applies the changes: the key, distance and audio settings reconnect the voice chat. Your players see *Voice chat is restarting to apply new settings...*, everyone is removed from the voice chat and the group chats are deleted. Once it is back, the game chat shows *Voice chat is enabled on this server! Use /vc to join the voice chat.* and players type `/vc` to join again.

New options are added to your file when you update BeamVoice, with their default value.

## General

| Option | Default | Description |
|---|---|---|
| `key` | `"change-me"` | Your [server key](/server/key/). |
| `debug` | `false` | More details in the console logs. |
| `check_updates` | `true` | Checks for a new BeamVoice version every hour and warns in the console. Restart the server after changing it. See [Updating](/server/updating/). |

## `[distance]`

| Option | Default | Description |
|---|---|---|
| `min` | `30` | Distance, in meters, at which a voice starts to fade. |
| `max` | `100` | Distance at which players stop hearing each other. Must be bigger than `min` (and `min` 0 or more), otherwise the voice chat does not start. |
| `hide_distance` | `false` | Hides the distance to each player on the voice page. |

## `[audio]`

| Option | Default | Description |
|---|---|---|
| `enable_effects` | `false` | Environmental effects: Doppler, reverb in enclosed places (tunnels, parking garages) and muffled voices underwater. Needs a plan with audio effects. |
| `doppler_scale` | `1.0` | Strength of the Doppler effect, from `0` (no pitch shift) to `10`. Needs `enable_effects`. |
| `radio_sfx` | `"off"` | Radio sounds in group chats when a member starts and stops talking: `"off"`, `"talkie"`, `"police"`, `"cb"` or `"race"` (a short three-note chime, like a racing team radio). Needs a plan with audio effects, works even when `enable_effects` is off. |

## `[nametags]`

| Option | Default | Description |
|---|---|---|
| `speaking_colors` | `true` | Colors the nametags while players talk: green by proximity, blue in a group. |

## `[api]`

What other server plugins may know about your players' voice. Both are off by default for privacy, see [Privacy](/api/#privacy).

| Option | Default | Description |
|---|---|---|
| `speaking_state` | `false` | Lets plugins see who is talking. |
| `voice_keys` | `false` | Lets plugins see BeamVoice key presses: push to talk, mute, group mute and deafen. |

## Default file

```toml title="configs/BeamVoice.toml"
key = "change-me"
debug = false
check_updates = true

[distance]
min = 30
max = 100
hide_distance = false

[audio]
enable_effects = false
doppler_scale = 1.0
radio_sfx = "off"

[nametags]
speaking_colors = true

[api]
speaking_state = false
voice_keys = false
```
