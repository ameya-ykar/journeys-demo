export interface StoryItem {
  id: string;
  poi: string;
  titleEn: string;
  titleFr: string;
  en: string;
  fr: string;
}

export const stories: StoryItem[] = [
  {
    id: 'st1',
    poi: 'chambord',
    titleEn: 'The castle on the river',
    titleFr: 'Le château sur le fleuve',
    en: 'Look out of the window on the left. Somewhere beyond those trees is Chambord, the biggest castle in the Loire Valley. King François the First started building it in 1519. Inside there is a famous staircase shaped like a double spiral: two people can go up and down at the same time and never meet. Some people think Leonardo da Vinci, who lived nearby at the end of his life, gave the idea.',
    fr: "Regardez par la fenêtre à gauche. Derrière ces arbres se cache Chambord, le plus grand château de la vallée de la Loire. Le roi François Ier a commencé sa construction en 1519. À l'intérieur, un célèbre escalier en double spirale permet à deux personnes de monter et descendre sans jamais se croiser. Certains pensent que Léonard de Vinci, qui vivait tout près à la fin de sa vie, en a eu l'idée.",
  },
  {
    id: 'st2',
    poi: 'loire',
    titleEn: "France's longest river",
    titleFr: 'Le plus long fleuve de France',
    en: 'That wide river is the Loire. It is the longest river in France, about a thousand kilometres from the mountains to the Atlantic Ocean. So many kings built castles along it that people call it the Valley of the Kings.',
    fr: "Ce grand fleuve, c'est la Loire. C'est le plus long fleuve de France : environ mille kilomètres des montagnes jusqu'à l'océan Atlantique. Tant de rois y ont construit des châteaux qu'on l'appelle la vallée des Rois.",
  },
];

export interface QuizQuestion {
  q_en: string;
  q_fr: string;
  options_en: [string, string, string];
  options_fr: [string, string, string];
  answer: number;
}

export const quiz: QuizQuestion[] = [
  {
    q_en: 'What did King François I build here?',
    q_fr: "Qu'a construit le roi François Ier ici ?",
    options_en: ['A castle', 'A bridge', 'A harbour'],
    options_fr: ['Un château', 'Un pont', 'Un port'],
    answer: 0,
  },
  {
    q_en: "What shape is Chambord's famous staircase?",
    q_fr: 'Quelle forme a le célèbre escalier de Chambord ?',
    options_en: ['A double spiral', 'A square', 'A ladder'],
    options_fr: ['Une double spirale', 'Un carré', 'Une échelle'],
    answer: 0,
  },
  {
    q_en: 'Which river flows past the castles?',
    q_fr: 'Quel fleuve passe près des châteaux ?',
    options_en: ['The Loire', 'The Seine', 'The Rhône'],
    options_fr: ['La Loire', 'La Seine', 'Le Rhône'],
    answer: 0,
  },
];
