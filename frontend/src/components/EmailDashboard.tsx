import { useEffect, useState, useMemo } from "react";
import { mockEmails, mockAISummary } from "../utils/mockData";
import {
    type DailyEmailSummary,
    type DashboardResponse,
    Email,
    type SendEmailAcknowledge,
    type SendEmailPayload
} from "../types/email";
import { AISummaryCard } from "./AISummaryCard";
import { EmailTable } from "./EmailTable";
import { EmailFilters } from "./EmailFilters";
import { ReplyDialog } from "./ReplyDialog";
import { EmailDetailDialog } from "./EmailDetailDialog";
import { Mail } from "lucide-react";
import { n8nService }  from "../api/n8nService.ts"
import { Toaster, toast } from 'sonner';

export function EmailDashboard() {
  const [emails, setEmails] = useState<Email[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [senderFilter, setSenderFilter] = useState("all");
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null);
  const [suggestedReply, setSuggestedReply] = useState("");
  const [isReplyDialogOpen, setIsReplyDialogOpen] = useState(false);
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);
  const [emailSummary, setEmailSummary] = useState<DailyEmailSummary | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
      const fetchSummary = async () => {
          try {
              const result : DashboardResponse = await n8nService.triggerDailySummary();
              setEmailSummary(result.summary);
              setEmails(result.emails);
              console.log(result);
          } catch (err) {
              if (err.message === "JSON.parse: unexpected end of data at line 1 column 1 of the JSON data") {
                  setError("Vous n'avez pas encore reçu de mail aujourd'hui.");
              } else {
                  setError(`Impossible de charger le résumé. (${err.message})`);
              }
          }
      };
      fetchSummary();
  }, []);

  // Filtrage des e-mails
  const filteredEmails = useMemo(() => {
    return emails.filter((email) => {
      const matchesSearch =
        searchQuery === "" ||
        email.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        email.sender.toLowerCase().includes(searchQuery.toLowerCase()) ||
        email.preview.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesSender =
        senderFilter === "all" || email.senderEmail === senderFilter;

      return matchesSearch && matchesSender;
    });
  }, [emails, searchQuery, senderFilter]);

  // Liste unique des expéditeurs
  const uniqueSenders = useMemo(() => {
    const senders = emails.map((e) => ({
      email: e.senderEmail,
      name: e.sender,
    }));
    return Array.from(
      new Map(senders.map((s) => [s.email, s])).values()
    );
  }, [emails]);

  const handleEmailClick = (email: Email) => {
    setSelectedEmail(email);
    setIsDetailDialogOpen(true);
    handleMarkAsRead(email.id);
  };

  const handleReply = (email: Email) => {
    setSelectedEmail(email);
    setIsReplyDialogOpen(true);
  };

  const handleMarkAsRead = (emailId?: string) => {
    setEmails((prev) =>
      prev.map((email) =>
        email.id === emailId ? { ...email, isRead: true } : email
      )
    );
  };

  const handleSendReply = async (emailToSend : SendEmailPayload ) => {

    const acknowledge: SendEmailAcknowledge =  await n8nService.triggerSendEmail(emailToSend);
    handleMarkAsRead(emailToSend.replyToMessageId);
    setIsReplyDialogOpen(false);

      console.log(`Réponse envoyée pour l'e-mail ${emailToSend.replyToMessageId}:`, emailToSend.html);
      if (acknowledge.labelIds.includes("SENT")) {
          toast.success('Email envoyé avec succès !');
      } else {
          toast.error('Erreur lors de l\'envoi.');
      }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* En-tête */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Mail className="w-8 h-8 text-blue-600" />
          <h1>Tableau de bord E-mails</h1>
        </div>
        <p className="text-gray-600">
          Vendredi 28 novembre 2025 - Gestion de vos e-mails de la journée
        </p>
      </div>

      <Toaster
          duration={5000}

          toastOptions={{
              classNames: {
                  toast: 'bg-white p-6 gap-4 border-2',
                  title: 'text-lg font-bold',
                  description: 'text-base text-gray-500',
                  actionButton: 'py-2 px-4',
              },
          }}
          position="top-right"
          richColors
      />

      {/* Résumé IA */}
      <AISummaryCard emailSummary={emailSummary} error={error}/>

      {/* Filtres */}
      <EmailFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        senderFilter={senderFilter}
        onSenderFilterChange={setSenderFilter}
        uniqueSenders={uniqueSenders}
      />

      {/* Tableau des e-mails */}
      <EmailTable
        emails={filteredEmails}
        onReply={handleReply}
        onMarkAsRead={handleMarkAsRead}
        onEmailClick={handleEmailClick}
      />

      {/* Dialog de détail d'e-mail */}
      <EmailDetailDialog
        email={selectedEmail}
        isOpen={isDetailDialogOpen}
        onClose={() => setIsDetailDialogOpen(false)}
        onReply={handleReply}
      />

      {/* Dialog de réponse */}
      {selectedEmail && (
        <ReplyDialog
          email={selectedEmail}
          isOpen={isReplyDialogOpen}
          onClose={() => setIsReplyDialogOpen(false)}
          onSend={handleSendReply}
        />
      )}
    </div>
  );
}
