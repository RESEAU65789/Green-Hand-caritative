import {
  CharityAction,
  GalleryItem,
  OfficialContactInfo,
  RealizationEntry,
  SchoolEntry,
  ValueItem,
} from '../types/greenland';

/**
 * FICHIER CENTRAL DE CONTENU — Green Hand Œuvre Caritative
 */

export const FIELD_MEDIA = {
  // Lot 1
  miangCelebrationWide: '/assets/aistudio/photo_2_HD_ec719eb4.jpg',
  miangOutdoorBags: '/assets/aistudio/IMG-20261120-WA0073_6bb1b1fe.jpg',
  bakassaFacadeGroup: '/assets/aistudio/IMG-20261120-WA0067_49586567.jpg',
  bakassaStudentsSmile: '/assets/aistudio/IMG-20261120-WA0071_a4474157.jpg',
  classroomVolunteerSmile: '/assets/aistudio/IMG-20261120-WA0066.pnggdjjs_bb7c7bf7.png',
  teamInclusiveVisit: '/assets/aistudio/photo_1_HD_ed7f0010.jpg',
  classroomDistributionVideo: '/assets/aistudio/VID-20261120-WA0080_072a3338.mp4',
  // Lot 2
  welcomeSpeechVideo: '/assets/aistudio/VID-20261215-WA0033_1a4e867e.mp4',
  teamWarmSelfie: '/assets/aistudio/IMG-20261215-WA0017_8f5fedd9.jpg',
  volunteerListeningChild: '/assets/aistudio/IMG-20261215-WA0021_8695a704.jpg',
  orphanageChildrenGroup: '/assets/aistudio/IMG-20261215-WA0034_1__75de1b4b.jpg',
  schoolLeadersGroup: '/assets/aistudio/IMG-20261215-WA0057_ac655cf3.jpg',
  yellowUniformCourtyard: '/assets/aistudio/IMG-20261215-WA0065_47f676be.jpg',
  volunteerFacingStudents: '/assets/aistudio/IMG-20261215-WA0069_ad8c4782.jpg',
  ruralSchoolGiftsRaised: '/assets/aistudio/IMG-20261215-WA0072_53c330cf.jpg',
  cheerfulBannersCourtyard: '/assets/aistudio/IMG-20261215-WA0084_6d1369c3.jpg',
} as const;

export const SITE_IDENTITY = {
  brandName: 'Green Hand Œuvre Caritative',
  subtitle: 'Œuvres caritatives, solidarité et soutien à l’éducation',
  heroHeadline: 'Chaque sourire d’enfant est une promesse d’avenir',
  heroLead:
    'Green Hand Œuvre Caritative agit avec cœur pour la solidarité, le soutien à l’éducation et l’épanouissement des enfants, en allant directement à la rencontre des écoles et des structures d’accueil.',
  missionStatement:
    'Rencontrer les élèves, saluer les équipes éducatives et partager des instants d’attention et de joie fraternelle : telle est la portée humaine qui anime chacune de nos visites.',
  independenceNote:
    'Site institutionnel consacré exclusivement aux œuvres caritatives, aux actions sociales et aux initiatives éducatives de Green Hand Œuvre Caritative.',
} as const;

export const REACH_SUMMARY = {
  monthlySummary:
    'Ces établissements font partie des quelque douze établissements scolaires et structures d’accueil visités au cours de ce mois, notamment à Basse, Bafoussam et Souza.',
  featuredRegions: 'Basse · Bafoussam · Souza',
} as const;

export const ABOUT_CONTENT = {
  visionTitle: 'Être présents là où le cœur et l’école se rencontrent',
  visionBody:
    'Derrière chaque action de Green Hand Œuvre Caritative se trouvent des visages, des poignées de main chaleureuses et l’émotion sincère d’enfants qui se sentent entourés et encouragés. Notre démarche repose sur la rencontre directe : venir écouter, partager un moment de joie avec les élèves et témoigner notre attachement à l’éducation.',
  editorialQuote:
    'Que votre passage dans notre école soit agréable et rempli de belles émotions.',
  values: [
    {
      index: '01',
      title: 'Présence humaine & Écoute',
      description:
        'Aller directement à la rencontre des élèves, des responsables d’établissements et des structures d’accueil pour vivre des moments authentiques.',
    },
    {
      index: '02',
      title: 'Joie & Dignité pour chaque enfant',
      description:
        'Veiller à ce que chaque visite soit vécue comme un instant fraternel où chaque enfant, sans distinction, trouve toute sa place.',
    },
    {
      index: '03',
      title: 'Attachement à l’éducation',
      description:
        'Encourager les élèves dans leur parcours scolaire en valorisant le rôle essentiel des écoles et des enseignants.',
    },
    {
      index: '04',
      title: 'Solidarité de terrain',
      description:
        'Multiplier les rencontres concrètes dans différentes localités afin de tisser des liens fidèles avec les communautés éducatives.',
    },
  ] satisfies ValueItem[],
  objectives: [
    'Poursuivre les visites de proximité dans les établissements scolaires et structures d’accueil.',
    'Partager des moments conviviaux et des remises de présents dans une atmosphère de confiance et de respect.',
    'Accorder une attention bienveillante à tous les enfants accueillis au sein des écoles et des foyers.',
    'Faire connaître la portée humaine de nos actions à travers les témoignages et les images recueillies sur place.',
  ],
} as const;

