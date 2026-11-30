/* ------------------------------------------------------------------
   DIAMANT · CALENDRIER DE L'AVENT 2026
   Configuration des 24 surprises.

   Les textes (message / gift) sont ceux définis par Diamant : ne pas les
   modifier. Pour associer un contenu à une case, renseignez seulement
   l'objet `media` :

   media = {
     type:   'image' | 'video' | 'audio' | 'text' | 'promo' | 'link' | 'action' | null,
     file:   'mon-fichier.mp4',   // fichier PRIVÉ déposé dans /private-media
     url:    'https://...',      // URL publique ou signée (facultatif)
     text:   '...',              // pour type: 'text'
     promo:  'MONCODE',          // pour type: 'promo'
     link:   'https://...',      // pour type: 'link' / 'action'
     action: 'Ouvrir mon cadeau',// libellé du bouton
     caption:'Légende affichée sous le média'
   }

   Tant qu'aucun fichier, lien, code ou texte n'est renseigné, aucun média
   n'est affiché : ni bouton « bientôt disponible », ni message d'attente.
   Les fichiers déposés dans /private-media ne sont jamais exposés dans le
   site public : ils sont servis par /api/media, qui revérifie la date.
------------------------------------------------------------------- */

window.DIAMANT_GIFTS = [
  {
    day: 1, emoji: '🎁',
    message: 'Pour commencer ce calendrier en beauté, une attention personnalisée t’attend…',
    gift: 'Dickrate personnalisée.',
    detail: 'Ruban doré', accent: '#f4cf6a',
    media: { type: 'link', file: null, url: null, text: null, promo: null, link: null, action: 'Voir ma Dickrate', caption: '' }
  },
  {
    day: 2, emoji: '💋',
    message: 'Un petit secret à découvrir aujourd’hui…',
    gift: 'Code Mym.',
    detail: 'Baiser scintillant', accent: '#f7dd9b',
    media: { type: 'promo', file: null, url: null, text: null, promo: null, link: null, action: 'Copier mon code', caption: '' }
  },
  {
    day: 3, emoji: '🎅',
    message: 'Mère Noël a préparé une jolie surprise pour toi…',
    gift: 'Des photos en tenue de mère Noël.',
    detail: 'Clochette de Mère Noël', accent: '#e9b84a',
    media: { type: 'image', file: null, url: null, text: null, promo: null, link: null, action: null, caption: '' }
  },
  {
    day: 4, emoji: '🎧',
    message: 'Aujourd’hui, laisse-toi porter par ma voix…',
    gift: 'Un vocale hot.',
    detail: 'Onde sonore', accent: '#ffd86b',
    media: { type: 'audio', file: null, url: null, text: null, promo: null, link: null, action: null, caption: '' }
  },
  {
    day: 5, emoji: '🎄',
    message: 'Une ambiance de Noël et une nouvelle surprise t’attendent…',
    gift: 'Une vidéo en tenue de Noël.',
    detail: 'Guirlande allumée', accent: '#d7a63c',
    media: { type: 'video', file: null, url: null, text: null, promo: null, link: null, action: null, caption: '' }
  },
  {
    day: 6, emoji: '🎁',
    message: 'Le Père Noël a déposé quelque chose spécialement pour toi…',
    gift: 'Cadeaux surprise.',
    detail: 'Sac du Père Noël', accent: '#f3d47c',
    media: { type: 'image', file: null, url: null, text: null, promo: null, link: null, action: null, caption: '' }
  },
  {
    day: 7, emoji: '🧝',
    message: 'Ton petit lutin a décidé de te réserver une surprise…',
    gift: 'Vidéo tenue lutin sexy.',
    detail: 'Chapeau de lutin', accent: '#f6c453',
    media: { type: 'video', file: null, url: null, text: null, promo: null, link: null, action: null, caption: '' }
  },
  {
    day: 8, emoji: '❤️',
    message: 'Derrière cette case se cache une surprise rien que pour toi…',
    gift: 'Photo tenue de Noël sexuelle.',
    detail: 'Cœur rubis', accent: '#ff6b7d',
    media: { type: 'image', file: null, url: null, text: null, promo: null, link: null, action: null, caption: '' }
  },
  {
    day: 9, emoji: '🎄',
    message: 'Aujourd’hui, Diamant te réserve une surprise de Noël inattendue…',
    gift: 'Vidéo avec un gode sur le thème de Noël.',
    detail: 'Étoile filante', accent: '#ffe08a',
    media: { type: 'video', file: null, url: null, text: null, promo: null, link: null, action: null, caption: '' }
  },
  {
    day: 10, emoji: '🍬',
    message: 'Une petite gourmandise de Noël t’attend aujourd’hui…',
    gift: 'Vidéo je suce des bonbons de Noël.',
    detail: 'Bonbon brillant', accent: '#ff9ab8',
    media: { type: 'video', file: null, url: null, text: null, promo: null, link: null, action: null, caption: '' }
  },
  {
    day: 11, emoji: '🎄',
    message: 'Même le sapin de Noël a son petit secret…',
    gift: 'Vidéo plug sapin de Noël.',
    detail: 'Aiguille de sapin', accent: '#9fd6a0',
    media: { type: 'video', file: null, url: null, text: null, promo: null, link: null, action: null, caption: '' }
  },
  {
    day: 12, emoji: '💝',
    message: 'Noël, c’est aussi le moment de se faire plaisir…',
    gift: '-30 % sur la prestation de tes rêves.',
    detail: 'Diamant champagne', accent: '#fff0bb',
    media: { type: 'promo', file: null, url: null, text: null, promo: null, link: null, action: 'En profiter', caption: '' }
  },
  {
    day: 13, emoji: '🍭',
    message: 'Une nouvelle douceur de Noël à découvrir…',
    gift: 'Vidéo je suce une canne à sucre.',
    detail: 'Canne à sucre', accent: '#ffb3c9',
    media: { type: 'video', file: null, url: null, text: null, promo: null, link: null, action: null, caption: '' }
  },
  {
    day: 14, emoji: '👑',
    message: 'Aujourd’hui, tu pourrais bien obtenir une place spéciale sur Diamant…',
    gift: 'Un rôle perso sur mon serveur.',
    detail: 'Couronne royale', accent: '#f5d242',
    media: { type: 'action', file: null, url: null, text: null, promo: null, link: null, action: 'Réclamer mon rôle', caption: '' }
  },
  {
    day: 15, emoji: '🎧',
    message: 'Une nouvelle surprise à écouter rien que pour toi…',
    gift: 'Un vocale hot.',
    detail: 'Casque audio', accent: '#ffcf5c',
    media: { type: 'audio', file: null, url: null, text: null, promo: null, link: null, action: null, caption: '' }
  },
  {
    day: 16, emoji: '❄️',
    message: 'Un flocon de neige cache parfois de belles surprises…',
    gift: 'Vidéo plug flocon de Noël.',
    detail: 'Flocon de givre', accent: '#c9ecff',
    media: { type: 'video', file: null, url: null, text: null, promo: null, link: null, action: null, caption: '' }
  },
  {
    day: 17, emoji: '📸',
    message: 'Quelques petits souvenirs de Diamant t’attendent…',
    gift: 'Pack photo.',
    detail: 'Appareil photo', accent: '#e8c87a',
    media: { type: 'image', file: null, url: null, text: null, promo: null, link: null, action: null, caption: '' }
  },
  {
    day: 18, emoji: '🎁',
    message: 'Aujourd’hui, c’est toi qui décides de ton cadeau…',
    gift: 'Choisis le pack que tu rêves d’avoir.',
    detail: 'Ruban à choisir', accent: '#f0b95d',
    media: { type: 'action', file: null, url: null, text: null, promo: null, link: null, action: 'Choisir mon pack', caption: '' }
  },
  {
    day: 19, emoji: '❤️',
    message: 'Le mystère reste entier… à toi de découvrir ce qui se cache derrière cette case !',
    gift: 'Cadeaux mystère.',
    detail: 'Boîte mystérieuse', accent: '#ff8fa3',
    media: { type: 'image', file: null, url: null, text: null, promo: null, link: null, action: null, caption: '' }
  },
  {
    day: 20, emoji: '🎅',
    message: 'Mère Noël n’a pas terminé ses surprises…',
    gift: 'Vidéo tenue Noël.',
    detail: 'Manteau de Noël', accent: '#ef6f7e',
    media: { type: 'video', file: null, url: null, text: null, promo: null, link: null, action: null, caption: '' }
  },
  {
    day: 21, emoji: '🎄',
    message: 'Une nouvelle apparition de Mère Noël pour toi…',
    gift: 'Photo en mère Noël.',
    detail: 'Portrait de Mère Noël', accent: '#ffd5a3',
    media: { type: 'image', file: null, url: null, text: null, promo: null, link: null, action: null, caption: '' }
  },
  {
    day: 22, emoji: '🎙️',
    message: 'Aujourd’hui, ta surprise passera par ma voix…',
    gift: 'Dickrate vocale.',
    detail: 'Micro d’or', accent: '#ffe07d',
    media: { type: 'audio', file: null, url: null, text: null, promo: null, link: null, action: null, caption: '' }
  },
  {
    day: 23, emoji: '💋',
    message: 'Pour cette avant-dernière surprise, tu as carte blanche…',
    gift: 'À toi de choisir ce que tu veux.',
    detail: 'Carte blanche', accent: '#ffc2d6',
    media: { type: 'action', file: null, url: null, text: null, promo: null, link: null, action: 'Je choisis', caption: '' }
  },
  {
    day: 24, emoji: '🎁',
    message: 'Le grand final est arrivé… une dernière surprise pour terminer ce calendrier en beauté !',
    gift: 'Échange snap remplie de mouilles.',
    detail: 'Pluie d’étoiles', accent: '#fff4c7',
    media: { type: 'action', file: null, url: null, text: null, promo: null, link: null, action: 'Échanger sur Snap', caption: '' }
  }
];

window.DIAMANT_FINAL_MESSAGE = 'Joyeux Noël ❤️ Merci d\'avoir partagé ces 24 jours de magie avec Diamant.';
window.DIAMANT_LOCKED_MESSAGE = 'Patience… Cette surprise n\'est pas encore prête à être découverte ❤️';

