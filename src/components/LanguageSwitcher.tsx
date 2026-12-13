import { useNavigate } from "react-router-dom";
import { Globe, Check } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SUPPORTED_LANGUAGES, type LangCode } from "@/i18n/config";
import { useLocale } from "@/hooks/useLocale";

export const LanguageSwitcher = ({ compact = false }: { compact?: boolean }) => {
  const { current, stripped, localePath } = useLocale();
  const navigate = useNavigate();

  const change = (code: LangCode) => {
    navigate(localePath(stripped, code));
  };

  const active = SUPPORTED_LANGUAGES.find((l) => l.code === current);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Change language"
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-sm text-muted-foreground hover:text-foreground hover:bg-card transition-colors"
      >
        <Globe className="w-3.5 h-3.5" />
        <span className="font-medium">{active?.flag}</span>
        {!compact && <span className="hidden sm:inline">{active?.name}</span>}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48 max-h-80 overflow-y-auto bg-card border-border">
        {SUPPORTED_LANGUAGES.map((l) => (
          <DropdownMenuItem
            key={l.code}
            onClick={() => change(l.code)}
            className="cursor-pointer flex items-center justify-between"
          >
            <span className="flex items-center gap-2">
              <span>{l.flag}</span>
              <span>{l.name}</span>
            </span>
            {l.code === current && <Check className="w-3.5 h-3.5 text-primary" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
