import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { DailyEmailSummary} from "../types/email.ts";
import { Badge } from "./ui/badge";
import { Sparkles, Mail, AlertCircle, TrendingUp } from "lucide-react";
import ReactMarkdown from 'react-markdown';

interface AISummaryCardProps {
    emailSummary: DailyEmailSummary | null; // On utilise le bon nom 'summary' pour matcher le parent
    error?: string; // (Optionnel si vous voulez passer l'erreur aussi)
}

export function AISummaryCard({ emailSummary ,error }: AISummaryCardProps) {

    if (!emailSummary && !error) {

        return (
          <Card className="mb-6 h-64 flex items-center justify-center bg-blue-50/50 flex-row">
            <div className="animate-spin text-blue-600">⏳</div>
            <p>Analyse en cours...</p>
          </Card>
        );

    } else if (!emailSummary) {
        return (
            <Card className="mb-6 h-64 flex items-center justify-center bg-blue-50/50 flex-row">
                <p>{error}</p>
            </Card>
        );
    }

  return (
    <Card className="mb-6 border-blue-200 bg-blue-50/50">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-blue-600" />
          <CardTitle>Résumé IA de la journée</CardTitle>
          <Badge variant="secondary" className="ml-auto">
            Généré par n8n
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center gap-3 bg-white p-3 rounded-lg">
            <div className="bg-blue-100 p-2 rounded-lg">
              <Mail className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <div className="text-gray-600">Total</div>
              <div>{emailSummary.totalEmails} e-mails</div>
            </div>
          </div>
          
          <div className="flex items-center gap-3 bg-white p-3 rounded-lg">
            <div className="bg-orange-100 p-2 rounded-lg">
              <TrendingUp className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <div className="text-gray-600">Non lus</div>
              <div>0 messages</div>
            </div>
          </div>
          
          <div className="flex items-center gap-3 bg-white p-3 rounded-lg">
            <div className="bg-red-100 p-2 rounded-lg">
              <AlertCircle className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <div className="text-gray-600">Importants</div>
              <div>0 prioritaires</div>
            </div>
          </div>
        </div>

        {/* Résumé textuel */}
        <div className="bg-white p-4 rounded-lg">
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
            {emailSummary === null ? 'Traitement...' : emailSummary.synthesis}
            </ReactMarkdown>
        </div>
      </CardContent>
    </Card>
  );
}
