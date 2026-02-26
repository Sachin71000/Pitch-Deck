import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Edit2, Trash2, Calendar } from "lucide-react";
import { format } from "date-fns";

interface PitchCardProps {
  id: string;
  oneLiner: string;
  createdAt: string;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
}

export const PitchCard = ({ 
  id, 
  oneLiner, 
  createdAt, 
  onEdit, 
  onDelete,
  onView 
}: PitchCardProps) => {
  return (
    <Card 
      className="cursor-pointer hover:shadow-[var(--shadow-card)] transition-all duration-300 hover:border-primary/50 bg-gradient-to-br from-card to-secondary border border-primary/20"
      onClick={() => onView(id)}
    >
      <CardHeader>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          {format(new Date(createdAt), 'MMM d, yyyy')}
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-lg font-medium line-clamp-3">{oneLiner}</p>
      </CardContent>
      <CardFooter className="flex gap-2">
        <Button
          variant="secondary"
          size="sm"
          className="bg-secondary/80 hover:bg-secondary border border-primary/20"
          onClick={(e) => {
            e.stopPropagation();
            onEdit(id);
          }}
        >
          <Edit2 className="h-4 w-4 mr-2" />
          Edit
        </Button>
        <Button
          variant="destructive"
          size="sm"
          className="bg-red-900/50 hover:bg-red-800/80"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(id);
          }}
        >
          <Trash2 className="h-4 w-4 mr-2" />
          Delete
        </Button>
      </CardFooter>
    </Card>
  );
};