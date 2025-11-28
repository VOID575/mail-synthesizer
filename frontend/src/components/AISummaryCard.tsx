import { AISummary } from "../types/email";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Sparkles, Mail, AlertCircle, TrendingUp } from "lucide-react";

interface AISummaryCardProps {
  summary: AISummary;
}

export function AISummaryCard({ summary }: AISummaryCardProps) {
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
              <div>{summary.totalEmails} e-mails</div>
            </div>
          </div>
          
          <div className="flex items-center gap-3 bg-white p-3 rounded-lg">
            <div className="bg-orange-100 p-2 rounded-lg">
              <TrendingUp className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <div className="text-gray-600">Non lus</div>
              <div>{summary.unreadCount} messages</div>
            </div>
          </div>
          
          <div className="flex items-center gap-3 bg-white p-3 rounded-lg">
            <div className="bg-red-100 p-2 rounded-lg">
              <AlertCircle className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <div className="text-gray-600">Importants</div>
              <div>{summary.importantCount} prioritaires</div>
            </div>
          </div>
        </div>

        {/* Résumé textuel */}
        <div className="bg-white p-4 rounded-lg">
          <p className="text-gray-700">{summary.summary}</p>
        </div>

        {/* Sujets clés */}
        <div>
          <div className="mb-2 text-gray-700">Sujets clés :</div>
          <div className="flex flex-wrap gap-2">
            {summary.keyTopics.map((topic, index) => (
              <Badge key={index} variant="outline">
                {topic}
              </Badge>
            ))}
          </div>
        </div>

        {/* Actions urgentes */}
        {summary.urgentItems.length > 0 && (
          <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="w-4 h-4 text-red-600" />
              <div className="text-red-900">Actions urgentes :</div>
            </div>
            <ul className="space-y-1 text-red-800">
              {summary.urgentItems.map((item, index) => (
                <li key={index}>• {item}</li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
