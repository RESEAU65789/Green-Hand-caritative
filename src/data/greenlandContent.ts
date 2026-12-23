import {
  CharityAction,
  GalleryItem,
  ObjectiveItem,
  OfficialContactInfo,
  SchoolEntry,
  ValueItem,
} from '../types/greenland';

/**
 * FICHIER CENTRAL DE CONTENU — Fondation Green Hand coop CA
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
  orphanageChildrenGroup: '/assets/aistudio/IMG-20261215-WA0034_1__75de1b4b.jpg',
  schoolLeadersGroup: '/assets/aistudio/IMG-20261215-WA0057_ac655cf3.jpg',
  yellowUniformCourtyard: '/assets/aistudio/IMG-20261215-WA0065_47f676be.jpg',
  volunteerFacingStudents: '/assets/aistudio/IMG-20261215-WA0069_ad8c4782.jpg',
  ruralSchoolGiftsRaised: '/assets/aistudio/IMG-20261215-WA0072_53c330cf.jpg',
  cheerfulBannersCourtyard: '/assets/aistudio/IMG-20261215-WA0084_6d1369c3.jpg',
  // Lot 3
  preschoolMerciVideo: '/assets/aistudio/VID-20261215-WA0090_4ffa725f.mp4',
  toddlerHopefulPortrait: '/assets/aistudio/IMG-20261222-WA0012_21f7c333.jpg',
  birthdayCakeCelebration: '/assets/aistudio/IMG-20261215-WA0044_55a3fdd3.jpg',
  palmTreesBlueUniforms: '/assets/aistudio/IMG-20261120-WA0078_1__cb4766e8.jpg',
  pinkUniformsCourtyard: '/assets/aistudio/IMG-20261120-WA0074_3fa771de.jpg',
  // Lot 4
  preschoolPinkBagsClassroom: '/assets/aistudio/IMG-20261120-WA0041_1d8062d0.jpg',
  yellowUniformLeadersSmile: '/assets/aistudio/IMG-20261215-WA0070_ef3ac579.jpg',
} as const;

export const SITE_IDENTITY = {
  brandName: 'Fondation Green Hand coop CA',
  subtitle: 'Œuvres caritatives, solidarité et soutien à l’éducation',
  heroHeadline: 'Parce que chaque enfant mérite de se sentir entouré',
  heroLead:
    'Derrière chaque visite de Fondation Green Hand coop CA, il y a une main tendue, une écoute vraie et ces éclats de rire d’enfants qui transforment à jamais ceux qui les partagent.',
  missionStatement:
    'Prendre le temps d’écouter un enfant, encourager toute une classe et rappeler à chacun qu’il n’est pas seul : telle est la promesse de cœur qui guide chacun de nos pas.',
  independenceNote:
    'Site institutionnel consacré exclusivement aux œuvres caritatives, aux actions sociales et aux initiatives éducatives de Fondation Green Hand coop CA.',
} as const;

export const REACH_SUMMARY = {
  monthlySummary:
    'Retrouvez les 14 écoles et l’orphelinat Le Bon Berger visités à Bafoussam, Basse, Bakassa et Souza, représentant un effectif cumulé de 1 963 enfants et élèves.',
  featuredRegions: 'Bafoussam · Basse · Bakassa · Souza',
} as const;

export const ABOUT_CONTENT = {
  visionTitle: 'Aller là où un regard bienveillant peut illuminer une journée d’enfance',
  visionBody:
    'Ce qui nous touche le plus sur le terrain ne tient pas dans un discours : c’est la main d’un grand frère qui rassure son petit frère, le sourire timide qui s’ouvre peu à peu en salle de classe, et la fierté dans les yeux d’un élève encouragé devant ses camarades. Nous croyons qu’une présence humaine sincère laisse une empreinte durable dans le cœur d’un enfant.',
  editorialQuote:
    'Que votre passage dans notre école soit agréable et rempli de belles émotions.',
  values: [
    {
      index: '01',
      title: 'La tendresse avant tout',
      description:
        'S’asseoir à hauteur d’enfant, prendre le temps d’écouter et offrir une présence douce, patiente et rassurante.',
    },
    {
      index: '02',
      title: 'Dignité & Inclusion',
      description:
        'Veiller à ce que chaque enfant, sans aucune distinction, se sente pleinement accueilli, respecté et entouré.',
    },
    {
      index: '03',
      title: 'Croire en leur avenir',
      description:
        'Soutenir les élèves et saluer le dévouement quotidien des enseignants qui font vivre chaque salle de classe.',
    },
    {
      index: '04',
      title: 'Fidélité sur le terrain',
      description:
        'Revenir, tisser des liens sincères avec les communautés et rester proches de celles et ceux qui portent l’enfance.',
    },
  ] satisfies ValueItem[],
  objectivesIntro:
    'Pas de promesses abstraites ni de grands slogans : chacun de nos objectifs est né d’un regard croisé, d’une cour d’école habitée et de la volonté de rester fidèles à ce que nous vivons sur le terrain.',
  objectivesSignature:
    'Parce que chez Fondation Green Hand coop CA, chaque objectif porte d’abord le visage et le prénom d’un enfant.',
  objectives: [
    {
      index: '01',
      focusLabel: 'Fidélité & présence',
      horizon: 'Bafoussam · Basse · Bakassa · Souza',
      title: 'Revenir, là où un visage nous attend déjà',
      description:
        'Fondation Green Hand coop CA ne veut pas être le simple passage d’un matin. Nous choisissons de revenir dans les écoles et à l’orphelinat Le Bon Berger où des liens sincères sont nés, afin que chaque enfant et chaque famille sentent qu’une main tendue reste fidèle dans le temps.',
      promise: 'Transformer chaque première rencontre en lien durable.',
      iconKey: 'heartHandshake',
    },
    {
      index: '02',
      focusLabel: 'Écoute & tendresse',
      horizon: 'Rencontres individuelles & accueil',
      title: 'Prendre le temps de s’asseoir à hauteur d’enfant',
      description:
        'Avant les photos et les applaudissements, il y a un enfant timide qui cherche un regard doux, un aîné qui serre tendrement le plus petit contre lui. Nous voulons préserver cette qualité d’écoute qui rassure, console et redonne confiance.',
      promise: 'Ne jamais presser un sourire : lui laisser le temps d’éclore.',
      iconKey: 'ear',
    },
    {
      index: '03',
      focusLabel: 'Dignité & inclusion',
      horizon: 'Filles & garçons · Sans aucune distinction',
      title: 'Veiller à ce qu’aucun enfant ne reste au bord du chemin',
      description:
        'Dans chaque cour d’école comme dans chaque salle de classe, chaque fille et chaque garçon mérite exactement la même place au soleil, le même respect et la même part de joie partagée, quelles que soient son histoire ou ses fragilités.',
      promise: 'Faire de l’égalité des sourires une exigence de chaque visite.',
      iconKey: 'users',
    },
    {
      index: '04',
      focusLabel: 'Écoles & vocations',
      horizon: 'Directeurs, enseignants & communautés',
      title: 'Honorer celles et ceux qui portent les classes au quotidien',
      description:
        'Une école tient debout grâce à la patience des enseignantes, au dévouement des directeurs et au courage des communautés locales. Nous avons à cœur de saluer leur travail, d’écouter leur réalité et de nourrir ensemble la fierté d’apprendre.',
      promise: 'Marcher main dans la main avec les bâtisseurs de l’ombre.',
      iconKey: 'graduationCap',
    },
    {
      index: '05',
      focusLabel: 'Mémoire & élan collectif',
      horizon: 'Voix d’enfants & solidarité élargie',
      title: 'Faire rayonner la gratitude entendue dans les cours d’école',
      description:
        'Leurs chants du matin, leurs bras levés sous les manguiers et ce « Merci ! » lancé à l’unisson ne doivent pas s’éteindre à la sortie du portail. Nous partageons ces instants vrais pour toucher d’autres cœurs et faire grandir l’élan de solidarité.',
      promise: 'Éveiller les consciences par la beauté simple de ces visages.',
      iconKey: 'sun',
    },
  ] satisfies ObjectiveItem[],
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
    categoryLabel: 'Solidarité & Orphelinat',
    title: 'Visites chaleureuses à l’orphelinat Le Bon Berger',
    summary:
      'Présence attentive auprès des enfants accueillis et des tout-petits, dans une atmosphère familiale faite de tendresse, d’écoute et de proximité.',
    emotionNote:
      'Un moment de partage tout en douceur avec chaque enfant.',
    imageUrl: FIELD_MEDIA.orphanageChildrenGroup,
    imageAlt:
      'Enfants réunis lors d’une visite chaleureuse à l’orphelinat Le Bon Berger',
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
    id: 'diligent-bilingual-college',
    index: '01',
    name: 'Diligent Bilingual College (General and Technical Education)',
    location: 'Bafoussam',
    typeLabel: 'Collège bilingue',
    reachedCount: 62,
    reachedUnit: 'élèves touchés',
  },
  {
    id: 'diligent-bilingual-school-bafoussam',
    index: '02',
    name: 'Diligent Bilingual School',
    location: 'Bafoussam',
    typeLabel: 'Établissement bilingue',
    reachedCount: 304,
    reachedUnit: 'élèves touchés',
  },
  {
    id: 'cetic-basse',
    index: '03',
    name: 'CETIC de Basse',
    location: 'Basse',
    typeLabel: 'Enseignement technique',
    reachedCount: 28,
    reachedUnit: 'élèves touchés',
  },
  {
    id: 'ecole-publique-basse',
    index: '04',
    name: 'École publique de Basse',
    location: 'Basse',
    typeLabel: 'École publique',
    reachedCount: 120,
    reachedUnit: 'élèves touchés',
  },
  {
    id: 'orphelinat-bon-berger',
    index: '05',
    name: 'Orphelinat Le Bon Berger',
    location: 'Orphelinat',
    typeLabel: 'Orphelinat',
    reachedCount: 65,
    reachedUnit: 'enfants touchés',
  },
  {
    id: 'ecole-basse-2',
    index: '06',
    name: 'École publique de Basse 2',
    location: 'Basse',
    typeLabel: 'École publique',
    reachedCount: 185,
    reachedUnit: 'élèves touchés',
  },
  {
    id: 'ecole-eec-basse',
    index: '07',
    name: 'École EEC de Basse',
    location: 'Basse',
    typeLabel: 'Établissement scolaire',
    reachedCount: 84,
    reachedUnit: 'élèves touchés',
  },
  {
    id: 'ecole-publique-bakassa-1',
    index: '08',
    name: 'École publique de Bakassa 1',
    location: 'Bakassa',
    typeLabel: 'École publique',
    reachedCount: 130,
    reachedUnit: 'élèves touchés',
  },
  {
    id: 'ecole-mission-catholique-bakassa',
    index: '09',
    name: 'École mission catholique de Bakassa',
    location: 'Bakassa',
    typeLabel: 'École confessionnelle',
    reachedCount: 30,
    reachedUnit: 'élèves touchés',
  },
  {
    id: 'lycee-bilingue-bakassa',
    index: '10',
    name: 'Lycée bilingue de Bakassa',
    location: 'Bakassa',
    typeLabel: 'Lycée bilingue',
    reachedCount: 60,
    reachedUnit: 'élèves touchés',
  },
  {
    id: 'ecole-maternelle-souza',
    index: '11',
    name: 'École maternelle de Souza',
    location: 'Souza',
    typeLabel: 'École maternelle',
    reachedCount: 60,
    reachedUnit: 'élèves touchés',
  },
  {
    id: 'ecole-publique-souza-groupe-1',
    index: '12',
    name: 'École publique de Souza Groupe 1',
    location: 'Souza',
    typeLabel: 'École publique',
    reachedCount: 313,
    reachedUnit: 'élèves touchés',
  },
  {
    id: 'ecole-publique-souza-groupe-2',
    index: '13',
    name: 'École publique de Souza Groupe 2',
    location: 'Souza',
    typeLabel: 'École publique',
    reachedCount: 234,
    reachedUnit: 'élèves touchés',
  },
  {
    id: 'ecole-plein-evangile-souza',
    index: '14',
    name: 'École du Plein Évangile',
    location: 'Souza',
    typeLabel: 'Établissement scolaire',
    reachedCount: 220,
    reachedUnit: 'élèves touchés',
  },
  {
    id: 'ecole-miang',
    index: '15',
    name: 'École de Miang',
    location: 'Souza',
    typeLabel: 'Établissement scolaire',
    reachedCount: 68,
    reachedUnit: 'élèves touchés',
  },
];

export interface SchoolOverviewPhoto {
  url: string;
  alt: string;
  orientation: 'landscape' | 'portrait';
  position?: 'top' | 'center';
}

export const SCHOOL_OVERVIEW_PHOTOS: SchoolOverviewPhoto[] = [
  {
    url: FIELD_MEDIA.palmTreesBlueUniforms,
    alt: 'Élèves en uniforme bleu réunis sous les palmiers avec l’équipe Fondation Green Hand coop CA',
    orientation: 'landscape',
    position: 'top',
  },
  {
    url: FIELD_MEDIA.pinkUniformsCourtyard,
    alt: 'Jeunes enfants en uniforme rose rassemblés dans la cour avec l’équipe et les responsables locaux',
    orientation: 'landscape',
    position: 'top',
  },
  {
    url: FIELD_MEDIA.yellowUniformCourtyard,
    alt: 'Grand rassemblement d’élèves dans une cour d’école en plein air',
    orientation: 'landscape',
    position: 'top',
  },
  {
    url: FIELD_MEDIA.cheerfulBannersCourtyard,
    alt: 'Élèves levant leurs présents avec enthousiasme lors d’une visite solidaire',
    orientation: 'landscape',
    position: 'top',
  },
  {
    url: FIELD_MEDIA.miangCelebrationWide,
    alt: 'Large groupe d’enfants souriants rassemblés à l’ombre des arbres',
    orientation: 'landscape',
    position: 'center',
  },
  {
    url: FIELD_MEDIA.ruralSchoolGiftsRaised,
    alt: 'Équipe et responsables devant une cour d’élèves levant les bras en signe de joie',
    orientation: 'landscape',
    position: 'top',
  },
  {
    url: FIELD_MEDIA.birthdayCakeCelebration,
    alt: 'Moment de fête et de partage autour d’un gâteau entouré d’enfants souriants',
    orientation: 'portrait',
    position: 'top',
  },
  {
    url: FIELD_MEDIA.toddlerHopefulPortrait,
    alt: 'Portrait plein de tendresse d’un tout-petit levant les yeux vers l’objectif',
    orientation: 'portrait',
    position: 'top',
  },
  {
    url: FIELD_MEDIA.orphanageChildrenGroup,
    alt: 'Enfants réunis dans un moment de fraternité et de douceur',
    orientation: 'portrait',
    position: 'top',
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
    id: 'gal-video-merci-petits',
    figureNumber: 'Vidéo 03',
    category: 'video',
    categoryLabel: 'Vidéo terrain',
    title: 'La remise en maternelle — Chaque enfant compte',
    caption:
      'De table en table, l’équipe remet personnellement un présent à chaque tout-petit de la classe, y compris un enfant en fauteuil roulant, dans un moment chaleureux ponctué de « Merci ! » en chœur.',
    mediaType: 'video',
    mediaUrl: FIELD_MEDIA.preschoolMerciVideo,
    posterUrl: FIELD_MEDIA.preschoolPinkBagsClassroom,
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
    categoryLabel: 'Fraternité & Accueil',
    title: 'Fraternité et tendresse à hauteur d’enfants',
    caption:
      'Un aîné porte doucement le plus petit dans ses bras, des regards confiants tournés vers demain : un instant d’une humanité bouleversante.',
    mediaType: 'image',
    mediaUrl: FIELD_MEDIA.orphanageChildrenGroup,
    aspectRatio: '9:16',
    imagePosition: 'top',
  },
  {
    id: 'gal-selfie-equipe',
    figureNumber: 'Photo 05',
    category: 'equipe',
    categoryLabel: 'Solidarité & Équipe',
    title: 'La chaleur d’un sourire partagé',
    caption:
      'Trois visages rayonnants et un tout-petit blotti tout contre elles : la tendresse se vit aussi dans la simplicité de ces instants.',
    mediaType: 'image',
    mediaUrl: FIELD_MEDIA.teamWarmSelfie,
    aspectRatio: '16:9',
    imagePosition: 'top',
  },
  {
    id: 'gal-responsables-ecole',
    figureNumber: 'Photo 06',
    category: 'equipe',
    categoryLabel: 'Solidarité & Équipe',
    title: 'Main dans la main avec ceux qui veillent sur les élèves',
    caption:
      'Aux côtés des directeurs, enseignants et anciens du village qui consacrent leur cœur à l’éducation de la jeunesse.',
    mediaType: 'image',
    mediaUrl: FIELD_MEDIA.schoolLeadersGroup,
    aspectRatio: '4:3',
    imagePosition: 'top',
  },
  {
    id: 'gal-face-eleves',
    figureNumber: 'Photo 07',
    category: 'ecoles',
    categoryLabel: 'Rencontres scolaires',
    title: 'L’émotion d’être attendus dans la cour d’école',
    caption:
      'Des rangs d’élèves attentifs et chaleureux, venus écouter et partager un moment de cœur en plein air.',
    mediaType: 'image',
    mediaUrl: FIELD_MEDIA.volunteerFacingStudents,
    aspectRatio: '9:16',
    imagePosition: 'top',
  },
  {
    id: 'gal-arbres-joie',
    figureNumber: 'Photo 08',
    category: 'distributions',
    categoryLabel: 'Distributions & Joie',
    title: 'Sous les manguiers, une marée de sourires',
    caption:
      'Quand les sachets s’élèvent et que les rires fusent d’un bout à l’autre de la cour, la joie des enfants balaie toute fatigue.',
    mediaType: 'image',
    mediaUrl: FIELD_MEDIA.miangCelebrationWide,
    aspectRatio: '16:9',
    imagePosition: 'center',
  },
  {
    id: 'gal-cour-groupe',
    figureNumber: 'Photo 09',
    category: 'ecoles',
    categoryLabel: 'Rencontres scolaires',
    title: 'Une grande famille réunie devant les classes',
    caption:
      'Les tout-petits serrés les uns contre les autres devant leur école, fiers de tenir leur présent contre eux.',
    mediaType: 'image',
    mediaUrl: FIELD_MEDIA.bakassaFacadeGroup,
    aspectRatio: '3:4',
    imagePosition: 'top',
  },
  {
    id: 'gal-classe-sourire',
    figureNumber: 'Photo 10',
    category: 'distributions',
    categoryLabel: 'Distributions & Joie',
    title: 'Des yeux qui brillent en salle de classe',
    caption:
      'Au milieu des élèves en uniforme vert, la fierté de recevoir une attention rien que pour soi.',
    mediaType: 'image',
    mediaUrl: FIELD_MEDIA.classroomVolunteerSmile,
    aspectRatio: '16:9',
    imagePosition: 'top',
  },
  {
    id: 'gal-eleves-cour',
    figureNumber: 'Photo 11',
    category: 'ecoles',
    categoryLabel: 'Rencontres scolaires',
    title: 'Visages d’enfance devant leur école',
    caption:
      'Des regards calmes, curieux et pleins d’espérance au terme d’une matinée de partage.',
    mediaType: 'image',
    mediaUrl: FIELD_MEDIA.bakassaStudentsSmile,
    aspectRatio: '4:3',
    imagePosition: 'top',
  },
  {
    id: 'gal-plein-air-mains',
    figureNumber: 'Photo 12',
    category: 'distributions',
    categoryLabel: 'Distributions & Joie',
    title: 'Des dizaines de mains levées vers l’avenir',
    caption:
      'Chaque bras tendu vers le ciel dit l’élan d’une enfance qui ne demande qu’à être encouragée et aimée.',
    mediaType: 'image',
    mediaUrl: FIELD_MEDIA.miangOutdoorBags,
    aspectRatio: '16:9',
    imagePosition: 'center',
  },
  {
    id: 'gal-equipe-inclusion',
    figureNumber: 'Photo 13',
    category: 'equipe',
    categoryLabel: 'Dignité & Inclusion',
    title: 'Ne laisser aucun enfant en marge',
    caption:
      'À ses côtés avec le sourire et une attention sincère : chaque visite rappelle que chaque enfant mérite la même tendresse et la même joie.',
    mediaType: 'image',
    mediaUrl: FIELD_MEDIA.teamInclusiveVisit,
    aspectRatio: '9:16',
    imagePosition: 'top',
  },
  {
    id: 'gal-palmiers-bleus',
    figureNumber: 'Photo 14',
    category: 'ecoles',
    categoryLabel: 'Rencontres scolaires',
    title: 'Sous les palmiers, un moment d’unité avec les élèves',
    caption:
      'Élèves en uniforme bleu, responsable local et équipe Fondation Green Hand coop CA réunis devant les collines verdoyantes.',
    mediaType: 'image',
    mediaUrl: FIELD_MEDIA.palmTreesBlueUniforms,
    aspectRatio: '4:3',
    imagePosition: 'top',
  },
  {
    id: 'gal-uniformes-roses',
    figureNumber: 'Photo 15',
    category: 'ecoles',
    categoryLabel: 'Rencontres scolaires',
    title: 'Des regards curieux et chaleureux dans la cour',
    caption:
      'Les plus jeunes enfants en uniforme rose rassemblés auprès de l’équipe et des encadrants lors d’une visite matinale.',
    mediaType: 'image',
    mediaUrl: FIELD_MEDIA.pinkUniformsCourtyard,
    aspectRatio: '4:3',
    imagePosition: 'top',
  },
  {
    id: 'gal-gateau-partage',
    figureNumber: 'Photo 16',
    category: 'distributions',
    categoryLabel: 'Distributions & Joie',
    title: 'Un gâteau et des rires partagés ensemble',
    caption:
      'Un instant simple et lumineux où les plus jeunes et les aînés célèbrent ensemble la chaleur d’une vraie présence.',
    mediaType: 'image',
    mediaUrl: FIELD_MEDIA.birthdayCakeCelebration,
    aspectRatio: '9:16',
    imagePosition: 'top',
  },
  {
    id: 'gal-regard-tout-petit',
    figureNumber: 'Photo 17',
    category: 'equipe',
    categoryLabel: 'Proximité & Écoute',
    title: 'La lumière dans les yeux d’un tout-petit',
    caption:
      'Un regard sincère et désarmant qui rappelle à lui seul pourquoi chaque visite compte autant.',
    mediaType: 'image',
    mediaUrl: FIELD_MEDIA.toddlerHopefulPortrait,
    aspectRatio: '9:16',
    imagePosition: 'top',
  },
  {
    id: 'gal-maternelle-sachets-roses',
    figureNumber: 'Photo 18',
    category: 'distributions',
    categoryLabel: 'Distributions & Joie',
    title: 'Mains levées et grands sourires en maternelle',
    caption:
      'Les tout-petits lèvent fièrement leurs sachets roses « Thank You » depuis leurs tables de classe, dans une vague de joie spontanée.',
    mediaType: 'image',
    mediaUrl: FIELD_MEDIA.preschoolPinkBagsClassroom,
    aspectRatio: '9:16',
    imagePosition: 'top',
  },
  {
    id: 'gal-equipe-eleves-jaunes',
    figureNumber: 'Photo 19',
    category: 'equipe',
    categoryLabel: 'Solidarité & Équipe',
    title: 'Sourires partagés avec la direction et les élèves',
    caption:
      'L’équipe Fondation Green Hand coop CA et les encadrants locaux réunis devant une cour d’élèves en uniforme jaune et vert brandissant leurs présents.',
    mediaType: 'image',
    mediaUrl: FIELD_MEDIA.yellowUniformLeadersSmile,
    aspectRatio: '16:9',
    imagePosition: 'top',
  },
];

export const OFFICIAL_CONTACT: OfficialContactInfo = {
  organizationName: 'Fondation Green Hand coop CA',
  addressLabel: 'Douala, Cameroun',
  email: 'contact@greenhandcoopca.com',
  phone: '681 91 37 21',
  secondaryPhone: '693 49 72 01',
  hoursLabel: 'De 8h à 17h',
  socialNote:
    'Les liens vers les canaux de communication officiels de Fondation Green Hand coop CA seront ajoutés dès leur validation.',
};
