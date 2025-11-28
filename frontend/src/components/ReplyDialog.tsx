import { useState } from "react";
import { Email } from "../types/email";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Card, CardContent } from "./ui/card";
import { Sparkles, Send, Loader2 } from "lucide-react";
import { Badge } from "./ui/badge";

interface ReplyDialogProps {
  email: Email;
  isOpen: boolean;
  onClose: () => void;
  onSend: (emailId: string, reply: string) => void;
}

export function ReplyDialog({ email, isOpen, onClose, onSend }: ReplyDialogProps) {
  const [manualReply, setManualReply] = useState("");
  const [aiReply, setAiReply] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiGenerated, setAiGenerated] = useState(false);

  const handleGenerateAI = async () => {
    setIsGenerating(true);
    
    // Simulation d'un appel API à n8n pour générer une réponse IA
    setTimeout(() => {
      const responses = [
        `Bonjour ${email.sender.split(" ")[0]},\n\nMerci pour votre message concernant "${email.subject}".\n\nJ'ai bien pris note de votre demande et je reviendrai vers vous très prochainement avec les informations nécessaires.\n\nCordialement`,
        `Bonjour,\n\nMerci de m'avoir contacté. Je vais examiner votre demande et vous donnerai un retour d'ici la fin de la journée.\n\nBien cordialement`,
        `Bonjour ${email.sender.split(" ")[0]},\n\nVotre message a bien été reçu. Je prends en compte votre demande et je vous recontacterai dans les plus brefs délais.\n\nMerci de votre patience.\n\nCordialement`,
      ];
      
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      setAiReply(randomResponse);
      setAiGenerated(true);
      setIsGenerating(false);
    }, 1500);
  };

  const handleSendReply = (reply: string) => {
    onSend(email.id, reply);
    setManualReply("");
    setAiReply("");
    setAiGenerated(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Répondre à {email.sender}</DialogTitle>
          <DialogDescription>
            RE: {email.subject}
          </DialogDescription>
        </DialogHeader>

        {/* E-mail original */}
        <Card className="bg-gray-50">
          <CardContent className="pt-4">
            <div className="mb-2 text-gray-600">Message original :</div>
            <div className="text-gray-700 whitespace-pre-wrap">{email.content}</div>
          </CardContent>
        </Card>

        {/* Onglets pour réponse manuelle ou IA */}
        <Tabs defaultValue="manual" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="manual">Réponse manuelle</TabsTrigger>
            <TabsTrigger value="ai">
              <Sparkles className="w-4 h-4 mr-2" />
              Réponse IA
            </TabsTrigger>
          </TabsList>

          <TabsContent value="manual" className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="manual-reply">Votre réponse</Label>
              <Textarea
                id="manual-reply"
                placeholder="Rédigez votre réponse..."
                value={manualReply}
                onChange={(e) => setManualReply(e.target.value)}
                rows={8}
                className="resize-none"
              />
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={onClose}>
                Annuler
              </Button>
              <Button
                onClick={() => handleSendReply(manualReply)}
                disabled={!manualReply.trim()}
              >
                <Send className="w-4 h-4 mr-2" />
                Envoyer
              </Button>
            </DialogFooter>
          </TabsContent>

          <TabsContent value="ai" className="space-y-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="mb-1">Génération automatique</div>
                  <div className="text-gray-600">
                    L'IA génère une réponse contextuelle basée sur le contenu de l'e-mail
                  </div>
                </div>
                <Badge variant="secondary">Powered by n8n</Badge>
              </div>

              <Button
                onClick={handleGenerateAI}
                disabled={isGenerating}
                variant="outline"
                className="w-full"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Génération en cours...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Générer une réponse IA
                  </>
                )}
              </Button>

              {aiGenerated && (
                <div className="space-y-2">
                  <Label htmlFor="ai-reply">Réponse générée (modifiable)</Label>
                  <Textarea
                    id="ai-reply"
                    value={aiReply}
                    onChange={(e) => setAiReply(e.target.value)}
                    rows={8}
                    className="resize-none"
                  />
                </div>
              )}
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={onClose}>
                Annuler
              </Button>
              <Button
                onClick={() => handleSendReply(aiReply)}
                disabled={!aiGenerated || !aiReply.trim()}
              >
                <Send className="w-4 h-4 mr-2" />
                Envoyer
              </Button>
            </DialogFooter>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
