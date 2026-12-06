---
title: Commandes
description: Les commandes BeamVoice pour la console du serveur et le chat du jeu.
---

## Console du serveur

| Commande | Effet |
|---|---|
| `voice status` | Vous indique si le chat vocal est activé. |
| `voice players` | Liste les joueurs présents dans le chat vocal, avec leur groupe et leur accès vocal. Voir [plus bas](#voice-players). |
| `voice doctor` | Vérifie votre installation et vous indique quoi corriger. Commencez par là quand le chat vocal ne fonctionne pas. Voir [plus bas](#voice-doctor). |
| `voice version` | Affiche la version de BeamVoice installée et celle du mod client. Elle est aussi affichée au démarrage du serveur. |
| `voice update` | Installe la dernière version. `voice update check` vérifie seulement, `voice update force` réinstalle. La commande répond tout de suite et affiche le résultat dans la console quand elle a terminé. Voir [Mise à jour](/fr/server/updating/). |
| `voice reauth` | Reconnecte le serveur à BeamVoice, par exemple après un changement de clé qui a échoué. Comme un changement de clé, cela redémarre le chat vocal même s'il fonctionne : tous les joueurs en sont retirés et doivent taper `/vc` pour le rejoindre à nouveau, et les chats de groupe sont supprimés. |

`voice` seul affiche la liste de ces commandes.

### `voice players`

```txt
3 players in the voice chat (plan limit: 32):
[0] Alice: page connected, can talk, group "Team" (speaker)
[1] Bob: page connected, can talk, group "Team" (listener)
[2] Carol: page not connected, listen only, no group
Not in the voice chat: [3] Dave, [4] Eve (not allowed in the voice chat)
```

La première ligne compte les joueurs présents dans le chat vocal et rappelle la limite de joueurs de votre plan. Vient ensuite une ligne par joueur, avec son identifiant et son pseudo :

- **page connected** ou **page not connected** : la page vocale du joueur est ouverte dans son navigateur, ou non (*page status unknown* quand le nœud audio ne le signale pas).
- **can talk** ou **listen only** : l'accès vocal que d'autres plugins peuvent définir via l'[API](/fr/api/functions/#beamvoicesetvoiceaccessplayerid-access). Un joueur en écoute seule entend les autres, mais personne ne l'entend.
- **group "Team" (speaker)** : son chat de groupe et son rôle dans ce groupe (un listener entend le groupe mais ne peut pas y parler), ou **no group**.

La dernière ligne liste les joueurs du serveur qui ne sont pas dans le chat vocal, suivis de *(listen only)* ou *(not allowed in the voice chat)* quand leur accès vocal est restreint. Quand le chat vocal est désactivé, la commande l'indique et ne liste que les joueurs dont l'accès vocal est restreint.

### `voice doctor`

Vérifie votre installation et affiche une ligne par vérification, puis un résumé. Chaque ligne commence par **[OK]**, **[WARN]** (à vérifier) ou **[FAIL]** (à corriger), et indique quoi faire en cas de problème.

```txt
[OK] Config: configs/BeamVoice.toml is valid.
[FAIL] Key: authentication failed, the auth server refused the key: invalid or inactive key (HTTP 401), check it on https://beamvoice.net.
[FAIL] Audio node: not connected, no valid authentication (see Key). Run voice reauth to retry once fixed.
[OK] Client mod: 1.2.0 (Resources/Client/BeamVoice.zip).
[WARN] Updates: v1.2.1 is out (installed v1.2.0), run voice update.
2 problems, 1 warning.
```

| Ligne | Ce qu'elle vérifie |
|---|---|
| Config | `configs/BeamVoice.toml` : erreurs de syntaxe, options ou sections mal orthographiées et valeurs incorrectes. |
| Key | Qu'une clé est renseignée et au bon format, puis la dernière réponse du serveur d'authentification BeamVoice, avec la raison s'il a refusé la clé. |
| Plan | Que votre plan comprend les effets audio ou les sons radio que vous avez activés. Affichée seulement si ce n'est pas le cas : ils restent désactivés. |
| Audio node | La connexion au service vocal : temps écoulé depuis sa dernière réponse et temps d'aller-retour, ou bien la raison de la déconnexion et le moment où BeamVoice réessaiera. |
| Player limit | Que `MaxPlayers` dans `ServerConfig.toml` ne dépasse pas la limite de joueurs de votre plan. Affichée seulement en cas de dépassement. |
| Client mod | Le `BeamVoice.zip` que téléchargent vos joueurs, et si sa version correspond à celle du plugin. |
| Updates | Demande à GitHub la dernière version, même avec `check_updates = false`. La commande peut donc prendre quelques secondes. |

`voice doctor` ne reconnecte rien : les lignes Key et Audio node montrent le résultat de la dernière tentative de connexion. Une fois le problème corrigé, enregistrez la config ou lancez `voice reauth`, puis relancez `voice doctor`.

## Chat du jeu

| Commande | Effet |
|---|---|
| `/vc` ou `/voice` | Rejoint le chat vocal, ou le quitte si vous y êtes déjà. |

Les chats de groupe n'ont pas de commandes intégrées : ils viennent d'autres plugins de votre serveur, via l'[API Lua](/fr/api/).
