---
title: Mise à jour
description: Gardez le plugin BeamVoice et le mod client à jour depuis la console du serveur.
---

## Mettre à jour

1. Tapez `voice update` dans la console du serveur. La commande télécharge la dernière version du plugin serveur et du mod client, puis installe les deux en arrière-plan : elle répond tout de suite, et le résultat s'affiche dans la console une fois l'opération terminée, en général au bout de quelques secondes.
2. Quand le résultat indique que la nouvelle version est installée, redémarrez le serveur.

Votre fichier `configs/BeamVoice.toml` est conservé, et les nouvelles options y sont ajoutées.

- `voice update check` vous indique seulement si une nouvelle version est sortie. Elle aussi répond tout de suite et affiche le résultat quelques secondes plus tard.
- `voice update force` réinstalle, même si la version installée est identique.

Une seule commande `voice update` peut s'exécuter à la fois. Si vous la relancez avant que le résultat ne s'affiche, BeamVoice la refuse et la première continue.

:::note
Le plugin serveur et le mod client sortent toujours ensemble, avec le même numéro de version. Gardez-les synchronisés si vous mettez à jour à la main.
:::

## Alertes de mise à jour

BeamVoice vérifie toutes les heures si une nouvelle version est sortie, et affiche alors un message rouge dans la console. Mettez `check_updates = false` dans la config et redémarrez le serveur pour désactiver cette alerte. La vérification ne fonctionne que sur une version publiée.

## Versions

`voice version` affiche l'une de ces valeurs :

| Version | Signification |
|---|---|
| `v1.2.0` | Une version publiée. |
| `dev-1a2b3c4` ou `git checkout` | Un build de développement, issu de la CI ou d'un checkout git. |
| Unknown | Installation manuelle à partir d'une ancienne version. |

Sur un build de développement ou une version inconnue, `voice update` vous demande de lancer `voice update force` avant de remplacer votre installation.

## Mise à jour manuelle

Un plugin antérieur à la v1.2.0 n'a pas la commande `voice update` : mettez-le à jour de cette façon une fois. Relancez la ligne d'installation de [Installer le plugin](/fr/server/install/), ou téléchargez les nouveaux zips depuis les [releases du serveur](https://github.com/Beam-Voice/BeamVoice-Server/releases) et les [releases du client](https://github.com/Beam-Voice/BeamVoice-Client/releases).
