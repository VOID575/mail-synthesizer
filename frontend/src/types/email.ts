export interface Email {
  id: string;
  sender: string;
  senderEmail: string;
  subject: string;
  preview: string;
  content: string;
  timestamp: string;
  isRead: boolean;
  isImportant: boolean;
}

export interface DashboardResponse {
    summary: JSON;
    emails: Email[];
}

export interface AISummary {
  totalEmails: number;
  unreadCount: number;
  importantCount: number;
  summary: string;
  keyTopics: string[];
  urgentItems: string[];
}
