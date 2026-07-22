import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { t } from "@/lib/strings";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="relative">
      <Search className="pointer-events-none absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={t.tools.searchPlaceholder}
        className="pe-10 ps-9"
        aria-label={t.tools.searchPlaceholder}
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          className="absolute start-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
          aria-label="مسح البحث"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
