---
title: Événements
description: Réagissez depuis votre plugin aux joueurs qui rejoignent ou quittent le chat vocal, aux changements de groupe et aux touches vocales.
---

```lua
BeamVoice.on("playerLeftVoice", function(playerId, reason)
    print(MP.GetPlayerName(playerId) .. " left the voice chat (" .. reason .. ")")
end)
```

Vous pouvez appeler `BeamVoice.on(event, listener)` à tout moment, même avant le chargement de BeamVoice. Enregistrer deux fois la même fonction pour un événement n'a aucun effet. Les listeners (« fonctions d'écoute ») s'exécutent dans votre plugin, peu après le changement (un appel fait depuis un listener peut donc déjà voir un état plus récent). Une erreur dans un listener est journalisée et n'interrompt pas les autres listeners. Vous pouvez appeler l'API depuis un listener. Pour arrêter d'écouter un événement, ou si vous modifiez votre plugin pendant que le serveur tourne, voir [Retirer des listeners](#retirer-des-listeners).

| Événement | Arguments | Quand |
|---|---|---|
| `serviceStateChanged` | `enabled` (booléen), `epoch` (nombre) | Le chat vocal devient indisponible, ou devient disponible après une (re)connexion (nouvel epoch). |
| `playerJoinedVoice` | `playerId` | Un joueur a rejoint le chat vocal. |
| `playerLeftVoice` | `playerId`, `reason` | Un joueur a quitté le chat vocal. `reason` : `"left"` (il a de nouveau utilisé `/vc`), `"disconnected"` (il a quitté le serveur de jeu), `"timeout"` (son jeu a cessé d'envoyer des positions), `"kicked"` (accès vocal passé à `"none"`), `"serviceDown"` (le chat vocal est devenu indisponible ou s'est reconnecté). |
| `audioConnectedChanged` | `playerId`, `connected` (booléen) | La page vocale du joueur s'est connectée ou déconnectée. Nécessite la capacité `presence`. |
| `speakingChanged` | `playerId`, `speaking` (booléen), `detail` (`{ proximity, group }`, des booléens) | Le joueur a commencé ou cessé de parler, ou parle désormais ailleurs. Uniquement avec `api.speaking_state = true`. |
| `voiceKey` | `playerId`, `key` | Un joueur présent dans le chat vocal a appuyé sur une touche BeamVoice : `"mute"`, `"group_mute"`, `"group_deafen"`, `"ptt_in"` (touche push-to-talk enfoncée) ou `"ptt_out"` (relâchée). Uniquement avec `api.voice_keys = true`. |
| `voiceAccessChanged` | `playerId`, `access` | `setVoiceAccess` a modifié l'accès du joueur. |
| `groupChanged` | `groupId`, `change`, `playerId` | `change` : `"created"`, `"deleted"`, `"renamed"`, `"options"`, `"memberJoined"`, `"memberLeft"` ou `"roleChanged"`. `playerId` est renseigné pour les trois changements qui concernent un membre, sinon `nil`. |

Quand un joueur quitte le chat vocal, les événements arrivent dans cet ordre : `speakingChanged(playerId, false, ...)` s'il parlait, `audioConnectedChanged(playerId, false)` s'il était connecté, `groupChanged(groupId, "memberLeft", playerId)` s'il était dans un groupe, puis `playerLeftVoice`.

Quand le chat vocal devient indisponible ou se reconnecte, chaque groupe reçoit `groupChanged(groupId, "deleted")` et chaque joueur `playerLeftVoice(playerId, "serviceDown")`. Aucun `"memberLeft"` n'est envoyé pour les membres d'un groupe supprimé, qu'il ait été supprimé avec `groupChat.delete` ou parce que le chat vocal est devenu indisponible ou s'est reconnecté.

## Retirer des listeners

`BeamVoice.off` retire les listeners ajoutés avec `BeamVoice.on` ou `BeamVoice.onReady`. Il ne touche qu'aux listeners de votre propre plugin et peut être appelé à tout moment, même avant le chargement de BeamVoice.

| Appel | Retire | Renvoie |
|---|---|---|
| `BeamVoice.off(event, listener)` | Cette fonction, pour cet événement seulement. | `true` si elle était enregistrée, sinon `false`. |
| `BeamVoice.off(event)` | Tous les listeners de cet événement. | `true` s'il y en avait au moins un, sinon `false`. |
| `BeamVoice.off("ready")` | Tous les listeners de `onReady`. | Comme `BeamVoice.off(event)`. |

Les trois renvoient `nil, "invalidArgument"` quand `event` n'est pas une chaîne, ou quand `listener` est donné mais n'est pas une fonction.

### Retirer un seul listener

Passez la même fonction que celle donnée à `BeamVoice.on`. Gardez-la dans une variable : une fonction écrite directement dans l'appel ne peut pas être repassée, elle ne peut donc être retirée qu'avec `BeamVoice.off(event)`.

```lua
local function welcome(playerId)
    MP.SendChatMessage(playerId, "Welcome to the voice chat!")
end

BeamVoice.on("playerJoinedVoice", welcome)

-- plus tard, par exemple une fois votre course lancée
BeamVoice.off("playerJoinedVoice", welcome)
```

### Modifier votre plugin sur un serveur en marche

BeamMP exécute de nouveau votre `main.lua` à chaque enregistrement pendant que le serveur tourne. Les listeners de l'exécution précédente restent enregistrés, et la nouvelle exécution crée de nouvelles fonctions, que `BeamVoice.on` ne peut pas reconnaître comme les mêmes. Sans `off`, chaque enregistrement ajoute une copie de plus et votre code s'exécute deux fois par événement, puis trois fois, et ainsi de suite.

Appelez `BeamVoice.off(event)` juste avant chaque `BeamVoice.on`, et `BeamVoice.off("ready")` avant `BeamVoice.onReady`. C'est ce que fait le [plugin d'exemple](https://github.com/Beam-Voice/BeamVoice-API) :

```lua
-- BeamMP runs this file again when it changes, drop the listeners of the previous run
BeamVoice.off("playerJoinedVoice")
BeamVoice.on("playerJoinedVoice", function(playerId)
    MP.SendChatMessage(playerId, "Type /cat or /mouse to join a group chat!")
end)

BeamVoice.off("ready")
BeamVoice.onReady(createGroupChats)
```

- `BeamVoice.off(event)` vide l'événement pour tout votre plugin. Si vous ajoutez plusieurs listeners au même événement, videz-le une fois, puis ajoutez-les tous.
- Votre listener `onReady` s'exécute de nouveau tout de suite après l'enregistrement, puisque c'est une nouvelle fonction. Faites-le fonctionner quand ses groupes existent déjà.
- `off` ne touche pas aux groupes : ceux créés par l'exécution précédente sont toujours là. Le plugin d'exemple les retrouve par leur nom avec `groupChat.getGroups()`.
