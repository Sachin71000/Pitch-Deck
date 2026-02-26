import { Mic, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface RecordingButtonProps {
  isRecording: boolean;
  onToggle: () => void;
}

export const RecordingButton = ({ isRecording, onToggle }: RecordingButtonProps) => {
  return (
    <Button
      onClick={onToggle}
      size="lg"
      className={cn(
        "h-32 w-32 rounded-full transition-all duration-300",
        isRecording
          ? "bg-red-800 hover:bg-red-700 animate-pulse shadow-[0_0_40px_hsl(var(--destructive)/0.5)]"
          : "bg-gradient-to-br from-green-600 to-blue-600 hover:from-green-500 hover:to-blue-500 hover:shadow-[0_0_40px_hsl(var(--primary)/0.5)]"
      )}
    >
      {isRecording ? (
        <Square className="h-12 w-12 text-white" />
      ) : (
        <Mic className="h-12 w-12 text-white" />
      )}
    </Button>
  );
};