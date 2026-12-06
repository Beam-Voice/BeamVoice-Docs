---
title: Error codes
description: The error codes the BeamVoice Lua API returns, and what they mean.
---

Error codes are strings, also listed in the `BeamVoice.error` table (`BeamVoice.error.groupNotFound == "groupNotFound"`). Treat a code you don't know like `unknownError`.

| Code | Meaning |
|---|---|
| `notReady` | The BeamVoice plugin is not loaded (yet), did not answer, or is too old for this file (see [Compatibility](/api/#compatibility)). The next call tries again. |
| `incompatible` | The BeamVoice plugin answered that it is not compatible with this file. The API stays disabled (`isDisabled()` is `true`). |
| `timeout` | No answer in time. For a change, the result is unknown (see [Timeouts](/api/#timeouts)). |
| `unsupported` | The installed BeamVoice plugin or its audio node is too old for this function or option. |
| `serviceDown` | The voice chat is currently unavailable on this server. |
| `invalidArgument` | Wrong argument: type, unknown value, group name empty or longer than 100 characters... |
| `playerNotFound` | No such player on the game server. |
| `playerNotInVoice` | The player is not in the voice chat. |
| `alreadyInVoice` | The player is already in the voice chat. |
| `accessDenied` | The player's voice access is `"none"`. |
| `groupNotFound` | No such group (deleted, or created before BeamVoice reconnected). |
| `groupCapReached` | The group limit of the BeamVoice plan is reached (`maxGroups`). |
| `featureNotInPlan` | The server's BeamVoice plan does not include this feature. |
| `featureDisabled` | The server owner has not turned this on in the BeamVoice config (`api.speaking_state` for the speaking functions, `audio.radio_sfx` for radio presets, both off by default). |
| `unknownError` | Anything else. The BeamVoice console logs usually say more. |
