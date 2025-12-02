import { useState, useEffect } from "react";
import { Email, SummaryResponse } from "../types/email";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";
import { Separator } from "./ui/separator";
import {
  Mail,
  Calendar,
  User,
  Tag,
  Reply,
  Sparkles,
  Loader2,
} from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { useEmailSynthesis } from '../hooks/useSingleEmailSynthesis';
import DOMPurify from 'dompurify';

interface EmailDetailDialogProps {
  email: Email | null;
  isOpen: boolean;
  onClose: () => void;
  onReply: (email: Email) => void;
}

export function EmailDetailDialog({
  email,
  isOpen,
  onReply,
  onClose,
}: EmailDetailDialogProps) {

  const { data, isLoading, error } = useEmailSynthesis(email);

    const cleanHtml = DOMPurify.sanitize(email?.content ?? "", {
        USE_PROFILES: { html: true }, // Garde seulement le HTML sûr
        ADD_ATTR: ['target'], // Autorise l'attribut target="_blank"
    });

  if (!email) return null;

  return (
      <Dialog open={isOpen} onOpenChange={onClose}>
          {/* AJOUT: w-full et max-w-full */}
          <DialogContent className="sm:max-w-5xl max-h-[90vh] overflow-y-auto">

              <DialogHeader className="w-full">
                  {/* AJOUT: break-words pour le titre */}
                  <DialogTitle className="text-2xl break-words pr-4">{email.subject}</DialogTitle>
              </DialogHeader>

              <div className="space-y-6 w-full">
                  {/* Informations de l'e-mail */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">

                      {/* BLOC EXPÉDITEUR */}
                      {/* AJOUT: min-w-0 sur le flex parent */}
                      <div className="flex items-center gap-3 min-w-0">
                          {/* AJOUT: shrink-0 sur l'icone */}
                          <div className="bg-blue-100 p-2 rounded-lg shrink-0">
                              <User className="w-5 h-5 text-blue-600" />
                          </div>
                          {/* AJOUT: min-w-0 sur le conteneur texte */}
                          <div className="min-w-0">
                              <div className="text-gray-600">Expéditeur</div>
                              <div className="truncate font-medium">{email.sender}</div> {/* truncate est joli pour le nom */}
                              {/* AJOUT: break-all indispensable pour les emails longs */}
                              <div className="text-gray-500 break-all">{email.senderEmail}</div>
                          </div>
                      </div>

                      {/* BLOC DATE */}
                      <div className="flex items-center gap-3 min-w-0">
                          <div className="bg-green-100 p-2 rounded-lg shrink-0">
                              <Calendar className="w-5 h-5 text-green-600" />
                          </div>
                          <div className="min-w-0">
                              <div className="text-gray-600">Date et heure</div>
                              <div className="truncate">
                                  {format(email.timestamp, "EEEE d MMMM yyyy", { locale: fr })}
                              </div>
                              <div className="text-gray-500">
                                  {format(email.timestamp, "HH:mm", { locale: fr })}
                              </div>
                          </div>
                      </div>

                      {/* BLOC CATÉGORIE */}
                      <div className="flex items-center gap-3 min-w-0">
                          <div className="bg-purple-100 p-2 rounded-lg shrink-0">
                              <Tag className="w-5 h-5 text-purple-600" />
                          </div>
                          <div className="min-w-0">
                              <div className="text-gray-600">Catégorie</div>
                              {/* Ajoutez ici la variable catégorie si vous l'avez */}
                          </div>
                      </div>

                      {/* BLOC STATUT */}
                      <div className="flex items-center gap-3 min-w-0">
                          <div className="bg-orange-100 p-2 rounded-lg shrink-0">
                              <Mail className="w-5 h-5 text-orange-600" />
                          </div>
                          <div className="min-w-0">
                              <div className="text-gray-600">Statut</div>
                              {/* Ajoutez ici la variable statut */}
                          </div>
                      </div>
                  </div>

                  <Separator />

                  {/* Synthèse IA */}
                  <Card className="border-purple-200 bg-purple-50/50 w-full">
                      <CardContent className="pt-4">
                          <div className="flex items-center gap-2 mb-3 w-full">
                              <Sparkles className="w-5 h-5 text-purple-600 shrink-0" />
                              <div className="text-purple-900 font-medium">Synthèse IA</div>
                              <Badge variant="secondary" className="ml-auto shrink-0">
                                  Généré par n8n
                              </Badge>
                          </div>
                          {isLoading ? (
                              <div className="flex items-center gap-2 text-purple-700">
                                  <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                                  <span>Génération de la synthèse en cours...</span>
                              </div>
                          ) : error? (
                              // AJOUT: break-words
                              <p className="text-purple-800 break-words whitespace-pre-line">
                                  {error}
                              </p>
                          ) : (
                              // AJOUT: break-words
                              <p className="text-purple-800 break-words whitespace-pre-line">
                                  {data?.synthesis}
                              </p>
                          )}
                      </CardContent>
                  </Card>

                  {/* Actions */}
                  <div className="flex items-center justify-start gap-3 pt-4 w-full">
                      <Button variant="outline" onClick={onClose}>
                          Fermer
                      </Button>
                      <Button
                          onClick={() => {
                              onReply(email);
                              onClose();
                          }}
                      >
                          <Reply className="w-4 h-4 mr-2 cursor-pointer" />
                          Répondre
                      </Button>
                  </div>

                  {/* Contenu complet de l'e-mail */}
                  <Card className="w-full">
                      <CardContent className="pt-4">
                          <div className="mb-3 text-gray-700 font-medium">Contenu du message :</div>
                          {/* AJOUT: break-words sur le conteneur du Markdown */}
                          {/* Note: Si vous avez des URLs très longues dans le markdown, préférez break-all */}
                          <div className="text-gray-900 whitespace-pre-wrap leading-relaxed break-words">
                              <div
                                  className="
                                    prose
                                    prose-sm
                                    max-w-none
                                    prose-headings:text-gray-800
                                    prose-a:text-blue-600
                                    prose-img:rounded-md
                                    dark:prose-invert
                                  "
                                  // C'est la commande React pour injecter du HTML
                                  dangerouslySetInnerHTML={{ __html: cleanHtml }}
                              />
                          </div>
                      </CardContent>
                  </Card>
              </div>
          </DialogContent>
      </Dialog>
  );
}
