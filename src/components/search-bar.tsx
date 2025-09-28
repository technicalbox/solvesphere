
"use client";

import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useEffect, useState } from "react";

const placeholders = [
    "Search for problems...",
    "Find solutions...",
    "Discover communities...",
    "e.g., 'urban heat'",
];

export function SearchBar() {
  const [placeholder, setPlaceholder] = useState(placeholders[0]);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      index = (index + 1) % placeholders.length;
      setPlaceholder(placeholders[index]);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative">
      <div className={`absolute -inset-2 bg-gradient-to-r from-primary to-accent rounded-full blur-xl transition-opacity duration-500 ${isFocused ? 'opacity-30' : 'opacity-0'}`} />
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder={placeholder}
            className="w-full pl-12 h-12 rounded-full glass-card text-base focus-visible:ring-accent"
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />
        </div>
    </div>
  );
}
