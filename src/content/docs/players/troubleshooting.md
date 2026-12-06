---
title: Troubleshooting
description: What to do when the voice page doesn't open, nobody hears you or the game chat shows an error.
---

## The voice page doesn't open

- Type `/vc` in the game chat. If you were already in, type it twice: once to leave, once to join again.
- If your browser shows **No Voice Chat Session**, the page was opened without the link from the game. Use `/vc` again so the game opens it with your session.
- If **Join Voice Chat** does nothing or shows *Microphone access denied* or *Could not access microphone*, your browser is blocking the microphone or no microphone is plugged in. Plug one in, or allow the microphone for audio.beamvoice.net in your browser's site settings, then click again.

## Nobody hears me

- Check that your browser has access to the microphone, and that the right one is picked under **Input Device**.
- Raise **Microphone Sensitivity** if your mic only opens when you shout.
- With **Push to Talk** on, you have to hold the key you bound in the game.
- Check that you are not muted with the **Toggle Mute** key or the mic button of the **VoiceChat** tab: the page then shows **Muted** next to the button.
- If you are in a group chat, the **Toggle Mute (Group Chat)** key may have muted you in the group.
- In a **Closed channel**, you only hear your group and only your group hears you, not the players nearby. If the **GroupChat** tab shows **Listener**, you can hear the group but not talk in it.
- If the voice page shows **Muted by server** next to the mic button, the server lets you listen but not talk.

## I hear nobody

- Check the **global volume** slider and the **Output Device**.
- The other players have to be in the voice chat and close enough to you.
- In a group chat, the **Deafen (Group Chat)** key cuts the sound of the group.

## Messages in the game chat

| Message | What it means |
|---|---|
| You are already in the voice chat! | The voice service still has you from an earlier connection. Wait a few seconds, then type `/vc` again. |
| The voice chat is currently full. Please try again later. | The server reached the player limit of its BeamVoice plan. |
| Voice chat is currently unavailable on this server. | The voice chat is down on this server. It usually comes back on its own. |
| You are not allowed to use the voice chat on this server. | The server blocked your access to the voice chat. |
| Voice chat is temporarily unavailable for you on this server. | The server gave you a listen-only access that it cannot apply right now. |
| Failed to join the voice chat, please try again later. | Something went wrong on the way. Try `/vc` again in a moment. |
| Voice chat has been temporarily disabled due to issues. | The voice chat went down on this server and everyone was disconnected from it. When the game chat shows *Voice chat is enabled on this server!*, type `/vc` to join again. |
| Voice chat is restarting to apply new settings... | The server changed its BeamVoice settings and everyone was disconnected from the voice chat. When the game chat shows *Voice chat is enabled on this server!*, type `/vc` to join again. |

## Messages on the voice page

| Message | What it means |
|---|---|
| Connection lost. Trying to reconnect... | The page lost its connection and tries again by itself. Keep the tab open. |
| Player already connected from another session | The voice chat is already open in another tab or browser. Close this one and use the other. |
| Stale token - please rejoin | This tab comes from an older join. Close it and use the tab the game opened last. |
| Player not registered | You are no longer in the voice chat. Type `/vc` in the game chat to join again. |
| You have been disconnected from voice chat | You left the voice chat, or the server took you out of it. Type `/vc` to join again. |
| Another server has taken this server's place. Please rejoin the voice chat. | The game server reconnected to the voice service, for example after a change to its settings. Type `/vc` in the game chat to join again. |
| The game server has shut down | The game server stopped or lost its link to the voice service. When it is back, join again with `/vc`. |

## Still stuck?

Check the [service status](https://status.beamvoice.net), then ask on the [BeamVoice Discord](https://discord.gg/R2cKkmrVFA). If the problem is with one server, its staff can check the BeamVoice logs in the server console.
