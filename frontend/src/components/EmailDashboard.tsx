import { useState, useMemo } from "react";
import { mockEmails, mockAISummary } from "../utils/mockData";
import { Email } from "../types/email";
import { AISummaryCard } from "./AISummaryCard";
import { EmailTable } from "./EmailTable";
import { EmailFilters } from "./EmailFilters";
import { ReplyDialog } from "./ReplyDialog";
import { EmailDetailDialog } from "./EmailDetailDialog";
import { Mail } from "lucide-react";

export function EmailDashboard() {
  const [emails, setEmails] = useState<Email[]>(mockEmails);
  const [searchQuery, setSearchQuery] = useState("");
  const [senderFilter, setSenderFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null);
  const [isReplyDialogOpen, setIsReplyDialogOpen] = useState(false);
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);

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

      const matchesCategory =
        categoryFilter === "all" || email.category === categoryFilter;

      return matchesSearch && matchesSender && matchesCategory;
    });
  }, [emails, searchQuery, senderFilter, categoryFilter]);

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

  const handleMarkAsRead = (emailId: string) => {
    setEmails((prev) =>
      prev.map((email) =>
        email.id === emailId ? { ...email, isRead: true } : email
      )
    );
  };

  const handleSendReply = (emailId: string, reply: string) => {
    console.log(`Réponse envoyée pour l'e-mail ${emailId}:`, reply);
    // Ici, on pourrait envoyer la réponse via une API
    handleMarkAsRead(emailId);
    setIsReplyDialogOpen(false);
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

      {/* Résumé IA */}
      <AISummaryCard summary={mockAISummary} />

      {/* Filtres */}
      <EmailFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        senderFilter={senderFilter}
        onSenderFilterChange={setSenderFilter}
        categoryFilter={categoryFilter}
        onCategoryFilterChange={setCategoryFilter}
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