export const CHARITY_ACTIONS: CharityAction[] = [
  {
    id: 'action-distributions-ecoles',
    index: '01',
    category: 'distributions',
    categoryLabel: 'Distributions & Joie partagée',
    title: 'Remises solidaires au cœur des cours d’école',
    summary:
      'Distribution directe de présents aux enfants et aux élèves réunis dans la cour, entourés de leurs enseignants, des directions d’école et de l’équipe sur place.',
    emotionNote:
      'Des instants d’enthousiasme collectif où chaque élève brandit son présent avec fierté et le sourire.',
    imageUrl: FIELD_MEDIA.cheerfulBannersCourtyard,
    imageAlt:
      'Élèves levant leurs présents lors d’une visite solidaire dans la cour d’école',
    imageAspect: '4:3',
    imagePosition: 'top',
  },
  {
    id: 'action-rencontres-locales',
    index: '02',
    category: 'rencontres',
    categoryLabel: 'Rencontres institutionnelles',
    title: 'Accueil auprès des directions et acteurs locaux',
    summary:
      'À chaque étape, l’équipe prend le temps d’échanger avec les directeurs, les enseignants et les représentants communautaires.',
    emotionNote:
      'Une démarche fondée sur l’écoute, le respect des équipes locales et le lien de confiance.',
    imageUrl: FIELD_MEDIA.schoolLeadersGroup,
    imageAlt:
      'Membres de l’équipe réunis aux côtés des responsables éducatifs devant un établissement',
    imageAspect: '4:3',
    imagePosition: 'top',
  },
  {
    id: 'action-solidarite-foyers',
    index: '03',
    category: 'solidarite',
    categoryLabel: 'Solidarité & Structures d’accueil',
    title: 'Visites chaleureuses auprès des plus jeunes',
    summary:
      'Présence attentive auprès des enfants accueillis et des tout-petits, dans une atmosphère familiale faite de tendresse, d’écoute et de proximité.',
    emotionNote:
      'Un moment de partage tout en douceur avec chaque enfant.',
    imageUrl: FIELD_MEDIA.orphanageChildrenGroup,
    imageAlt:
      'Enfants réunis lors d’une visite chaleureuse au sein d’une structure d’accueil',
    imageAspect: '9:16',
    imagePosition: 'top',
  },
  {
    id: 'action-accompagnement-educatif',
    index: '04',
    category: 'education',
    categoryLabel: 'Soutien à l’éducation',
    title: 'Encouragement des élèves dans leur scolarité',
    summary:
      'Des visites organisées au plus près des classes pour encourager les filles et les garçons dans leur parcours éducatif.',
    emotionNote:
      'Célébrer ensemble la vitalité de la jeunesse et l’attachement partagé à l’école.',
    imageUrl: FIELD_MEDIA.yellowUniformCourtyard,
    imageAlt:
      'Grand rassemblement d’élèves dans la cour aux côtés des enseignants et des visiteurs',
    imageAspect: '16:9',
    imagePosition: 'center',
  },
];

