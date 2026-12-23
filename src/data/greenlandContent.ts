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
    'À travers ses visites dans les écoles et à l’orphelinat Le Bon Berger, Fondation Green Hand coop CA œuvre pour la solidarité, le soutien éducatif et l’accompagnement de proximité.',
  missionStatement:
    'Accompagner les enfants, soutenir les établissements scolaires et collaborer durablement avec les équipes éducatives et communautaires : telle est la mission de Fondation Green Hand coop CA.',
  independenceNote:
    'Site institutionnel consacré exclusivement aux œuvres caritatives, aux actions sociales et aux initiatives éducatives de Fondation Green Hand coop CA.',
} as const;

export const REACH_SUMMARY = {
  monthlySummary:
    'Retrouvez les 14 écoles et l’orphelinat Le Bon Berger visités à Bafoussam, Bamoungoum, Bakassa et Souza, représentant un effectif cumulé de 1 963 enfants et élèves.',
  featuredRegions: 'Bafoussam · Bamoungoum · Bakassa · Souza',
} as const;

export const ABOUT_CONTENT = {
  visionTitle: 'Agir avec constance et responsabilité auprès des enfants et des écoles',
  visionBody:
    'L’engagement de Fondation Green Hand coop CA repose sur des actions concrètes et respectueuses : aller à la rencontre des établissements scolaires et de l’orphelinat Le Bon Berger, dialoguer avec les responsables locaux et encourager les élèves dans leur parcours. Nous croyons qu’une présence régulière et organisée contribue durablement au bien-être des communautés.',
  editorialQuote:
    'Que votre passage dans notre école soit agréable et rempli de belles émotions.',
  values: [
    {
      index: '01',
      title: 'Écoute et respect',
      description:
        'Aborder chaque visite avec bienveillance, humilité et considération envers les enfants, les familles et les encadrants.',
    },
    {
      index: '02',
      title: 'Dignité & Inclusion',
      description:
        'Veiller à ce que chaque enfant, sans aucune distinction, soit accueilli, respecté et associé pleinement aux actions menées.',
    },
    {
      index: '03',
      title: 'Soutien à l’éducation',
      description:
        'Encourager les élèves dans leur scolarité et saluer l’engagement quotidien des enseignants et des directions d’école.',
    },
    {
      index: '04',
      title: 'Engagement durable',
      description:
        'Assurer une présence suivie sur le terrain et bâtir des relations de confiance avec les acteurs éducatifs locaux.',
    },
  ] satisfies ValueItem[],
  objectivesIntro:
    'Nos objectifs s’appuient sur l’expérience acquise lors de nos visites sur le terrain et sur la volonté de maintenir une action sociale claire, respectueuse et utile.',
  objectivesSignature:
    'Fondation Green Hand coop CA — Une solidarité structurée au service de l’éducation et de l’enfance.',
  objectives: [
    {
      index: '01',
      focusLabel: 'Continuité & suivi',
      horizon: 'Bafoussam · Bamoungoum · Bakassa · Souza',
      title: 'Inscrire nos visites dans la durée',
      description:
        'Fondation Green Hand coop CA privilégie un accompagnement suivi auprès des écoles et de l’orphelinat Le Bon Berger, afin de consolider dans le temps les relations nouées avec les directions, les enseignants et les communautés.',
      promise: 'Faire de chaque rencontre le socle d’une relation durable.',
      iconKey: 'heartHandshake',
    },
    {
      index: '02',
      focusLabel: 'Écoute & proximité',
      horizon: 'Rencontres de terrain & dialogue',
      title: 'Privilégier une approche attentive et humaine',
      description:
        'Chaque intervention est préparée dans le dialogue avec les responsables sur place, afin de garantir un accueil respectueux et une attention sincère portée à chaque enfant rencontré.',
      promise: 'Agir avec tact, simplicité et considération à chaque étape.',
      iconKey: 'ear',
    },
    {
      index: '03',
      focusLabel: 'Dignité & inclusion',
      horizon: 'Filles & garçons · Sans aucune distinction',
      title: 'Garantir une approche équitable et inclusive',
      description:
        'Dans chaque établissement visité, nous veillons à ce que chaque fille et chaque garçon bénéficie du même respect et de la même considération, sans aucune distinction.',
      promise: 'Faire de l’inclusion un principe constant de nos actions.',
      iconKey: 'users',
    },
    {
      index: '04',
      focusLabel: 'Partenariat éducatif',
      horizon: 'Directeurs, enseignants & communautés',
      title: 'Valoriser le travail des équipes éducatives locales',
      description:
        'La réussite scolaire repose avant tout sur l’engagement des enseignants, des directeurs et des communautés. Nous tenons à saluer leur travail quotidien et à collaborer avec eux dans un esprit de confiance.',
      promise: 'Avancer en concertation étroite avec les acteurs de terrain.',
      iconKey: 'graduationCap',
    },
    {
      index: '05',
      focusLabel: 'Transparence & partage',
      horizon: 'Information & élan solidaire',
      title: 'Rendre compte de nos actions avec sobriété et clarté',
      description:
        'À travers ce site et les images de nos visites, nous documentons nos initiatives caritatives afin d’informer le public et d’encourager un engagement solidaire responsable.',
      promise: 'Partager des témoignages authentiques et respectueux.',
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
    title: 'Visites solidaires à l’orphelinat Le Bon Berger',
    summary:
      'Présence attentive auprès des enfants accueillis et des responsables de l’établissement, dans un esprit d’écoute, de respect et de solidarité.',
    emotionNote:
      'Un moment d’échange et de partage au sein de l’orphelinat.',
    imageUrl: FIELD_MEDIA.orphanageChildrenGroup,
    imageAlt:
      'Enfants réunis lors d’une visite solidaire à l’orphelinat Le Bon Berger',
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
    location: 'Bamoungoum',
    typeLabel: 'Enseignement technique',
    reachedCount: 28,
    reachedUnit: 'élèves touchés',
  },
  {
    id: 'ecole-publique-basse',
    index: '04',
    name: 'École publique de Basse',
    location: 'Bamoungoum',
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
    location: 'Bamoungoum',
    typeLabel: 'École publique',
    reachedCount: 185,
    reachedUnit: 'élèves touchés',
  },
  {
    id: 'ecole-eec-basse',
    index: '07',
    name: 'École EEC de Basse',
    location: 'Bamoungoum',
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
    alt: 'Moment de convivialité et de partage avec les enfants lors d’une visite',
    orientation: 'portrait',
    position: 'top',
  },
  {
    url: FIELD_MEDIA.toddlerHopefulPortrait,
    alt: 'Jeune enfant photographié lors d’une visite de Fondation Green Hand coop CA',
    orientation: 'portrait',
    position: 'top',
  },
  {
    url: FIELD_MEDIA.orphanageChildrenGroup,
    alt: 'Enfants réunis lors d’une visite solidaire',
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
      'De table en table, l’équipe remet individuellement un présent à chaque élève présent dans la classe, dans un esprit d’inclusion et de respect, ponctué des remerciements des enfants.',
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
    categoryLabel: 'Rencontres & Accueil',
    title: 'Rencontre auprès des enfants accueillis',
    caption:
      'Enfants réunis à l’occasion d’une visite solidaire menée par l’équipe Fondation Green Hand coop CA.',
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
    title: 'Membres de l’équipe lors d’une visite de terrain',
    caption:
      'Un moment de convivialité entre les membres de l’équipe mobilisés auprès des enfants.',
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
    title: 'Rassemblement des élèves dans la cour ombragée',
    caption:
      'Remise solidaire en plein air rassemblant un grand nombre d’élèves et les encadrants locaux.',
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
    title: 'Photo de groupe devant les salles de classe',
    caption:
      'Élèves et équipe réunis devant l’établissement après la remise des présents.',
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
    title: 'Intervention en salle de classe',
    caption:
      'Échange direct avec les élèves réunis en classe lors d’une étape scolaire.',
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
    title: 'Élèves réunis devant leur école',
    caption:
      'Fin de visite scolaire avec les enfants et les membres de la communauté éducative.',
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
    title: 'Élèves brandissant leurs présents en plein air',
    caption:
      'Mobilisation collective dans la cour lors d’une action de distribution.',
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
    title: 'Présence inclusive auprès de chaque enfant',
    caption:
      'L’équipe veille à associer chaque enfant aux activités et aux remises solidaires, dans le respect et la dignité.',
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
    title: 'Sous les palmiers, photo officielle avec les élèves',
    caption:
      'Élèves en uniforme bleu, responsable local et équipe Fondation Green Hand coop CA réunis lors d’une visite scolaire.',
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
    title: 'Accueil des jeunes élèves dans la cour',
    caption:
      'Élèves en uniforme rose rassemblés auprès de l’équipe et des encadrants lors d’une visite matinale.',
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
    title: 'Moment de convivialité et de partage',
    caption:
      'Temps de rassemblement convivial autour d’un partage collectif avec les enfants accueillis.',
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
    title: 'Rencontre auprès des plus jeunes enfants',
    caption:
      'Portrait réalisé lors d’une visite de terrain dédiée à l’accompagnement de la petite enfance.',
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
