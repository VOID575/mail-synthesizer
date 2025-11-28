import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Search, Filter } from "lucide-react";
import { Card, CardContent } from "./ui/card";

interface EmailFiltersProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  senderFilter: string;
  onSenderFilterChange: (value: string) => void;
  categoryFilter: string;
  onCategoryFilterChange: (value: string) => void;
  uniqueSenders: { email: string; name: string }[];
}

export function EmailFilters({
  searchQuery,
  onSearchChange,
  senderFilter,
  onSenderFilterChange,
  categoryFilter,
  onCategoryFilterChange,
  uniqueSenders,
}: EmailFiltersProps) {
  return (
    <Card className="mb-6">
      <CardContent className="pt-6">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="w-4 h-4 text-gray-600" />
          <div className="text-gray-700">Filtres et recherche</div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Recherche */}
          <div className="space-y-2">
            <Label htmlFor="search">Rechercher</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                id="search"
                placeholder="Sujet, expéditeur..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Filtre par expéditeur */}
          <div className="space-y-2">
            <Label htmlFor="sender">Expéditeur</Label>
            <Select value={senderFilter} onValueChange={onSenderFilterChange}>
              <SelectTrigger id="sender">
                <SelectValue placeholder="Tous les expéditeurs" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les expéditeurs</SelectItem>
                {uniqueSenders.map((sender) => (
                  <SelectItem key={sender.email} value={sender.email}>
                    {sender.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Filtre par catégorie */}
          <div className="space-y-2">
            <Label htmlFor="category">Catégorie</Label>
            <Select value={categoryFilter} onValueChange={onCategoryFilterChange}>
              <SelectTrigger id="category">
                <SelectValue placeholder="Toutes les catégories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les catégories</SelectItem>
                <SelectItem value="work">Travail</SelectItem>
                <SelectItem value="personal">Personnel</SelectItem>
                <SelectItem value="newsletter">Newsletter</SelectItem>
                <SelectItem value="notification">Notification</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
