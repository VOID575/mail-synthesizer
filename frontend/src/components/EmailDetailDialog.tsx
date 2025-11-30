import { useState, useEffect } from "react";
import { Email } from "../types/email";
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

interface EmailDetailDialogProps {
  email: Email | null;
  isOpen: boolean;
  onClose: () => void;
  onReply: (email: Email) => void;
}

export function EmailDetailDialog({
  email,
  isOpen,
  onClose,
  onReply,
}: EmailDetailDialogProps) {
  const [synthesis, setSynthesis] = useState("");
  const [isGeneratingSynthesis, setIsGeneratingSynthesis] = useState(false);

  useEffect(() => {
    if (email && isOpen) {
      generateSynthesis(email);
    }
  }, [email, isOpen]);

  const generateSynthesis = async (email: Email) => {
    setIsGeneratingSynthesis(true);

    // Simulation d'un appel API n8n pour générer une synthèse
    setTimeout(() => {
      const syntheses = [
        {
          work: `Ce message concerne ${email.subject.toLowerCase()}. L'expéditeur demande une action de votre part avec un délai à respecter. Points clés : validation nécessaire, échéance importante, réponse attendue rapidement.`,
          personal: `Message personnel de ${email.sender.split(" ")[0]} concernant ${email.subject.toLowerCase()}. Invitation ou demande personnelle nécessitant une confirmation de votre part.`,
          newsletter: `Newsletter informative sur ${email.subject.toLowerCase()}. Contenu de lecture optionnelle sans action requise de votre part.`,
          notification: `Notification automatique concernant ${email.subject.toLowerCase()}. Information à prendre en compte pour votre suivi d'activité.`,
        },
      ];

      const categoryText = syntheses[0][email.category];
      setSynthesis(categoryText);
      setIsGeneratingSynthesis(false);
    }, 1200);
  };

  if (!email) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl break-words">{email.subject}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Informations de l'e-mail */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 p-2 rounded-lg">
                <User className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <div className="text-gray-600">Expéditeur</div>
                <div>{email.sender}</div>
                <div className="text-gray-500">{email.senderEmail}</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-green-100 p-2 rounded-lg">
                <Calendar className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <div className="text-gray-600">Date et heure</div>
                <div>
                  {format(email.timestamp, "EEEE d MMMM yyyy", { locale: fr })}
                </div>
                <div className="text-gray-500">
                  {format(email.timestamp, "HH:mm", { locale: fr })}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-purple-100 p-2 rounded-lg">
                <Tag className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <div className="text-gray-600">Catégorie</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-orange-100 p-2 rounded-lg">
                <Mail className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <div className="text-gray-600">Statut</div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Synthèse IA */}
          <Card className="border-purple-200 bg-purple-50/50">
            <CardContent className="pt-4">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-5 h-5 text-purple-600" />
                <div className="text-purple-900">Synthèse IA</div>
                <Badge variant="secondary" className="ml-auto">
                  Généré par n8n
                </Badge>
              </div>
              {isGeneratingSynthesis ? (
                <div className="flex items-center gap-2 text-purple-700">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Génération de la synthèse en cours...</span>
                </div>
              ) : (
                <p className="text-purple-800 break-words">{synthesis ? synthesis.synthesis : error}</p>
              )}
            </CardContent>
          </Card>

          {/* Contenu complet de l'e-mail */}
          <Card>
            <CardContent className="pt-4">
              <div className="mb-3 text-gray-700">Contenu du message :</div>
              <div className="text-gray-900 whitespace-pre-wrap leading-relaxed break-words">
                  <ReactMarkdown
                      components={{
                          h1: ({node, ...props}) => <h1 className="text-2xl font-bold text-blue-800 mb-4 mt-6" {...props} />,
                          h2: ({node, ...props}) => <h2 className="text-xl font-semibold text-gray-800 mb-3 mt-5" {...props} />,
                          h3: ({node, ...props}) => <h3 className="text-lg font-medium text-gray-800 mb-2 mt-4" {...props} />,
                          p: ({node, ...props}) => <p className="mb-3 leading-relaxed text-gray-600" {...props} />,
                          ul: ({node, ...props}) => <ul className="list-disc pl-5 space-y-1 mb-4" {...props} />,
                          li: ({node, ...props}) => <li className="text-gray-600" {...props} />,
                          strong: ({node, ...props}) => <span className="font-bold text-gray-900" {...props} />,
                      }}
                  >
                {email.content}
                  </ReactMarkdown>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-4">
            <Button variant="outline" onClick={onClose}>
              Fermer
            </Button>
            <Button
              onClick={() => {
                onReply(email);
                onClose();
              }}
            >
              <Reply className="w-4 h-4 mr-2" />
              Répondre
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
