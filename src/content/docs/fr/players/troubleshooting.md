---
title: Dépannage
description: Que faire quand la page vocale ne s'ouvre pas, que personne ne vous entend ou que le chat du jeu affiche une erreur.
---

## La page vocale ne s'ouvre pas

- Tapez `/vc` dans le chat du jeu. Si vous étiez déjà connecté, tapez-le deux fois : une fois pour quitter, une fois pour rejoindre à nouveau.
- Si votre navigateur affiche **No Voice Chat Session**, la page a été ouverte sans le lien venant du jeu. Tapez à nouveau `/vc` pour que le jeu l'ouvre avec votre session.
- Si **Join Voice Chat** ne fait rien ou affiche *Microphone access denied* ou *Could not access microphone*, votre navigateur bloque le micro ou aucun micro n'est branché. Branchez-en un, ou autorisez le micro pour audio.beamvoice.net dans les paramètres du site de votre navigateur, puis cliquez à nouveau.

## Personne ne m'entend

- Vérifiez que votre navigateur a accès au micro, et que le bon micro est choisi dans **Input Device**.
- Augmentez **Microphone Sensitivity** si votre micro ne s'ouvre que lorsque vous criez.
- Avec **Push to Talk** activé, vous devez maintenir la touche assignée dans le jeu.
- Vérifiez que vous n'avez pas coupé votre micro avec la touche **Toggle Mute** ou le bouton micro de l'onglet **VoiceChat** : la page affiche alors **Muted** à côté du bouton.
- Si vous êtes dans un chat de groupe, la touche **Toggle Mute (Group Chat)** a peut-être coupé votre micro dans le groupe.
- Dans un **Closed channel**, vous n'entendez que votre groupe et seul votre groupe vous entend, pas les joueurs à proximité. Si l'onglet **GroupChat** affiche **Listener**, vous entendez le groupe mais ne pouvez pas y parler.
- Si la page vocale affiche **Muted by server** à côté du bouton micro, le serveur vous laisse écouter, mais pas parler.

## Je n'entends personne

- Vérifiez le curseur de **volume global** et le réglage **Output Device**.
- Les autres joueurs doivent être dans le chat vocal et assez proches de vous.
- Dans un chat de groupe, la touche **Deafen (Group Chat)** coupe le son du groupe.

## Messages dans le chat du jeu

| Message | Signification |
|---|---|
| You are already in the voice chat! | Le service vocal vous voit encore connecté depuis une connexion précédente. Attendez quelques secondes, puis retapez `/vc`. |
| The voice chat is currently full. Please try again later. | Le serveur a atteint la limite de joueurs de son plan BeamVoice. |
| Voice chat is currently unavailable on this server. | Le chat vocal est indisponible sur ce serveur. Il revient généralement tout seul. |
| You are not allowed to use the voice chat on this server. | Le serveur a bloqué votre accès au chat vocal. |
| Voice chat is temporarily unavailable for you on this server. | Le serveur vous a donné un accès en écoute seule qu'il ne peut pas appliquer pour le moment. |
| Failed to join the voice chat, please try again later. | Une erreur est survenue pendant la connexion. Retapez `/vc` dans un instant. |
| Voice chat has been temporarily disabled due to issues. | Le chat vocal est tombé en panne sur ce serveur et tout le monde en a été déconnecté. Quand le chat du jeu affiche *Voice chat is enabled on this server!*, tapez `/vc` pour rejoindre à nouveau. |
| Voice chat is restarting to apply new settings... | Le serveur a modifié ses réglages BeamVoice et tout le monde a été déconnecté du chat vocal. Quand le chat du jeu affiche *Voice chat is enabled on this server!*, tapez `/vc` pour rejoindre à nouveau. |

## Messages sur la page vocale

| Message | Signification |
|---|---|
| Connection lost. Trying to reconnect... | La page a perdu la connexion et réessaie toute seule. Gardez l'onglet ouvert. |
| Player already connected from another session | Le chat vocal est déjà ouvert dans un autre onglet ou navigateur. Fermez celui-ci et utilisez l'autre. |
| Stale token - please rejoin | Cet onglet vient d'une connexion plus ancienne. Fermez-le et utilisez le dernier onglet ouvert par le jeu. |
| Player not registered | Vous n'êtes plus dans le chat vocal. Tapez `/vc` dans le chat du jeu pour rejoindre à nouveau. |
| You have been disconnected from voice chat | Vous avez quitté le chat vocal, ou le serveur vous en a retiré. Tapez `/vc` pour rejoindre à nouveau. |
| Another server has taken this server's place. Please rejoin the voice chat. | Le serveur de jeu s'est reconnecté au service vocal, par exemple après une modification de ses réglages. Tapez `/vc` dans le chat du jeu pour rejoindre à nouveau. |
| The game server has shut down | Le serveur de jeu s'est arrêté ou a perdu sa connexion au service vocal. Quand il est de retour, rejoignez à nouveau avec `/vc`. |

## Toujours bloqué ?

Consultez l'[état du service](https://status.beamvoice.net), puis posez votre question sur le [Discord BeamVoice](https://discord.gg/R2cKkmrVFA). Si le problème concerne un seul serveur, son staff peut consulter les logs BeamVoice dans la console du serveur.
