---
title: Codes d'erreur
description: Les codes d'erreur renvoyés par l'API Lua de BeamVoice, et leur signification.
---

Les codes d'erreur sont des chaînes, également listées dans la table `BeamVoice.error` (`BeamVoice.error.groupNotFound == "groupNotFound"`). Traitez un code que vous ne connaissez pas comme `unknownError`.

| Code | Signification |
|---|---|
| `notReady` | Le plugin BeamVoice n'est pas (encore) chargé, n'a pas répondu, ou est trop ancien pour ce fichier (voir [Compatibilité](/fr/api/#compatibilité)). L'appel suivant réessaie. |
| `incompatible` | Le plugin BeamVoice a répondu qu'il n'est pas compatible avec ce fichier. L'API reste désactivée (`isDisabled()` vaut `true`). |
| `timeout` | Pas de réponse à temps. Pour une modification, le résultat est inconnu (voir [Délais d'attente](/fr/api/#délais-dattente)). |
| `unsupported` | Le plugin BeamVoice installé ou son nœud audio est trop ancien pour cette fonction ou cette option. |
| `serviceDown` | Le chat vocal est actuellement indisponible sur ce serveur. |
| `invalidArgument` | Argument incorrect : type, valeur inconnue, nom de groupe vide ou de plus de 100 caractères... |
| `playerNotFound` | Ce joueur n'existe pas sur le serveur de jeu. |
| `playerNotInVoice` | Le joueur n'est pas dans le chat vocal. |
| `alreadyInVoice` | Le joueur est déjà dans le chat vocal. |
| `accessDenied` | L'accès vocal du joueur est `"none"`. |
| `groupNotFound` | Ce groupe n'existe pas (supprimé, ou créé avant la reconnexion de BeamVoice). |
| `groupCapReached` | La limite de groupes du plan BeamVoice est atteinte (`maxGroups`). |
| `featureNotInPlan` | Le plan BeamVoice du serveur n'inclut pas cette fonctionnalité. |
| `featureDisabled` | Le propriétaire du serveur n'a pas activé cette fonctionnalité dans la configuration de BeamVoice (`api.speaking_state` pour les fonctions de parole, `audio.radio_sfx` pour les préréglages radio, tous deux désactivés par défaut). |
| `unknownError` | Toute autre erreur. Les logs de BeamVoice dans la console en disent généralement plus. |
