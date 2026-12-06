---
title: API Lua
description: Utilisez BeamVoice depuis votre propre plugin de serveur BeamMP. Voyez qui est dans le chat vocal, gérez les chats de groupe, rendez des joueurs muets et réagissez aux événements vocaux.
sidebar:
  label: Vue d'ensemble
---

`BeamVoice.lua` est un petit fichier Lua qui permet à vos plugins de serveur BeamMP d'utiliser BeamVoice : voir qui est dans le chat vocal, gérer les chats de groupe, rendre des joueurs muets, les inviter à rejoindre le chat vocal et réagir aux événements vocaux.

Il s'agit de la version 1.1 de l'API. Elle nécessite un plugin serveur BeamVoice avec l'API 1.1 sur le même serveur BeamMP et ne fonctionne pas avec un plugin antérieur à la v1.2.0 (voir [Compatibilité](#compatibilité)).

## Installation

1. Copiez `BeamVoice.lua` dans le dossier `lua/` de votre plugin, et `LICENSE` à côté sous le nom `BeamVoice-LICENSE` :

   ```
   Resources/Server/MyPlugin/main.lua
   Resources/Server/MyPlugin/lua/BeamVoice.lua
   Resources/Server/MyPlugin/lua/BeamVoice-LICENSE
   ```

   La licence doit accompagner chaque plugin qui inclut `BeamVoice.lua`.

2. Chargez-le depuis votre code :

   ```lua
   local BeamVoice = require("BeamVoice")
   ```

:::caution
Ne placez pas `BeamVoice.lua` dans le dossier racine de votre plugin : BeamMP exécute chaque fichier `.lua` de ce dossier comme un script.
:::

