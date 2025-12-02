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
    summary: DailyEmailSummary;
    emails: Email[];
}

export interface DailyEmailSummary {
    synthesis : string;
    totalEmails : number;
}

export interface SummaryResponse {
    synthesis : string;
    suggestedReply : string;
}

export interface SendEmailPayload {
    to: string;
    subject: string;
    html: string;
    text?: string;
    cc?: string;
    bcc?: string;
    replyToMessageId?: string;
}

export interface SendEmailAcknowledge {
    id: string;
    threadId: string;
    labelIds: string[];
}

export interface AISummary {
  totalEmails: number;
  unreadCount: number;
  importantCount: number;
  summary: string;
  keyTopics: string[];
  urgentItems: string[];
}