export const SCHOOLS_DIRECTORY: SchoolEntry[] = [
  {
    id: 'ecole-publique-basse',
    index: '01',
    name: 'École publique de Basse',
    location: 'Basse',
    typeLabel: 'École publique',
    reachedCount: 120,
    reachedUnit: 'enfants touchés',
    boysCount: 59,
    girlsCount: 61,
  },
  {
    id: 'orphelinat-bon-berger',
    index: '02',
    name: 'Orphelinat Le Bon Berger',
    location: 'Structure d’accueil',
    typeLabel: 'Orphelinat',
    reachedCount: 65,
    reachedUnit: 'enfants touchés',
    boysCount: 40,
    girlsCount: 25,
  },
  {
    id: 'cetic-basse',
    index: '03',
    name: 'CETIC de Basse',
    location: 'Basse',
    typeLabel: 'Enseignement technique',
    reachedCount: 28,
    reachedUnit: 'élèves touchés',
    boysCount: 13,
    girlsCount: 15,
  },
  {
    id: 'eec-basse',
    index: '04',
    name: 'EEC de Basse',
    location: 'Basse',
    typeLabel: 'Établissement scolaire',
    reachedCount: 84,
    reachedUnit: 'élèves touchés',
  },
  {
    id: 'diligent-bilingual-school',
    index: '05',
    name: 'Diligent Bilingual School',
    location: 'Bafoussam',
    typeLabel: 'Établissement bilingue',
    reachedCount: 304,
    reachedUnit: 'élèves touchés',
    boysCount: 150,
    girlsCount: 154,
  },
  {
    id: 'diligent-bilingual-college',
    index: '06',
    name: 'Diligent Bilingual College',
    location: 'Bafoussam',
    typeLabel: 'Collège',
    reachedCount: 62,
    reachedUnit: 'élèves touchés',
    boysCount: 31,
    girlsCount: 31,
  },
  {
    id: 'ecole-plein-evangile-souza',
    index: '07',
    name: 'École du Plein Évangile',
    location: 'Souza',
    typeLabel: 'Établissement scolaire',
  },
];

export const REALIZATIONS_ARCHIVE: RealizationEntry[] = [
  {
    id: 'realisation-discours-bienvenue',
    index: '01',
    title: 'Discours d’accueil et chant d’émotion des élèves',
    dateLabel: 'Visite sur le terrain',
    locationLabel: 'Cour d’établissement scolaire',
    description:
      'Dans la cour baignée de soleil, les élèves ont accueilli l’équipe par un discours vibrant de gratitude, saluant l’attachement à l’éducation et à l’avenir des enfants.',
    emotionQuote:
      '« Que votre passage dans notre école soit agréable et rempli de belles émotions. Merci ! »',
    imageUrl: FIELD_MEDIA.volunteerFacingStudents,
    imageAlt: 'Élèves réunis en rangs dans la cour pour accueillir les visiteurs',
    imageAspect: '9:16',
    imagePosition: 'top',
    videoUrl: FIELD_MEDIA.welcomeSpeechVideo,
  },
  {
    id: 'realisation-salle-classe',
    index: '02',
    title: 'Remise solidaire et remerciements en salle de classe',
    dateLabel: 'Visite scolaire',
    locationLabel: 'En salle de classe',
    description:
      'Une distribution calme et attentionnée en salle de classe, où chaque enfant a reçu son présent des mains des encadrantes avant un grand merci prononcé à l’unisson.',
    emotionQuote:
      'Des dizaines de jeunes voix unies dans un moment de gratitude inoubliable.',
    imageUrl: FIELD_MEDIA.classroomVolunteerSmile,
    imageAlt:
      'Membre de l’équipe et élèves souriants en salle de classe avec leurs présents',
    imageAspect: '16:9',
    imagePosition: 'top',
    videoUrl: FIELD_MEDIA.classroomDistributionVideo,
  },
  {
    id: 'realisation-cour-joie',
    index: '03',
    title: 'Célébrations et distributions en plein air',
    dateLabel: 'Visites sur le terrain',
    locationLabel: 'Cours d’école',
    description:
      'Des rassemblements pleins d’enthousiasme dans les cours d’école, marqués par des bras levés, des chants et la présence chaleureuse des enseignants.',
    emotionQuote:
      'L’enthousiasme spontané des enfants transforme chaque rencontre en souvenir lumineux.',
    imageUrl: FIELD_MEDIA.cheerfulBannersCourtyard,
    imageAlt:
      'Élèves brandissant leurs présents dans la cour lors de la visite',
    imageAspect: '4:3',
    imagePosition: 'top',
  },
  {
    id: 'realisation-proximite',
    index: '04',
    title: 'Moments de proximité et d’écoute auprès des plus jeunes',
    dateLabel: 'Visites sociales',
    locationLabel: 'Accueil et échanges',
    description:
      'Au-delà des grands rassemblements, l’équipe accorde une attention particulière à l’écoute de chaque enfant et à la chaleur humaine des échanges.',
    emotionQuote:
      'La solidarité prend tout son sens dans la douceur et l’attention portée à chacun.',
    imageUrl: FIELD_MEDIA.volunteerListeningChild,
    imageAlt: 'Temps d’écoute attentive auprès d’une jeune enfant lors d’une visite',
    imageAspect: '9:16',
    imagePosition: 'top',
  },
];