`BeamVoice.lua`, sa `LICENSE` et un plugin d'exemple complet (chats de groupe avec `/cat`, `/mouse` et `/leave`) se trouvent dans le [dépôt de l'API BeamVoice](https://github.com/Beam-Voice/BeamVoice-API).

## Démarrage rapide

```lua title="main.lua"
local BeamVoice = require("BeamVoice")

local teamGroup = nil

-- s'exécute dès que BeamVoice est disponible, puis de nouveau après chaque reconnexion (les groupes ont alors disparu)
BeamVoice.onReady(function()
    local groupId, err = BeamVoice.groupChat.create("Team")
    if not groupId then print("Could not create the group: " .. err) end
    teamGroup = groupId
end)

-- chaque joueur qui rejoint le chat vocal est placé dans le groupe de l'équipe
BeamVoice.on("playerJoinedVoice", function(playerId)
    if teamGroup then BeamVoice.groupChat.addPlayer(teamGroup, playerId) end
end)
```

Si vous modifiez ce fichier sur un serveur en marche, il est exécuté de nouveau (rechargement à chaud) : les listeners (« fonctions d'écoute ») de l'exécution précédente restent enregistrés et un autre groupe est créé. Le plugin d'exemple gère ce cas (voir [Modifier votre plugin sur un serveur en marche](/fr/api/events/#modifier-votre-plugin-sur-un-serveur-en-marche)).

## Fonctionnement

- **Valeurs de retour.** Chaque fonction renvoie sa valeur en cas de succès et `nil, errorCode` en cas d'échec. Les fonctions qui modifient quelque chose renvoient `true` (`groupChat.create` renvoie l'identifiant du nouveau groupe, `groupChat.addPlayers` une table de résultats). Certaines fonctions peuvent renvoyer `false` comme réponse valide (`isInVoice`, `isSpeaking`) : comparez donc le résultat à `nil` lorsque vous devez distinguer une erreur :

  ```lua
  local inVoice, err = BeamVoice.isInVoice(playerId)
  if inVoice == nil then
      print("BeamVoice error: " .. err)
  end
  ```

- Les **codes d'erreur** sont des chaînes, listées dans [Codes d'erreur](/fr/api/errors/) et dans la table `BeamVoice.error` (`BeamVoice.error.groupNotFound == "groupNotFound"`). N'importe quelle fonction peut aussi renvoyer `notReady`, `incompatible`, `timeout`, `unsupported` ou `unknownError` ; les autres codes de chaque fonction sont indiqués avec elle. Traitez un code que vous ne connaissez pas comme `unknownError`.
- **Chargement.** Charger le fichier ne fait rien. Le wrapper cherche le plugin BeamVoice au premier appel. Si BeamVoice n'est pas encore chargé, l'appel renvoie `notReady` et l'appel suivant réessaie. BeamMP charge les plugins par ordre alphabétique. Placez donc votre initialisation dans `BeamVoice.onReady` (voir [Attendre BeamVoice](#attendre-beamvoice)), ou appelez l'API depuis `onInit` ou plus tard (commandes, événements, minuteurs) : à ce moment-là, tous les plugins sont chargés, quels que soient les noms des dossiers.
- **Les appels sont synchrones.** Votre plugin attend la réponse, dans la limite d'un délai d'attente (10 secondes par défaut, voir [Délais d'attente](#délais-dattente)).
- **Identifiants.** Les joueurs sont désignés par leur identifiant de joueur BeamMP (un nombre, le premier joueur a l'identifiant `0`). Les groupes sont désignés par des chaînes comme `"g1"`.
- Les **listes** sont des tableaux d'enregistrements (`{ { id = 0, name = "..." }, ... }`), jamais des tables indexées par identifiant de joueur. Les champs sans valeur valent `nil`.

## Attendre BeamVoice

```lua
BeamVoice.onReady(function(epoch)
    -- créez vos groupes, définissez les accès vocaux...
end)
```

`listener(epoch)` s'exécute une fois chaque fois que le chat vocal devient disponible : immédiatement s'il l'est déjà, sinon dès qu'il le devient, puis de nouveau après chaque reconnexion (nouvel `epoch`, vos groupes ont alors disparu).

- `onReady` fonctionne quel que soit l'ordre de chargement des plugins : appelez-la au chargement de votre `main.lua`, même avant que BeamVoice soit chargé.
- Si BeamVoice est trop occupé pour répondre dans le délai d'attente, `onReady` renvoie quand même `true` et redemande chaque seconde jusqu'à obtenir une réponse.
- Le listener peut s'exécuter avant votre `onInit` : définissez donc ce qu'il utilise au-dessus de l'appel.
- Une erreur dans le listener est journalisée.
- Un listener qui s'est déjà exécuté pour l'epoch en cours n'est pas exécuté à nouveau, même si vous l'enregistrez de nouveau.

En cas de rechargement à chaud (modification de votre `main.lua` sur un serveur en marche), appelez d'abord `BeamVoice.off("ready")`. Sinon, les listeners de l'exécution précédente restent enregistrés et s'exécutent de nouveau à chaque reconnexion.

## Délais d'attente

- Chaque appel attend au maximum 10 secondes par défaut (en temps réel). `BeamVoice.setTimeout(seconds)` modifie cette durée pour votre plugin.
- Pendant qu'un appel attend, votre plugin ne fait rien d'autre : BeamMP exécute chaque plugin dans son propre thread, et le wrapper met le vôtre en pause (sleep). La plupart des appels répondent en quelques millisecondes. Les appels qui modifient quelque chose dans le chat vocal (groupes, accès vocal) communiquent avec le nœud audio et peuvent prendre plus de temps.
- BeamVoice traite les appels un par un : un appel lent retarde donc les suivants, y compris ceux des autres plugins.
- Chaque appel comporte une échéance. BeamVoice ignore un appel qui a attendu au-delà de cette échéance, mais un appel qu'il a déjà commencé à traiter se poursuit même si votre plugin a cessé d'attendre. Un `timeout` sur une modification (`create`, `delete`, `rename`, `setOptions`, `addPlayer`, `addPlayers`, `removePlayer`, `setVoiceAccess`, `promptJoin`) signifie donc que le résultat est inconnu : relisez l'état (`getGroup`, `getPlayerInfo`, `getVoiceAccess`...) avant de réessayer. Une lecture peut simplement être relancée.

## Confidentialité

BeamVoice ne transmet jamais d'audio aux autres plugins. La liste des joueurs présents dans le chat vocal, les groupes et les accès vocaux sont toujours disponibles. Deux types de données vocales sont désactivés par défaut, et seul le propriétaire du serveur peut les activer, dans `configs/BeamVoice.toml` :

```toml title="configs/BeamVoice.toml"
[api]
speaking_state = false
voice_keys = false
```

- `speaking_state` : qui parle. Lorsque ce réglage est désactivé, `isSpeaking` et `getSpeakingPlayers` renvoient `featureDisabled` et `speakingChanged` ne se déclenche jamais. Il peut être modifié pendant que le serveur tourne : le désactiver envoie `speakingChanged(playerId, false, ...)` pour chaque joueur en train de parler, l'activer envoie `true` pour chaque joueur en train de parler.
- `voice_keys` : les appuis sur les touches BeamVoice (push-to-talk, couper le micro, couper le micro dans le groupe et couper le son du groupe). Lorsque ce réglage est désactivé, `voiceKey` ne se déclenche jamais.

`getCapabilities()` vous indique ces deux réglages (`speakingState`, `voiceKeys`). Si votre plugin exploite ces données (les journalise, les affiche, les envoie ailleurs, récompense ou sanctionne des joueurs en fonction d'elles), informez-en vos joueurs, par exemple dans la description ou le règlement du serveur.

## Compatibilité

- **Ce fichier nécessite un plugin BeamVoice avec l'API 1.1.** Il ne fonctionne pas avec un plugin antérieur à la v1.2.0 : un tel plugin ne répond jamais à ce fichier et se présente comme un plugin non chargé. `isReady()` et toutes les fonctions qui interrogent BeamVoice renvoient `notReady` à chaque appel, `isDisabled()` reste à `false` et aucun événement ne se déclenche. Les fonctionnalités qui nécessitent un nœud audio plus récent ou un autre plan apparaissent dans `getCapabilities()` et renvoient `unsupported` ou `featureNotInPlan` lorsqu'elles ne sont pas disponibles.
- **L'ordre de chargement** n'a pas d'importance avec `onReady`, ou si vous appelez l'API depuis `onInit` ou plus tard.
- **BeamMP 3.9.3 ou plus récent est recommandé.** Les serveurs plus anciens transmettent les valeurs entre plugins de façon moins sûre.
