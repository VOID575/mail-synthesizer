import { Email, AISummary } from "../types/email";

export const mockEmails: Email[] = [
  {
    id: "1",
    sender: "Marie Dupont",
    senderEmail: "marie.dupont@entreprise.fr",
    subject: "Rapport trimestriel Q4 - À valider",
    preview: "Bonjour, veuillez trouver ci-joint le rapport du quatrième trimestre pour validation...",
    content: "Bonjour,\n\nVeuillez trouver ci-joint le rapport du quatrième trimestre pour validation avant notre réunion de lundi prochain.\n\nMerci de me faire un retour d'ici vendredi.\n\nCordialement,\nMarie",
    timestamp: new Date("2025-11-28T09:15:00"),
    isRead: false,
    isImportant: true,
    category: "work"
  },
  {
    id: "2",
    sender: "Pierre Martin",
    senderEmail: "p.martin@techcorp.com",
    subject: "Réunion projet Alpha - Changement d'horaire",
    preview: "La réunion prévue mardi à 14h est reportée à 16h en raison d'un conflit d'agenda...",
    content: "Bonjour à tous,\n\nLa réunion prévue mardi à 14h est reportée à 16h en raison d'un conflit d'agenda.\n\nMerci de confirmer votre présence.\n\nPierre",
    timestamp: new Date("2025-11-28T10:30:00"),
    isRead: false,
    isImportant: true,
    category: "work"
  },
  {
    id: "3",
    sender: "Newsletter Tech",
    senderEmail: "news@techweekly.com",
    subject: "Les tendances IA de novembre 2025",
    preview: "Découvrez les dernières innovations en intelligence artificielle ce mois-ci...",
    content: "Cher abonné,\n\nDécouvrez les dernières innovations en intelligence artificielle ce mois-ci : nouveaux modèles de langage, avancées en vision par ordinateur, et plus encore.\n\nBonne lecture !",
    timestamp: new Date("2025-11-28T08:00:00"),
    isRead: true,
    isImportant: false,
    category: "newsletter"
  },
  {
    id: "4",
    sender: "Sophie Bernard",
    senderEmail: "sophie.b@company.fr",
    subject: "Question urgente - Budget 2026",
    preview: "J'aurais besoin de clarifications sur les allocations budgétaires pour 2026...",
    content: "Bonjour,\n\nJ'aurais besoin de clarifications sur les allocations budgétaires pour 2026, notamment concernant le département R&D.\n\nPouvons-nous en discuter rapidement ?\n\nMerci,\nSophie",
    timestamp: new Date("2025-11-28T11:45:00"),
    isRead: false,
    isImportant: true,
    category: "work"
  },
  {
    id: "5",
    sender: "Thomas Rousseau",
    senderEmail: "thomas.r@gmail.com",
    subject: "Invitation dîner samedi",
    preview: "Salut ! On organise un dîner samedi soir, tu es des nôtres ?",
    content: "Salut !\n\nOn organise un dîner samedi soir chez nous, tu es des nôtres ? Vers 20h.\n\nFais-moi savoir si tu peux venir !\n\nÀ bientôt,\nThomas",
    timestamp: new Date("2025-11-28T12:20:00"),
    isRead: false,
    isImportant: false,
    category: "personal"
  },
  {
    id: "6",
    sender: "Notification GitHub",
    senderEmail: "notifications@github.com",
    subject: "Nouvelle PR sur votre repository",
    preview: "Une nouvelle pull request a été soumise sur project-management...",
    content: "Une nouvelle pull request a été soumise sur votre repository project-management.\n\nVeuillez la réviser et approuver ou demander des modifications.",
    timestamp: new Date("2025-11-28T13:05:00"),
    isRead: true,
    isImportant: false,
    category: "notification"
  },
  {
    id: "7",
    sender: "Julie Lefebvre",
    senderEmail: "j.lefebvre@design.studio",
    subject: "Maquettes interface utilisateur",
    preview: "Voici les nouvelles maquettes pour l'interface. J'attends vos retours...",
    content: "Bonjour,\n\nVoici les nouvelles maquettes pour l'interface utilisateur du projet.\n\nJ'attends vos retours pour finaliser le design avant le début du développement.\n\nMerci,\nJulie",
    timestamp: new Date("2025-11-28T14:30:00"),
    isRead: false,
    isImportant: false,
    category: "work"
  },
  {
    id: "8",
    sender: "Service RH",
    senderEmail: "rh@entreprise.fr",
    subject: "Rappel : Entretien annuel",
    preview: "Votre entretien annuel est prévu pour le 5 décembre à 10h...",
    content: "Bonjour,\n\nVotre entretien annuel est prévu pour le 5 décembre à 10h avec votre manager.\n\nMerci de préparer votre auto-évaluation.\n\nService RH",
    timestamp: new Date("2025-11-28T15:00:00"),
    isRead: true,
    isImportant: false,
    category: "work"
  }
];

export const mockAISummary: AISummary = {
  totalEmails: 8,
  unreadCount: 5,
  importantCount: 3,
  summary: "Vous avez reçu 8 e-mails aujourd'hui, dont 5 non lus. La plupart concernent des sujets professionnels urgents nécessitant une attention rapide, notamment des validations de rapports et des questions budgétaires. Une réunion a été reportée et plusieurs demandes de retour sont en attente.",
  keyTopics: [
    "Validation rapport Q4",
    "Budget 2026",
    "Changement horaire réunion",
    "Maquettes UI"
  ],
  urgentItems: [
    "Rapport trimestriel à valider avant vendredi (Marie Dupont)",
    "Clarifications budget 2026 (Sophie Bernard)",
    "Confirmation présence réunion reportée (Pierre Martin)"
  ]
};