export const GALLERY_SLOTS: GalleryItem[] = [
  {
    id: 'gal-video-discours',
    figureNumber: 'Vidéo 01',
    category: 'video',
    categoryLabel: 'Vidéo terrain',
    title: 'Discours de bienvenue des élèves dans la cour',
    caption:
      'Les élèves adressent un message solennel et chaleureux de bienvenue et de gratitude aux visiteurs.',
    mediaType: 'video',
    mediaUrl: FIELD_MEDIA.welcomeSpeechVideo,
    posterUrl: FIELD_MEDIA.volunteerFacingStudents,
    aspectRatio: '9:16',
  },
  {
    id: 'gal-video-classe',
    figureNumber: 'Vidéo 02',
    category: 'video',
    categoryLabel: 'Vidéo terrain',
    title: 'La remise en salle de classe — Joie et remerciements',
    caption:
      'Distribution aux plus jeunes élèves, accompagnement des enseignantes et remerciements en chœur.',
    mediaType: 'video',
    mediaUrl: FIELD_MEDIA.classroomDistributionVideo,
    posterUrl: FIELD_MEDIA.classroomVolunteerSmile,
    aspectRatio: '9:16',
  },
  {
    id: 'gal-cour-bannieres',
    figureNumber: 'Photo 01',
    category: 'distributions',
    categoryLabel: 'Distributions & Joie',
    title: 'Célébration collective dans la cour d’école',
    caption:
      'Des dizaines d’élèves brandissent leurs présents sous les applaudissements et les sourires.',
    mediaType: 'image',
    mediaUrl: FIELD_MEDIA.cheerfulBannersCourtyard,
    aspectRatio: '4:3',
    imagePosition: 'top',
  },
  {
    id: 'gal-cour-jaune',
    figureNumber: 'Photo 02',
    category: 'ecoles',
    categoryLabel: 'Rencontres scolaires',
    title: 'Grand rassemblement scolaire en plein air',
    caption:
      'Élèves, enseignantes et équipe réunis dans la cour lors d’une visite de terrain.',
    mediaType: 'image',
    mediaUrl: FIELD_MEDIA.yellowUniformCourtyard,
    aspectRatio: '16:9',
    imagePosition: 'top',
  },
  {
    id: 'gal-rural-presents',
    figureNumber: 'Photo 03',
    category: 'distributions',
    categoryLabel: 'Distributions & Joie',
    title: 'Équipe et responsables devant les élèves enthousiastes',
    caption:
      'Une forêt de bras levés à l’arrière-plan témoigne de l’émotion et de la joie partagées.',
    mediaType: 'image',
    mediaUrl: FIELD_MEDIA.ruralSchoolGiftsRaised,
    aspectRatio: '16:9',
    imagePosition: 'top',
  },
  {
    id: 'gal-accueil-enfants',
    figureNumber: 'Photo 04',
    category: 'ecoles',
    categoryLabel: 'Rencontres',
    title: 'Rencontre chaleureuse auprès des enfants',
    caption:
      'Un moment fraternel et attentif partagé avec les plus jeunes lors d’une visite.',
    mediaType: 'image',
    mediaUrl: FIELD_MEDIA.orphanageChildrenGroup,
    aspectRatio: '9:16',
    imagePosition: 'top',
  },
  {
    id: 'gal-ecoute-douceur',
    figureNumber: 'Photo 05',
    category: 'equipe',
    categoryLabel: 'Solidarité & Équipe',
    title: 'Écoute attentive et tendresse auprès des plus jeunes',
    caption:
      'Un instant calme et touchant de proximité entre une bénévole et une jeune enfant.',
    mediaType: 'image',
    mediaUrl: FIELD_MEDIA.volunteerListeningChild,
    aspectRatio: '9:16',
    imagePosition: 'top',
  },
  {
    id: 'gal-selfie-equipe',
    figureNumber: 'Photo 06',
    category: 'equipe',
    categoryLabel: 'Solidarité & Équipe',
    title: 'Sourires partagés avec l’équipe sur le terrain',
    caption:
      'Chaleur humaine et complicité lors de l’accueil des plus petits.',
    mediaType: 'image',
    mediaUrl: FIELD_MEDIA.teamWarmSelfie,
    aspectRatio: '16:9',
    imagePosition: 'top',
  },
  {
    id: 'gal-responsables-ecole',
    figureNumber: 'Photo 07',
    category: 'equipe',
    categoryLabel: 'Solidarité & Équipe',
    title: 'Avec les directions et représentants locaux',
    caption:
      'Photo de groupe devant un établissement avec les responsables éducatifs et l’équipe de visite.',
    mediaType: 'image',
    mediaUrl: FIELD_MEDIA.schoolLeadersGroup,
    aspectRatio: '4:3',
    imagePosition: 'top',
  },
  {
    id: 'gal-face-eleves',
    figureNumber: 'Photo 08',
    category: 'ecoles',
    categoryLabel: 'Rencontres scolaires',
    title: 'Face aux élèves rassemblés dans la cour',
    caption:
      'Temps d’échange et de parole avec les classes réunies en plein air.',
    mediaType: 'image',
    mediaUrl: FIELD_MEDIA.volunteerFacingStudents,
    aspectRatio: '9:16',
    imagePosition: 'top',
  },
  {
    id: 'gal-arbres-joie',
    figureNumber: 'Photo 09',
    category: 'distributions',
    categoryLabel: 'Distributions & Joie',
    title: 'L’élan de joie à l’ombre des arbres',
    caption:
      'Les élèves réunis sous les arbres brandissent leurs présents avec des sourires radieux.',
    mediaType: 'image',
    mediaUrl: FIELD_MEDIA.miangCelebrationWide,
    aspectRatio: '16:9',
    imagePosition: 'center',
  },
  {
    id: 'gal-cour-groupe',
    figureNumber: 'Photo 10',
    category: 'ecoles',
    categoryLabel: 'Rencontres scolaires',
    title: 'Photo de famille devant l’établissement',
    caption:
      'Élèves, encadrants et équipe réunis devant les salles de classe lors d’une remise solidaire.',
    mediaType: 'image',
    mediaUrl: FIELD_MEDIA.bakassaFacadeGroup,
    aspectRatio: '3:4',
    imagePosition: 'top',
  },
  {
    id: 'gal-classe-sourire',
    figureNumber: 'Photo 11',
    category: 'distributions',
    categoryLabel: 'Distributions & Joie',
    title: 'Sourires partagés en salle de classe',
    caption:
      'Un moment de complicité et de chaleur humaine au milieu des élèves et de notre équipe.',
    mediaType: 'image',
    mediaUrl: FIELD_MEDIA.classroomVolunteerSmile,
    aspectRatio: '16:9',
    imagePosition: 'top',
  },
  {
    id: 'gal-eleves-cour',
    figureNumber: 'Photo 12',
    category: 'ecoles',
    categoryLabel: 'Rencontres scolaires',
    title: 'Les élèves réunis dans la cour d’école',
    caption:
      'Après la visite, les enfants posent ensemble devant les bâtiments de leur établissement.',
    mediaType: 'image',
    mediaUrl: FIELD_MEDIA.bakassaStudentsSmile,
    aspectRatio: '4:3',
    imagePosition: 'top',
  },
  {
    id: 'gal-plein-air-mains',
    figureNumber: 'Photo 13',
    category: 'distributions',
    categoryLabel: 'Distributions & Joie',
    title: 'Célébration en plein air',
    caption:
      'Des dizaines de mains levées vers le ciel : un instant fort de solidarité partagée.',
    mediaType: 'image',
    mediaUrl: FIELD_MEDIA.miangOutdoorBags,
    aspectRatio: '16:9',
    imagePosition: 'center',
  },
  {
    id: 'gal-equipe-inclusion',
    figureNumber: 'Photo 14',
    category: 'equipe',
    categoryLabel: 'Solidarité & Équipe',
    title: 'Présence attentive auprès de chaque enfant',
    caption:
      'Sur le terrain avec le sourire, à l’écoute de chaque enfant et de chaque famille.',
    mediaType: 'image',
    mediaUrl: FIELD_MEDIA.teamInclusiveVisit,
    aspectRatio: '9:16',
    imagePosition: 'top',
  },
];

export const OFFICIAL_CONTACT: OfficialContactInfo = {
  organizationName: 'Green Hand Œuvre Caritative',
  addressLabel: 'Adresse officielle du siège à compléter ultérieurement',
  email: '',
  phone: '',
  hoursLabel: 'Horaires de permanence à préciser ultérieurement',
  socialNote:
    'Les liens vers les canaux de communication officiels de Green Hand Œuvre Caritative seront ajoutés dès leur validation.',
};
