import { useEffect } from "react";

export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title
      ? `${title} — Aurum & Ash`
      : "Aurum & Ash — Heirlooms, not furniture";
  }, [title]);
}
