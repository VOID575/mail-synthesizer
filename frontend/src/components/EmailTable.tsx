import { Email } from "../types/email";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Reply, Mail, MailOpen, Star } from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

interface EmailTableProps {
  emails: Email[];
  onReply: (email: Email) => void;
  onMarkAsRead: (emailId: string) => void;
  onEmailClick: (email: Email) => void;
}

export function EmailTable({ emails, onReply, onMarkAsRead, onEmailClick }: EmailTableProps) {
  const getCategoryBadge = (category: Email["category"]) => {
    const badges = {
      work: { label: "Travail", variant: "default" as const },
      personal: { label: "Personnel", variant: "secondary" as const },
      newsletter: { label: "Newsletter", variant: "outline" as const },
      notification: { label: "Notification", variant: "outline" as const },
    };
    return badges[category];
  };

  if (emails.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center text-gray-500">
          <Mail className="w-12 h-12 mx-auto mb-4 text-gray-300" />
          <p>Aucun e-mail ne correspond aux filtres sélectionnés</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="p-0">
        {/* Vue desktop */}
        <div className="hidden md:block overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12"></TableHead>
                <TableHead>Expéditeur</TableHead>
                <TableHead>Sujet</TableHead>
                <TableHead>Aperçu</TableHead>
                <TableHead>Catégorie</TableHead>
                <TableHead className="text-right">Heure</TableHead>
                <TableHead className="text-center">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {emails.map((email) => {
                const badge = getCategoryBadge(email.category);
                return (
                  <TableRow
                    key={email.id}
                    className={`cursor-pointer hover:bg-gray-100 transition-colors ${!email.isRead ? "bg-blue-50/30" : ""}`}
                    onClick={() => onEmailClick(email)}
                  >
                    <TableCell onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center gap-2">
                        {!email.isRead ? (
                          <Mail className="w-4 h-4 text-blue-600" />
                        ) : (
                          <MailOpen className="w-4 h-4 text-gray-400" />
                        )}
                        {email.isImportant && (
                          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className={!email.isRead ? "" : ""}>{email.sender}</div>
                        <div className="text-gray-500">{email.senderEmail}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className={!email.isRead ? "" : ""}>{email.subject}</div>
                    </TableCell>
                    <TableCell>
                      <div className="text-gray-600 max-w-xs truncate">
                        {email.preview}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={badge.variant}>{badge.label}</Badge>
                    </TableCell>
                    <TableCell className="text-right whitespace-nowrap">
                      {format(email.timestamp, "HH:mm", { locale: fr })}
                    </TableCell>
                    <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-2">
                        {!email.isRead && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              onMarkAsRead(email.id);
                            }}
                          >
                            Marquer lu
                          </Button>
                        )}
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            onReply(email);
                          }}
                        >
                          <Reply className="w-4 h-4 mr-2" />
                          Répondre
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>

        {/* Vue mobile */}
        <div className="md:hidden divide-y">
          {emails.map((email) => {
            const badge = getCategoryBadge(email.category);
            return (
              <div
                key={email.id}
                className={`p-4 cursor-pointer hover:bg-gray-100 transition-colors ${!email.isRead ? "bg-blue-50/30" : ""}`}
                onClick={() => onEmailClick(email)}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {!email.isRead ? (
                      <Mail className="w-4 h-4 text-blue-600" />
                    ) : (
                      <MailOpen className="w-4 h-4 text-gray-400" />
                    )}
                    {email.isImportant && (
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    )}
                  </div>
                  <div className="text-gray-500">
                    {format(email.timestamp, "HH:mm", { locale: fr })}
                  </div>
                </div>

                <div className={`mb-1 ${!email.isRead ? "" : ""}`}>
                  Expéditeur : {email.sender}
                </div>
                <div className="text-gray-500 mb-2">
                    Email : {email.senderEmail}
                </div>

                <div className={`mb-2 ${!email.isRead ? "" : ""}`}>
                  Objet : {email.subject}
                </div>
                <div className="text-gray-600 mb-3 line-clamp-2">
                  Aperçu : {email.preview}
                </div>

                <div className="flex items-center justify-between">
                  <Badge variant={badge.variant}>{badge.label}</Badge>
                  <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                    {!email.isRead && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          onMarkAsRead(email.id);
                        }}
                      >
                        Marquer lu
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        onReply(email);
                      }}
                    >
                      <Reply className="w-4 h-4 mr-2" />
                      Répondre
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
