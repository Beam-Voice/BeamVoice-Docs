---
title: Obtenir une clé serveur
description: Connectez-vous, choisissez un plan et créez la clé qui relie votre serveur BeamMP à BeamVoice.
---

Chaque serveur BeamMP qui utilise BeamVoice a besoin de sa propre clé : si deux serveurs utilisent la même clé, celui qui s'est connecté en premier perd le chat vocal. Vous créez vos clés sur [beamvoice.net](https://beamvoice.net).

## Créer une clé

1. Sur [beamvoice.net](https://beamvoice.net), cliquez sur **Se connecter avec Discord**.
2. Choisissez un plan dans la section **Tarifs**.
3. Dans le tableau de bord, ouvrez **Clés serveur** et cliquez sur **Nouvelle clé**. Donnez-lui un nom, par exemple celui de votre serveur.
4. Copiez la clé. Vous la collerez dans la config du plugin au moment d'[installer le plugin](/fr/server/install/).

Vos clés cessent de fonctionner quand votre plan prend fin, ou environ 2 jours après un paiement échoué qui n'a pas été réglé. [`voice doctor`](/fr/server/commands/#voice-doctor) affiche alors *invalid or inactive key*. Une fois votre plan de nouveau actif, enregistrez la config ou lancez `voice reauth` sur votre serveur.

:::caution[Gardez votre clé privée]
Toute personne qui possède votre clé peut faire tourner BeamVoice sur votre plan. En cas de fuite, cliquez sur **Régénérer** : l'ancienne clé cesse aussitôt de fonctionner. Collez alors la nouvelle sur votre serveur.
:::

## Plans

Les plans démarrent à 2 € par mois, facturés au mois ou à l'année, et vous pouvez annuler à tout moment. Les prix actuels sont sur [beamvoice.net](https://beamvoice.net/#pricing).

| Plan | Serveurs | Joueurs par serveur | Chats de groupe | Effets audio et sons radio | Style personnalisé |
|---|---|---|---|---|---|
| Starter | 1 | 6 | Non | Non | Non |
| Essential | 2 | 8 | Non | Non | Non |
| Plus | 3 | 12 | 1 | Oui | Non |
| Pro | 10 | 16 | 3 | Oui | Non |
| Custom | 1 ou plus | 16 ou plus | Illimités | Oui | Oui |

- La colonne **Chats de groupe** indique le nombre de groupes qui peuvent exister en même temps sur un serveur. Les groupes sont créés par les plugins du serveur, voir l'[API Lua](/fr/api/).
- Booster le [serveur Discord BeamVoice](https://discord.gg/R2cKkmrVFA) débloque le plan Essential gratuitement.
- Sur le plan Custom, vos clés serveur sont créées par nos soins. Contactez-nous pour ajouter ou modifier une clé.

## Partager vos clés avec votre staff

Sur les plans Pro et Custom, la page **Équipe** du tableau de bord permet à d'autres membres de votre staff de gérer vos clés, sans partager votre compte.

- Envoyez un lien d'invitation à usage unique, valable 7 jours, ou ajoutez quelqu'un par pseudo Discord, ce qui suppose que la personne se soit déjà connectée une fois sur beamvoice.net.
- Les membres peuvent voir, copier, renommer, régénérer et créer vos clés, et modifier le thème sur Custom.
- Ils ne peuvent ni supprimer de clé, ni voir votre facturation, ni gérer l'équipe.

## Style personnalisé

Sur le plan Custom, chaque clé a un thème pour la page vocale que voient vos joueurs : couleur d'accent, image de fond, luminosité et flou du fond. Modifiez-le depuis **Clés serveur** dans le tableau de bord.
