import { useState } from "react";
import {Email, type SendEmailPayload} from "../types/email";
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
import {Sparkles, Send, Loader2, Reply} from "lucide-react";
import { Badge } from "./ui/badge";
import { useEmailSynthesis } from '../hooks/useSingleEmailSynthesis';
import { textToHtml } from "../utils/textToHtmlFormatter.ts";

interface ReplyDialogProps {
  email: Email;
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
  onSend: (emailToSend : SendEmailPayload) => void;
}

export function ReplyDialog({ email, isOpen, onClose, onSend }: ReplyDialogProps) {
  const [manualReply, setManualReply] = useState("");
  const [aiReply, setAiReply] = useState("");
  const [isReplyGeneratedAssigned, setIsReplyGeneratedAssigned] = useState(false);
  const { data, isLoading, error } = useEmailSynthesis(email);

  if(!isLoading && !aiReply) {
      setIsReplyGeneratedAssigned(true);
      setAiReply(data?.suggestedReply ?? "");
  }

  const handleSendReply = (reply: string, email : Email) => {
    const emailToSend: SendEmailPayload = {
          to: email.senderEmail,
          subject: email.subject,
          html: textToHtml(reply),
          replyToMessageId: email.id
    };
    console.log("Sending reply", emailToSend.html);
    onSend(emailToSend);
    setManualReply("");
    setAiReply("");
    onClose()
  };

  return (
      <Dialog open={isOpen} onOpenChange={onClose}>
          <DialogContent className="sm:max-w-5xl w-full max-h-[90vh] overflow-y-auto">

              <DialogHeader>
                  <DialogTitle>Répondre à {email.sender}</DialogTitle>
                  <DialogDescription>RE: {email.subject}</DialogDescription>
              </DialogHeader>

              {/* Onglets */}
              <Tabs defaultValue="manual" className="w-full min-w-0">
                  <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="manual">Réponse manuelle</TabsTrigger>
                      <TabsTrigger value="ai">
                          <Sparkles className="w-4 h-4 mr-2 shrink-0" />
                          Réponse IA
                      </TabsTrigger>
                  </TabsList>

                  {/* Contenu Onglet Manuel */}
                  <TabsContent value="manual" className="space-y-4 w-full min-w-0">
                      <div className="space-y-2">
                          <Label htmlFor="manual-reply">Votre réponse</Label>
                          <Textarea
                              id="manual-reply"
                              rows={15}
                              className="resize-none w-full"
                              onChange={event => setManualReply(event.target.value)}
                          />
                          <Button onClick={() => handleSendReply(manualReply,email)}>
                          <Reply className="w-4 h-4 mr-2 cursor-pointer" />
                              Envoyer
                          </Button>
                      </div>
                      {/* ... Footer ... */}
                  </TabsContent>

                  {/* Contenu Onglet IA */}
                  <TabsContent value="ai" className="space-y-4 w-full min-w-0">
                      {isLoading ? (
                          <Card className="border-purple-200 bg-purple-50/50 w-full">
                              <CardContent className="pt-4">
                                  <div className="flex items-center gap-2 mb-3 w-full">
                                      <Sparkles className="w-5 h-5 text-purple-600 shrink-0" />
                                      <div className="text-purple-900 font-medium">Réponse IA</div>
                                      <Badge variant="secondary" className="ml-auto shrink-0">
                                          Généré par n8n
                                      </Badge>
                                  </div>
                                  <div className="flex items-center gap-2 text-purple-700">
                                      <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                                      <span>Génération de la réponse en cours...</span>
                                  </div>
                              </CardContent>
                          </Card>
                      ) : error ? (
                          <div className="text-red-500">Erreur lors de la génération</div>
                      ) : (
                      <>
                          <Textarea
                              id="manual-reply"
                              rows={15}
                              className="resize-none w-full"
                              defaultValue={data?.suggestedReply}
                              onChange={event => setAiReply(event.target.value)}
                          />

                          <Button onClick={() => handleSendReply(aiReply,email)}>
                              <Reply className="w-4 h-4 mr-2 cursor-pointer" />
                              Envoyer
                          </Button>
                      </>
                      )}
                  </TabsContent>
              </Tabs>

              {/* E-mail original */}
              <Card className="bg-gray-50 w-full min-w-0">
                  <CardContent className="pt-4 overflow-hidden">
                      <div className="mb-2 text-gray-600">Message original :</div>
                      <div className="text-gray-700 whitespace-pre-wrap break-all">
                          {email.content}
                      </div>
                  </CardContent>
              </Card>

          </DialogContent>
      </Dialog>
  );
}
