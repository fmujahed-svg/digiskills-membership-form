import { Button } from "@/components/ui/button";
import { Globe } from "lucide-react";

interface LanguageToggleProps {
  language: 'ar' | 'en';
  onToggle: () => void;
}

export default function LanguageToggle({ language, onToggle }: LanguageToggleProps) {
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={onToggle}
      data-testid="button-language-toggle"
      className="gap-2"
    >
      <Globe className="w-4 h-4" />
      <span>{language === 'ar' ? 'EN' : 'العربية'}</span>
    </Button>
  );
}
