---
title: Configuration
description: Toutes les options de configs/BeamVoice.toml, le fichier de config BeamVoice de votre serveur BeamMP.
---

BeamVoice crée `configs/BeamVoice.toml` au premier démarrage du serveur. Dès que vous enregistrez le fichier, BeamVoice applique les changements. Une modification de la clé, de la distance ou des réglages audio reconnecte le chat vocal. Vos joueurs voient *Voice chat is restarting to apply new settings...*, tout le monde est retiré du chat vocal et les chats de groupe sont supprimés. Une fois le chat vocal revenu, le chat du jeu affiche *Voice chat is enabled on this server! Use /vc to join the voice chat.* et les joueurs tapent `/vc` pour le rejoindre à nouveau.

Quand vous mettez à jour BeamVoice, les nouvelles options sont ajoutées à votre fichier avec leur valeur par défaut.

## Général

| Option | Par défaut | Description |
|---|---|---|
| `key` | `"change-me"` | Votre [clé serveur](/fr/server/key/). |
| `debug` | `false` | Plus de détails dans les logs de la console. |
| `check_updates` | `true` | Vérifie toutes les heures si une nouvelle version de BeamVoice est sortie et prévient dans la console. Redémarrez le serveur après l'avoir modifiée. Voir [Mise à jour](/fr/server/updating/). |

## `[distance]`

| Option | Par défaut | Description |
|---|---|---|
| `min` | `30` | Distance, en mètres, à partir de laquelle une voix commence à s'atténuer. |
| `max` | `100` | Distance à partir de laquelle les joueurs ne s'entendent plus. Doit être supérieure à `min` (et `min` positive ou nulle), sinon le chat vocal ne démarre pas. |
| `hide_distance` | `false` | Masque la distance de chaque joueur sur la page vocale. |

## `[audio]`

| Option | Par défaut | Description |
|---|---|---|
| `enable_effects` | `false` | Effets d'environnement : Doppler, réverbération dans les lieux fermés (tunnels, parkings) et voix étouffées sous l'eau. Nécessite un plan avec effets audio. |
| `doppler_scale` | `1.0` | Intensité de l'effet Doppler, de `0` (aucune variation de hauteur) à `10`. Nécessite `enable_effects`. |
| `radio_sfx` | `"off"` | Sons radio dans les chats de groupe quand un membre commence et arrête de parler : `"off"`, `"talkie"`, `"police"`, `"cb"` ou `"race"` (un court carillon de trois notes, comme à la radio d'une écurie de course). Nécessite un plan avec effets audio. Fonctionne même si `enable_effects` est désactivé. |

## `[nametags]`

| Option | Par défaut | Description |
|---|---|---|
| `speaking_colors` | `true` | Colore les nametags (le pseudo affiché au-dessus du véhicule) pendant que les joueurs parlent : vert à proximité, bleu dans un groupe. |

## `[api]`

Ce que les autres plugins du serveur peuvent savoir de la voix de vos joueurs. Par respect de la vie privée, ces deux options sont désactivées par défaut. Voir [Confidentialité](/fr/api/#confidentialité).

| Option | Par défaut | Description |
|---|---|---|
| `speaking_state` | `false` | Permet aux plugins de voir qui parle. |
| `voice_keys` | `false` | Permet aux plugins de voir les appuis sur les touches BeamVoice : push-to-talk, micro coupé, micro coupé dans le groupe et son du groupe coupé. |

## Fichier par défaut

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
