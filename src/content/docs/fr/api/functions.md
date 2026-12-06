---
title: Fonctions
description: Toutes les fonctions de l'API Lua de BeamVoice, avec leurs valeurs de retour et leurs codes d'erreur.
---

Chaque fonction renvoie sa valeur en cas de succès et `nil, errorCode` en cas d'échec. Voir [Fonctionnement](/fr/api/#fonctionnement).

## Wrapper

| Fonction | Renvoie |
|---|---|
| `BeamVoice.isReady()` | `true` lorsqu'un plugin BeamVoice compatible a répondu, sinon `false, errorCode` (`notReady`, `incompatible`, `timeout`...). |
| `BeamVoice.isDisabled()` | `true` uniquement lorsque le plugin BeamVoice a répondu qu'il n'est pas compatible avec ce fichier. `false` tant que BeamVoice n'est pas encore chargé, ou s'il est trop ancien pour répondre (voir [Compatibilité](/fr/api/#compatibilité)). |
| `BeamVoice.setTimeout(seconds)` | `true`. Définit le délai d'attente de tous les appels ultérieurs de votre plugin. `invalidArgument` si `seconds` n'est pas un nombre positif et fini. |
| `BeamVoice.onReady(listener)` | `true`, ou `nil, "invalidArgument"` lorsque `listener` n'est pas une fonction. Voir [Attendre BeamVoice](/fr/api/#attendre-beamvoice). |
| `BeamVoice.on(event, listener)` | `true`, ou `nil, "invalidArgument"` lorsque `event` est vide, vaut `"ready"` (utilisez `onReady`) ou n'est pas une chaîne, ou que `listener` n'est pas une fonction. Voir [Événements](/fr/api/events/). |
| `BeamVoice.off(event, listener)` | `true` lorsque le listener (« fonction d'écoute ») a été retiré, `false` lorsqu'il n'était pas enregistré. `BeamVoice.off(event)` retire tous les listeners de cet événement, `BeamVoice.off("ready")` ceux de `onReady`. `nil, "invalidArgument"` lorsque `event` n'est pas une chaîne, ou que `listener` est fourni et n'est pas une fonction. |

## État

### `BeamVoice.getStatus()`

Renvoie une table :

| Champ | Type | Description |
|---|---|---|
| `enabled` | booléen | Le chat vocal est disponible sur ce serveur. |
| `epoch` | nombre | Augmente de 1 chaque fois que BeamVoice se connecte à son service vocal, `0` avant la première connexion. Les groupes et les sessions vocales d'un epoch antérieur ont disparu. |
| `apiVersion` | chaîne | Version de l'API du plugin BeamVoice, par exemple `"1.1.0"`. |
| `pluginVersion` | chaîne | Version du plugin BeamVoice installé. |
| `playersInVoice` | nombre | Nombre de joueurs dans le chat vocal. |

Fonctionne aussi lorsque le chat vocal est indisponible (`enabled = false`).

### `BeamVoice.getCapabilities()`

Ce que ce serveur peut faire avec son plan BeamVoice, son nœud audio et sa configuration. Renvoie une table :

| Champ | Type | Description |
|---|---|---|
| `maxPlayers` | nombre | Nombre maximal de joueurs dans le chat vocal. |
| `maxGroups` | nombre | Nombre maximal de groupes simultanés (`0` : pas de chats de groupe dans ce plan). |
| `audioEffects` | booléen | Les effets audio sont activés. |
| `radioSfx` | chaîne ou nil | Préréglage de sons radio du serveur (`"talkie"`, `"police"`, `"cb"` ou `"race"`), `nil` lorsqu'ils sont désactivés. |
| `groupRadio` | booléen | Les groupes peuvent utiliser leur propre préréglage radio (option `radio`). |
| `groupOptions` | booléen | Les options de groupe (`radio`, `exclusive`) sont disponibles. |
| `groupRoles` | booléen | Le rôle `listener` est disponible. |
| `groupBatch` | booléen | `addPlayers` ajoute tous les joueurs en une seule requête (sans cette capacité, la fonction marche quand même, un joueur à la fois). |
| `voiceAccessListen` | booléen | `setVoiceAccess(playerId, "listen")` est disponible. |
| `presence` | booléen | BeamVoice sait quand la page vocale d'un joueur est connectée (champs `connected`, `audioConnectedChanged`). |
| `speakingState` | booléen | Le propriétaire du serveur a activé `api.speaking_state` (voir [Confidentialité](/fr/api/#confidentialité)). |
| `voiceKeys` | booléen | Le propriétaire du serveur a activé `api.voice_keys` (voir [Confidentialité](/fr/api/#confidentialité)). |

Lorsque le chat vocal est indisponible, les valeurs proviennent de la dernière connexion et les fonctionnalités inconnues valent `false`.

## Joueurs

### `BeamVoice.isInVoice(playerId)`

`true` lorsque le joueur est dans le chat vocal, sinon `false` (y compris pour un identifiant qui ne correspond à aucun joueur sur le serveur de jeu).

Erreurs : `invalidArgument`.

### `BeamVoice.getVoicePlayers()`

Tous les joueurs présents dans le chat vocal, sous forme de liste d'entrées :

| Champ | Type | Description |
|---|---|---|
| `id` | nombre | Identifiant du joueur. |
| `name` | chaîne | Nom du joueur. |
| `connected` | booléen ou nil | La page vocale du joueur est connectée. `nil` si l'information est inconnue (nœud audio plus ancien). |
| `access` | chaîne | `"full"` ou `"listen"`. |
| `groupId` | chaîne ou nil | Groupe du joueur. |
| `role` | chaîne ou nil | `"speaker"` ou `"listener"` dans ce groupe, `nil` sans groupe. |

Liste vide lorsque le chat vocal est indisponible.

### `BeamVoice.getPlayerInfo(playerId)`

Mêmes champs que `getVoicePlayers`, plus `inVoice` (booléen), pour n'importe quel joueur présent sur le serveur de jeu. `access` peut aussi valoir `"none"`.

Erreurs : `playerNotFound` (ce joueur n'existe pas sur le serveur de jeu), `invalidArgument`.

### `BeamVoice.setVoiceAccess(playerId, access)`

Définit ce qu'un joueur a le droit de faire dans le chat vocal. Renvoie `true`.

- `"full"` : parler et écouter (par défaut).
- `"listen"` : le joueur entend les autres mais personne ne l'entend. S'applique immédiatement s'il est dans le chat vocal, sinon quand il le rejoint. Nécessite la capacité `voiceAccessListen`, sinon `unsupported` (et rien ne change). S'il est défini pendant que le chat vocal est indisponible, cet accès est enregistré sans cette vérification ; si le nœud audio ne peut pas l'appliquer quand le joueur rejoint ensuite le chat vocal, le joueur ne peut pas le rejoindre (il reçoit le message "Voice chat is temporarily unavailable for you on this server.", qui lui indique que le chat vocal lui est temporairement indisponible sur ce serveur).
- `"none"` : le joueur ne peut pas rejoindre le chat vocal. S'il s'y trouve, il en est retiré (`playerLeftVoice` avec la raison `"kicked"`) et reçoit le message "You are not allowed to use the voice chat on this server." (il n'est pas autorisé à utiliser le chat vocal sur ce serveur).

L'accès est conservé jusqu'à ce que le joueur quitte le serveur de jeu, y compris lorsque BeamVoice se reconnecte. Il peut être défini pendant que le chat vocal est indisponible et s'applique la prochaine fois que le joueur rejoint le chat vocal. Déclenche `voiceAccessChanged` lorsqu'il change.

L'accès est enregistré avant que BeamVoice le transmette au nœud audio. Si le joueur est dans le chat vocal et que cet appel échoue, vous recevez l'erreur mais l'accès reste enregistré : il s'applique la prochaine fois que le joueur rejoint le chat vocal, et un nouvel appel à `setVoiceAccess` avec le même accès retente immédiatement l'opération.

Erreurs : `playerNotFound`, `invalidArgument`, `unsupported`, et lorsque l'appel au nœud audio échoue, `serviceDown`, `playerNotInVoice` ou `unknownError`.

### `BeamVoice.getVoiceAccess(playerId)`

`"full"`, `"listen"` ou `"none"`.

Erreurs : `playerNotFound`, `invalidArgument`.

### `BeamVoice.promptJoin(playerId)`

Affiche au joueur la fenêtre BeamVoice qui propose de rejoindre le chat vocal (celle qui s'affiche quand il rejoint le serveur). Renvoie `true` une fois qu'elle est envoyée ; le joueur doit encore l'accepter.

Erreurs : `playerNotFound`, `alreadyInVoice`, `accessDenied` (accès vocal `"none"`), `invalidArgument`, `serviceDown`.

## Parole

Ces fonctions nécessitent `api.speaking_state = true` dans la configuration de BeamVoice, sinon elles renvoient `featureDisabled` (voir [Confidentialité](/fr/api/#confidentialité)). L'état est actualisé à chaque mise à jour de position que BeamVoice envoie à son nœud audio, plusieurs fois par seconde.

### `BeamVoice.isSpeaking(playerId)`

`true` tant que le joueur parle (par proximité ou dans son groupe), sinon `false`. Lorsque le chat vocal est indisponible, renvoie `false`.

Erreurs : `featureDisabled`, `invalidArgument`.

### `BeamVoice.getSpeakingPlayers()`

Les joueurs qui parlent en ce moment, sous forme de liste de `{ id, proximity, group }` (booléens : là où ils sont entendus). Liste vide lorsque le chat vocal est indisponible.

Erreurs : `featureDisabled`.

## Chats de groupe

Un joueur est dans un groupe au maximum, et doit être dans le chat vocal pour en rejoindre un. Les groupes sont perdus lorsque BeamVoice se reconnecte à son service vocal (vous recevez `groupChanged(groupId, "deleted")` pour chacun d'eux). Créez-les donc dans `BeamVoice.onReady`, qui s'exécute de nouveau après chaque reconnexion. Les identifiants de groupe ne sont jamais réutilisés : un ancien identifiant renvoie `groupNotFound`.

Les modifications renvoient `serviceDown` lorsque le chat vocal est indisponible.

### `BeamVoice.groupChat.create(name, options)`

Crée un groupe et renvoie son identifiant. `name` : de 1 à 100 caractères. `options` (facultatif) :

- `radio` : préréglage de sons radio du groupe : `"talkie"`, `"police"`, `"cb"`, `"race"`, `"off"` (pas de sons radio) ou `"default"` (suit le réglage du serveur, valeur par défaut). Les quatre préréglages nécessitent la capacité `groupRadio`.
- `exclusive` : `true` pour créer un canal fermé : les membres n'entendent que leur groupe et personne ne les entend par proximité. Valeur par défaut : `false`.

Les options autres que les valeurs par défaut nécessitent la capacité `groupOptions`, sinon `unsupported`.

Erreurs : `invalidArgument`, `groupCapReached` (`maxGroups` atteint), `featureNotInPlan` (pas de chats de groupe ou pas de préréglages radio dans le plan BeamVoice), `featureDisabled` (sons radio désactivés avec `audio.radio_sfx = "off"`), `unsupported`, `serviceDown`.

### `BeamVoice.groupChat.delete(groupId)`

Supprime le groupe. Ses membres restent dans le chat vocal. Renvoie `true`.

Erreurs : `groupNotFound`, `invalidArgument`, `serviceDown`.

### `BeamVoice.groupChat.rename(groupId, name)`

Renvoie `true`. Erreurs : `groupNotFound`, `invalidArgument`, `unsupported` (nœud audio plus ancien), `serviceDown`.

### `BeamVoice.groupChat.setOptions(groupId, options)`

Modifie `radio` et/ou `exclusive` (mêmes valeurs que pour `create`, les champs absents restent inchangés). Renvoie `true`.

Erreurs : `groupNotFound`, `invalidArgument` (aussi lorsque `options` est absent), `featureNotInPlan` (pas de préréglages radio dans le plan BeamVoice), `featureDisabled`, `unsupported`, `serviceDown`.

### `BeamVoice.groupChat.addPlayer(groupId, playerId, options)`

Place le joueur dans le groupe, en le retirant de son groupe actuel. Renvoie `true`. `options` (facultatif) : `role = "speaker"` (par défaut pour les nouveaux membres) ou `"listener"` (entend le groupe mais ne peut pas y parler ; nécessite la capacité `groupRoles`). Ajouter de nouveau un membre ne change son rôle que si `role` est fourni.

Erreurs : `groupNotFound`, `playerNotFound`, `playerNotInVoice`, `invalidArgument`, `unsupported`, `serviceDown`.

### `BeamVoice.groupChat.addPlayers(groupId, playerIds, options)`

Ajoute une liste de joueurs. Renvoie `{ added = { playerId, ... }, failed = { { id = playerId, error = errorCode }, ... } }`.

Chaque entrée de `failed` contient le code que `addPlayer` renverrait pour ce joueur (`playerNotFound`, `playerNotInVoice`...).

Erreurs (pour l'appel entier) : `groupNotFound`, `invalidArgument`, `unsupported`, `serviceDown`.

### `BeamVoice.groupChat.removePlayer(groupId, playerId)`

Retire le joueur du groupe (il reste dans le chat vocal). Renvoie `true`.

Erreurs : `groupNotFound`, `playerNotFound`, `playerNotInVoice`, `invalidArgument` (le joueur n'est pas dans ce groupe), `serviceDown`.

### `BeamVoice.groupChat.getGroups()`

Tous les groupes, sous forme de liste de `{ id, name, radio, exclusive, memberCount }`. `radio` vaut `nil` lorsque le groupe suit le réglage du serveur. Liste vide lorsque le chat vocal est indisponible.

### `BeamVoice.groupChat.getGroup(groupId)`

Renvoie `{ id, name, radio, exclusive, members = { { id, name, role }, ... } }`.

Erreurs : `groupNotFound` (y compris lorsque le chat vocal est indisponible : ses groupes ont disparu), `invalidArgument`.

### `BeamVoice.groupChat.getMembers(groupId)`

Renvoie la liste `members` de `getGroup`.

Erreurs : `groupNotFound` (y compris lorsque le chat vocal est indisponible : ses groupes ont disparu), `invalidArgument`.
