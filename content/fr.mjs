// Français (France). Clés identiques à en.mjs.
// Strings marked "html" may contain inline tags; everything else is escaped by build.mjs.
export default (cfg) => {
  const provider = cfg.aiProvider
    ? `${cfg.aiProvider}`
    : 'le fournisseur d’IA indiqué dans l’application sur l’écran de consentement';
  const updated = new Date(`${cfg.lastUpdated}T12:00:00Z`).toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const mail = `<a href="mailto:${cfg.contactEmail}">${cfg.contactEmail}</a>`;
  return {
    nav: { label: 'Pages', language: 'Langue', home: 'Accueil', support: 'Aide', privacy: 'Confidentialité', deletion: 'Supprimer le compte' },
    footer: {
      disclaimer:
        'Reverse Steps garde une trace de vos propres étapes. Ce n’est pas un manuel de réparation, et l’application ne vérifie pas qu’une réparation est sûre ou correcte.',
      contact: 'Questions et retours :',
    },
    home: {
      title: 'Reverse Steps – photographiez le démontage, remontez dans l’ordre inverse',
      description:
        'Prenez une photo avant chaque étape quand vous démontez quelque chose. Au moment de tout remettre en place, Reverse Steps vous montre les mêmes étapes dans l’ordre inverse.',
      eyebrow: 'Pour tous ceux à qui il est déjà resté une vis en trop',
      h1: 'Démontez en photos. Remontez dans le bon ordre.',
      lede:
        'Prenez une photo avant chaque étape du démontage, ajoutez les pièces retirées et une courte note. Au remontage, Reverse Steps vous fait repasser par vos propres étapes, de la dernière à la première, une grande carte à la fois.',
      iosBeta: 'Bêta iPhone (TestFlight)',
      androidBeta: 'Bêta Android (Google Play)',
      iosLive: 'Télécharger dans l’App Store',
      androidLive: 'Disponible sur Google Play',
      soon: 'bientôt',
      storesNote: `Gratuit, sans publicité. Votre premier démontage ne nécessite pas de compte ; une connexion gratuite (code par e-mail, Google ou Apple) vous donne ${cfg.quota.total} démontages gratuits au total, le premier compris. Les photos restent sur votre téléphone.`,
      illustrationAlt: 'Quatre photos de démontage prises dans l’ordre de 1 à 4, puis affichées de nouveau de 4 à 1 pour le remontage.',
      illustrationTop: 'Démontage',
      illustrationArrow: 'Remontage : 4 → 1',
      stepsTitle: 'Comment ça marche',
      steps: [
        { t: 'D’abord la photo, ensuite le tournevis', d: 'Créez un projet, photographiez l’objet tel qu’il est, puis prenez une photo avant chaque changement. Les étapes sont numérotées pour vous.' },
        { t: 'Ajoutez les pièces et une note', d: 'Photographiez les vis et les supports retirés, notez « deux vis courtes, clip du câble vers le haut » par écrit ou à la voix.' },
        { t: 'Remontez dans l’ordre inverse', d: 'Passez au remontage : des cartes plein écran, de la dernière étape à la première. Cochez-les une à une et comparez à la fin avec la photo de départ.' },
      ],
      videoTitle: 'Voir en 20 secondes',
      videoSoon: 'Vidéo de démonstration bientôt disponible',
      videoNote: ' — un vrai démontage, un tas de vis, et l’application qui repasse les six étapes à l’envers.',
      whyTitle: 'Pourquoi pas simplement la pellicule ?',
      why: [
        { t: 'Des étapes, pas un tas de photos', d: 'Chaque projet a ses propres étapes numérotées, à part de vos autres photos.' },
        { t: 'Les pièces sont liées à une étape', d: 'Les vis retirées sont rattachées à l’étape d’où elles viennent, avec votre note.' },
        { t: 'L’ordre est inversé pour vous', d: 'Plus besoin de remonter la pellicule en devinant ce qui venait en premier.' },
        { t: 'Privé par défaut', d: 'Les photos, notes vocales et notes restent sur l’appareil. Exportez un ZIP ou enregistrez dans votre galerie quand vous le souhaitez.' },
        { t: 'Conseils de remontage facultatifs', d: `Si vous les activez, l’application propose une courte légende pour chaque étape à partir de vos propres photos. Ils peuvent se tromper, c’est pourquoi la photo est toujours affichée à côté.` },
        { t: 'iPhone et Android', d: 'Gratuit, sans publicité, en anglais, polonais, russe, allemand, français et espagnol.' },
      ],
      honestTitle: 'Ce que l’application ne fait pas',
      honest:
        'Reverse Steps enregistre ce que vous avez fait ; l’application n’enseigne pas la réparation et ne garantit pas un remontage correct. Suivez les instructions du fabricant, coupez le courant et débranchez l’appareil, et n’ouvrez pas de batteries, d’appareils à gaz ni d’équipements à haute tension.',
      more: 'Où sont stockées les photos, l’export, les démontages gratuits : voir <a href="{support}">Aide</a>.',
    },
    support: {
      title: 'Reverse Steps – Aide et FAQ',
      description: 'Réponses sur le stockage, l’export, la suppression de l’application ou du compte, et les démontages gratuits dans Reverse Steps.',
      eyebrow: 'Aide',
      h1: 'Aide et FAQ',
      lede: `Vous ne trouvez pas la réponse ? Écrivez à ${mail} — en anglais, en polonais ou en russe. Dans l’application, vous pouvez aussi utiliser Réglages → Envoyer un retour.`,
      faq: [
        {
          q: 'Où sont stockées mes photos ?',
          a: `<p>Uniquement sur votre téléphone, dans l’espace de stockage privé de l’application. Elles ne sont envoyées ni sur notre serveur ni dans un cloud. Les seules exceptions : un export que vous lancez vous-même, et les conseils de remontage si vous les activez (voir plus bas).</p>`,
        },
        {
          q: 'Comment exporter un projet ?',
          a: `<p>Ouvrez le projet → Exporter. Vous pouvez enregistrer un ZIP avec toutes les photos et notes dans l’ordre des étapes (à ouvrir sur un ordinateur ou à garder dans vos fichiers), ou enregistrer les photos dans un album de votre galerie.</p>`,
        },
        {
          q: 'Que se passe-t-il si je supprime l’application ?',
          a: `<p>Tous les projets sont supprimés avec elle, car ils n’existent que sur le téléphone. Exportez d’abord les projets que vous voulez garder. Il n’y a pas de synchronisation : un nouveau téléphone démarre donc vide lui aussi — transférez vos projets par export.</p>`,
        },
        {
          q: 'Que se passe-t-il si je supprime mon compte ?',
          a: `<p>Votre compte, votre adresse e-mail et l’identifiant de votre fournisseur de connexion sont supprimés sur notre serveur. Si vous utilisez une autre application de little help labs avec la même connexion, l’enregistrement de connexion commun est conservé pour cette application. Un décompte anonyme des démontages commencés sur votre appareil est conservé, le lien avec votre compte étant supprimé, afin qu’un nouveau compte ne remette pas à zéro la limite gratuite. Les projets sur le téléphone restent en place. Voir <a href="../account-deletion/">Supprimer le compte</a>.</p>`,
        },
        {
          q: 'Combien de démontages gratuits ai-je ?',
          a: `<p>Pour l’instant : ${cfg.quota.guest} sans compte, et ${cfg.quota.total} au total avec un compte gratuit, le premier compris. Si vous commencez un démontage sans compte, il est rattaché à votre compte lorsque vous vous connectez et fait partie des ${cfg.quota.total}. Votre première connexion crée le compte ; il n’y a pas d’inscription séparée. Vous pouvez vous connecter par e-mail (un code à usage unique et un lien, sans mot de passe), avec Google ou avec Apple. La vérification n’a lieu qu’au lancement d’un nouveau démontage — un projet commencé n’est jamais bloqué, y compris le remontage, l’export et les conseils. Ces chiffres peuvent changer.</p>`,
        },
        {
          q: 'Ai-je besoin d’un compte ?',
          a: `<p>Pas pour votre premier démontage — vous pouvez le faire sans compte. Un compte gratuit n’est nécessaire que pour lancer d’autres démontages, et il sert uniquement à compter les démontages gratuits. Le compte conserve votre adresse e-mail (avec Apple, il peut s’agir d’une adresse relais privée) et l’identifiant utilisateur de votre fournisseur de connexion. Les démontages commencés sont comptés avec un identifiant de projet aléatoire et un identifiant d’installation aléatoire, ainsi qu’avec votre compte si vous êtes connecté — aucune photo, aucun nom de projet, aucune note ni aucun audio. Lorsque vous vous connectez, le démontage commencé sans compte est rattaché à votre compte.</p>`,
        },
        {
          q: 'Que sont les conseils de remontage et qu’est-ce qui est envoyé ?',
          a: `<p>Une fonction facultative, désactivée tant que vous ne l’activez pas. Avant la première utilisation, l’application vous demande votre consentement et indique le fournisseur d’IA. Ensuite, des copies réduites de vos photos d’étapes et de pièces (sans données de localisation) ainsi que vos notes écrites et vocales sont envoyées via notre serveur vers ${provider}, uniquement pour rédiger une courte légende pour chaque étape. Nous ne les conservons pas, et le fournisseur ne les utilise pas pour entraîner des modèles. Le nom du projet, la photo de couverture « avant » et votre compte ne sont pas envoyés. Notre serveur reçoit aussi votre identifiant d’installation aléatoire pour appliquer la limite quotidienne et comptabiliser les coûts ; il n’est pas transmis au fournisseur d’IA. Jusqu’à ${cfg.aiDailyLimit} demandes de conseils par jour. Vous pouvez désactiver les conseils dans les Réglages ou pour un seul projet. Sans consentement ou sans connexion internet, le remontage fonctionne normalement à partir de vos photos.</p>`,
        },
        {
          q: 'Est-ce sans danger de réparer avec cette application ?',
          a: `<p>L’application enregistre vos propres étapes ; elle ne juge pas si une réparation est sûre. Suivez toujours les instructions du fabricant, coupez l’alimentation, et n’ouvrez pas de batteries, d’appareils à gaz ni d’équipements à haute tension.</p>`,
        },
        {
          q: 'Comment désactiver les statistiques anonymes ?',
          a: `<p>Réglages → Statistiques anonymes. Lorsqu’elles sont désactivées, rien n’est envoyé. Les données collectées sont listées dans la <a href="../privacy/">politique de confidentialité</a>.</p>`,
        },
      ],
      sections: [
        {
          h: 'Contact',
          body: `<p>E-mail : ${mail}. Pour un bug, indiquez le modèle de votre téléphone et la version de l’application (Réglages → À propos). Nous répondons en général sous quelques jours.</p>`,
        },
      ],
    },
    privacy: {
      title: 'Reverse Steps – Politique de confidentialité',
      description: 'Ce que Reverse Steps collecte : statistiques anonymes, retours que vous écrivez, un compte facultatif pour plus de démontages gratuits et des conseils de remontage facultatifs. Les photos restent sur votre appareil.',
      eyebrow: 'Politique de confidentialité',
      h1: 'Politique de confidentialité',
      updated: `Dernière mise à jour : ${updated}`,
      lede:
        'Reverse Steps est un journal de démontage : vos photos, notes vocales et notes restent sur votre appareil. Cette politique explique les quelques éléments qui en sortent. Pas de publicité, pas de suivi entre applications ou sites web, pas de SDK d’analyse ou de publicité tiers, et nous ne vendons pas de données personnelles.',
      sections: [
        {
          h: 'Qui sommes-nous',
          body: `<p>Reverse Steps est développé par ${cfg.developer} (${cfg.developerCountry.fr}), responsable du traitement. Contact : ${mail}.</p>`,
        },
        {
          h: 'Ce qui reste sur votre appareil',
          body: `<p>Les projets, photos d’étapes, photos de pièces, notes vocales, notes écrites, noms et objectifs de projets sont stockés uniquement dans l’espace de stockage privé de l’application sur votre téléphone. Nous ne les recevons pas. Ils ne quittent l’appareil que lorsque vous exportez vous-même un projet ou enregistrez des photos dans votre galerie, ou, si vous les activez, pour les conseils de remontage (voir plus bas). Supprimer l’application les supprime.</p>`,
        },
        {
          h: 'Statistiques d’utilisation anonymes',
          body: `<p>Pour savoir si l’application est utile, elle envoie un petit ensemble d’événements, par exemple « projet créé », « étape enregistrée », « remontage commencé » ou « export terminé ». Les événements ne contiennent que des nombres, des valeurs oui/non et des options fixes (comme le nombre d’étapes ou le temps d’enregistrement d’une étape), ainsi qu’un identifiant d’installation aléatoire, un identifiant de session aléatoire, la plateforme (iOS ou Android), la version de l’application et la langue de l’interface.</p>
<p>Les événements ne contiennent jamais de photos, d’audio, de notes, de noms de projets, de chemins de fichiers, votre adresse e-mail ou identifiant de compte, ni le modèle de l’appareil. Ils sont stockés dans notre propre base de données chez Supabase. Si vous vous connectez, le même identifiant d’installation aléatoire est aussi conservé avec votre compte dans les enregistrements des démontages gratuits (voir « Compte et démontages gratuits »), de sorte que les événements de cette installation peuvent techniquement être liés à votre compte. Si vous ne vous connectez pas, il n’existe aucun compte auquel les lier. Nous utilisons les événements uniquement pour voir comment l’application est utilisée, jamais pour vous suivre ni à des fins publicitaires. Les événements bruts sont supprimés après ${cfg.analyticsRawRetentionDays} jours ; seuls des totaux restent ensuite. Les statistiques sont activées par défaut ; vous pouvez les désactiver à tout moment dans les Réglages, et rien n’est alors envoyé. Base légale : notre intérêt légitime à améliorer l’application (art. 6, par. 1, point f) du RGPD).</p>`,
        },
        {
          h: 'Retours que vous envoyez',
          body: `<p>Si vous envoyez un retour depuis l’application, nous conservons le texte que vous avez écrit avec l’identifiant d’installation aléatoire, la version de l’application, la plateforme et la langue, afin de le lire et de corriger les problèmes. Si vous écrivez par e-mail, nous recevons votre adresse e-mail et votre message. Merci de ne pas y inclure de données personnelles que vous ne souhaitez pas nous transmettre.</p>`,
        },
        {
          h: 'Compte et démontages gratuits',
          body: `<p>Vous pouvez lancer ${cfg.quota.guest} démontage sans compte. Pour en lancer davantage, vous vous connectez gratuitement par e-mail, avec Google ou avec Apple ; votre première connexion crée le compte. Chaque compte dispose de ${cfg.quota.total} démontages gratuits au total, y compris un démontage commencé sans compte sur le téléphone où vous vous connectez. Pour comptabiliser les démontages, l’application envoie un identifiant d’installation aléatoire et un identifiant de projet aléatoire à notre serveur quand vous lancez un nouveau démontage, ainsi que l’identifiant de votre compte si vous êtes connecté. Lorsque vous vous connectez, les enregistrements d’un démontage commencé sans compte sont rattachés à votre compte. La connexion par e-mail utilise un code à usage unique et un lien, sans mot de passe ; les e-mails de connexion sont envoyés via Gmail SMTP (Google). La connexion est commune aux autres applications de little help labs (PaperPing), mais chaque application conserve ses propres données ; les e-mails contenant le code de connexion proviennent de l’expéditeur « little help labs ». Avec la connexion Google ou Apple, le fournisseur confirme votre identité ; nous ne recevons pas votre mot de passe Google ou Apple.</p>
<p>Nous conservons uniquement : pour chaque projet commencé, un identifiant de projet aléatoire et un identifiant d’installation aléatoire, ainsi que l’identifiant de votre compte si vous êtes connecté — jamais le nom du projet, les photos, les notes ni l’audio ; et, uniquement si vous vous connectez, votre adresse e-mail (avec Apple, il peut s’agir d’une adresse relais privée) et l’identifiant utilisateur de votre fournisseur de connexion, utilisés uniquement pour gérer votre compte et compter vos démontages gratuits. Si vous vous connectez avec Apple, nous conservons le jeton d’actualisation Apple uniquement pour le révoquer lors de la suppression du compte. Ces données sont stockées chez Supabase, qui les traite pour notre compte (sous-traitant). Base légale : la fourniture du service que vous avez demandé (art. 6, par. 1, point b) du RGPD).</p>`,
        },
        {
          h: 'Conseils de remontage (facultatifs)',
          body: `<p>Les conseils sont désactivés tant que vous ne les avez pas activés et n’avez pas donné votre accord sur un écran de consentement qui indique le fournisseur d’IA. Avec votre consentement, lorsque des conseils sont rédigés pour un projet, l’application envoie des copies réduites (environ 1024 px, sans localisation ni autres données EXIF) des photos d’étapes et de pièces de ce projet ainsi que vos notes écrites et vocales — les notes vocales sous forme audio si le fournisseur accepte l’audio, sinon uniquement les notes écrites — via notre fonction serveur chez Supabase vers ${provider}, uniquement pour rédiger les conseils. Le nom du projet, la photo de couverture « avant » et votre compte ne sont pas envoyés. La requête vers notre serveur contient aussi l’identifiant d’installation aléatoire (voir ci-dessous) ; c’est notre serveur qui appelle le fournisseur, et celui-ci ne reçoit que les photos et les notes, pas l’identifiant d’installation.</p>
<p>Notre serveur n’enregistre pas les photos, l’audio ni les notes et ne les inscrit pas dans les journaux. Nous tenons uniquement une comptabilité technique — l’identifiant d’installation aléatoire, le nombre de demandes et de photos, les jetons, le coût, le temps de réponse et le statut — afin d’appliquer une limite de ${cfg.aiDailyLimit} demandes par jour et de maîtriser les coûts ; elle est conservée jusqu’à 400 jours. Le fournisseur traite les données selon les conditions de son API payante, uniquement pour renvoyer les conseils, et ne les utilise pas pour entraîner des modèles ; il peut les conserver pendant une courte durée pour détecter les abus. Le fournisseur peut traiter les données hors de l’UE (par exemple aux États-Unis) sur la base de clauses contractuelles types ou d’une décision d’adéquation. Les conseils sont stockés uniquement sur votre téléphone. Base légale : votre consentement (art. 6, par. 1, point a) du RGPD). Vous pouvez le retirer à tout moment en désactivant les conseils dans les Réglages ; vous pouvez aussi les désactiver pour un seul projet.</p>`,
        },
        {
          h: 'Autorisations',
          body: `<ul><li><strong>Appareil photo</strong> — pour prendre les photos d’étapes. Les photos restent sur l’appareil.</li><li><strong>Micro</strong> — uniquement quand vous enregistrez une note vocale. L’audio reste sur l’appareil.</li><li><strong>Photos (ajout uniquement)</strong> — uniquement quand vous enregistrez un projet dans votre galerie.</li></ul><p>Pas de localisation, pas de contacts, pas d’identifiant publicitaire, pas de demande App Tracking Transparency — nous ne faisons pas de suivi.</p>`,
        },
        {
          h: 'Prestataires',
          body: `<ul><li>Supabase — base de données, connexion et fonctions serveur ; traite les données pour notre compte (sous-traitant).</li><li>Google — envoie les e-mails de connexion (Gmail SMTP) et, uniquement si vous la choisissez, la connexion avec Google.</li><li>Apple — uniquement si vous choisissez de vous connecter avec Apple.</li><li>Les boutiques d’applications qui distribuent l’application.</li><li>${cfg.aiProvider ? cfg.aiProvider : 'Le fournisseur d’IA indiqué dans l’application'} — uniquement pour les conseils de remontage que vous avez activés.</li><li>GitHub Pages — héberge ce site (il ne dépose pas de cookies pour nous ; GitHub peut journaliser les visites pour des raisons de sécurité).</li></ul>`,
        },
        {
          h: 'Conservation et suppression',
          body: `<p>Les données du compte sont conservées tant que le compte existe. Événements d’utilisation bruts : ${cfg.analyticsRawRetentionDays} jours. Comptabilité technique des conseils de remontage : jusqu’à 400 jours. Retours : le temps nécessaire pour les traiter, 2 ans au maximum. Vous pouvez supprimer votre compte dans l’application (Réglages → Compte → Supprimer le compte) ou <a href="../account-deletion/">par e-mail</a>. La suppression du compte efface le compte, votre adresse e-mail, l’identifiant du fournisseur de connexion et le jeton Apple conservé, après révocation de l’accès auprès d’Apple. Si vous utilisez une autre application de little help labs avec la même connexion, l’enregistrement de connexion commun (adresse e-mail ou identifiant Apple / Google) est conservé pour cette application. Le lien entre votre compte et les démontages commencés est supprimé ; un décompte anonyme des démontages commencés sur l’appareil (l’identifiant d’installation aléatoire et des identifiants de projet aléatoires) est conservé, afin que la limite gratuite ne puisse pas être remise à zéro en créant un nouveau compte. Les statistiques anonymes ne sont pas supprimées avec le compte ; elles ne contiennent pas d’identifiant de compte et, une fois le lien avec le compte supprimé, elles ne peuvent plus être rattachées au compte via les enregistrements des démontages gratuits. Les sauvegardes chez nos prestataires peuvent conserver des données pendant une durée limitée.</p>`,
        },
        {
          h: 'Vos droits',
          body: `<p>Vous pouvez demander l’accès à vos données, leur rectification ou leur effacement, la limitation du traitement ou vous y opposer, ainsi que la portabilité de vos données, et vous pouvez retirer votre consentement à tout moment. Écrivez à ${mail}. Vous avez également le droit d’introduire une réclamation auprès d’une autorité de contrôle — en Pologne, le Président de l’Office de protection des données personnelles (UODO, autorité polonaise de protection des données), ou l’autorité de votre pays (en France, la CNIL).</p>`,
        },
        {
          h: 'Enfants',
          body: `<p>L’application ne s’adresse pas aux enfants de moins de 13 ans, et nous ne collectons pas sciemment leurs données. Si vous pensez qu’un enfant a créé un compte, contactez-nous et nous le supprimerons.</p>`,
        },
        {
          h: 'Modifications',
          body: `<p>Nous mettrons à jour cette page avant tout changement dans ce que l’application collecte (par exemple, l’indication d’un nouveau fournisseur d’IA) et modifierons la date en haut de page.</p>`,
        },
      ],
    },
    deletion: {
      title: 'Reverse Steps – Supprimer votre compte',
      description: 'Comment supprimer votre compte Reverse Steps dans l’application ou par e-mail, et quelles données sont supprimées.',
      eyebrow: 'Suppression du compte',
      h1: 'Supprimer votre compte',
      lede: 'Votre compte ne conserve que votre adresse e-mail et l’identifiant de votre fournisseur de connexion (e-mail, Google ou Apple). Les photos, notes et noms de projets n’en font jamais partie. Vous pouvez supprimer le compte dans l’application, ou par e-mail si vous n’avez plus l’application ou ne pouvez plus vous connecter.',
      button: 'Envoyer une demande de suppression par e-mail',
      mailSubject: 'Delete my account',
      mailBody: 'Bonjour,\n\nMerci de supprimer mon compte Reverse Steps et les données qui y sont liées.\n\nL’adresse e-mail de mon compte (ou « Sign in with Apple/Google ») : \n\nMerci.',
      sections: [
        {
          h: 'Dans l’application',
          body: `<ol><li>Ouvrez Reverse Steps et connectez-vous.</li><li>Allez dans Réglages → Compte.</li><li>Touchez Supprimer le compte et confirmez. Si vous vous êtes connecté avec Apple, Apple peut vous demander de confirmer une nouvelle fois.</li></ol><p>Le compte est supprimé immédiatement, et nous révoquons l’accès Sign in with Apple.</p>`,
        },
        {
          h: 'Par e-mail, sans l’application',
          body: `<ol><li>Écrivez à <a href="mailto:${cfg.contactEmail}?subject=Delete%20my%20account">${cfg.contactEmail}</a> depuis l’adresse e-mail de votre compte avec l’objet « Delete my account » (le bouton ci-dessus prépare le message).</li><li>Si vous vous êtes connecté avec Apple en masquant votre adresse, indiquez-le-nous — nous retrouverons le compte avec vous.</li><li>Nous supprimons le compte sous 30 jours et vous répondons une fois que c’est fait.</li></ol>`,
        },
        {
          h: 'Ce qui est supprimé',
          body: `<ul><li>Votre compte.</li><li>Votre adresse e-mail.</li><li>L’identifiant utilisateur de votre fournisseur de connexion (e-mail, Google ou Apple).</li><li>Le jeton Sign in with Apple conservé, après révocation de l’accès auprès d’Apple.</li><li>Le lien entre votre compte et les démontages commencés.</li></ul><p>Si vous utilisez une autre application de little help labs avec la même connexion, l’enregistrement de connexion commun (adresse e-mail ou identifiant Apple / Google) est conservé pour cette application. Tout ce que Reverse Steps conserve à votre sujet est supprimé, et l’accès Sign in with Apple pour Reverse Steps est révoqué.</p>`,
        },
        {
          h: 'Ce qui reste',
          body: `<ul><li>Un décompte anonyme des démontages commencés sur votre appareil — un identifiant d’installation aléatoire et des identifiants de projet aléatoires, qui ne sont plus liés à votre compte — afin que la limite gratuite ne puisse pas être remise à zéro en créant un nouveau compte.</li><li>Les statistiques d’utilisation anonymes — elles contiennent l’identifiant d’installation aléatoire, mais pas votre compte, et sont conservées ${cfg.analyticsRawRetentionDays} jours.</li><li>Vos projets et photos — ils n’ont jamais été sur notre serveur et restent sur votre téléphone jusqu’à ce que vous les supprimiez dans l’application ou désinstalliez celle-ci.</li></ul><p>Les sauvegardes des prestataires peuvent conserver des données pendant une durée limitée.</p>`,
        },
      ],
    },
  };
};
