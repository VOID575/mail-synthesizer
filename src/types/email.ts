export interface Email {
  id: string;
  sender: string;
  senderEmail: string;
  subject: string;
  preview: string;
  content: string;
  timestamp: Date;
  isRead: boolean;
  isImportant: boolean;
  category: 'work' | 'personal' | 'newsletter' | 'notification';
}

export interface AISummary {
  totalEmails: number;
  unreadCount: number;
  importantCount: number;
  summary: string;
  keyTopics: string[];
  urgentItems: string[];
}
