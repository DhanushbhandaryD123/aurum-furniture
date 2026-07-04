import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export default function NotFound() {
  useDocumentTitle("Page not found");
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 pb-24 pt-36 text-center md:pt-48">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 font-display text-5xl font-medium md:text-7xl">
        This room doesn't exist.
      </h1>
      <p className="mt-5 max-w-md text-sm leading-relaxed text-ink/60 dark:text-bone/60">
        The page may have moved, or the link was mis-typed. Everything we make is still exactly
        where it should be — in the catalogue.
      </p>
      <div className="mt-9 flex gap-4">
        <Link to="/">
          <Button variant="brass" size="lg">Back home</Button>
        </Link>
        <Link to="/shop">
          <Button variant="outline" size="lg">Browse the shop</Button>
        </Link>
      </div>
    </div>
  );
}
