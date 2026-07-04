import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";

const Home = lazy(() => import("@/pages/Home"));
const Shop = lazy(() => import("@/pages/Shop"));
const ProductDetail = lazy(() => import("@/pages/ProductDetail"));
const Collections = lazy(() => import("@/pages/Collections"));
const About = lazy(() => import("@/pages/About"));
const Journal = lazy(() => import("@/pages/Journal"));
const JournalPost = lazy(() => import("@/pages/JournalPost"));
const FAQ = lazy(() => import("@/pages/FAQ"));
const Contact = lazy(() => import("@/pages/Contact"));
const Cart = lazy(() => import("@/pages/Cart"));
const Wishlist = lazy(() => import("@/pages/Wishlist"));
const Checkout = lazy(() => import("@/pages/Checkout"));
const NotFound = lazy(() => import("@/pages/NotFound"));

function PageSkeleton() {
  return (
    <div className="mx-auto max-w-7xl animate-pulse px-4 pt-32 md:px-8 md:pt-40" aria-hidden="true">
      <div className="h-4 w-32 rounded-full bg-ink/10 dark:bg-bone/10" />
      <div className="mt-6 h-12 w-2/3 rounded-2xl bg-ink/10 dark:bg-bone/10" />
      <div className="mt-4 h-4 w-1/2 rounded-full bg-ink/10 dark:bg-bone/10" />
      <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="aspect-[4/5] rounded-2xl bg-ink/10 dark:bg-bone/10" />
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route
            index
            element={
              <Suspense fallback={<PageSkeleton />}>
                <Home />
              </Suspense>
            }
          />
          {[
            ["shop", Shop],
            ["product/:slug", ProductDetail],
            ["collections", Collections],
            ["about", About],
            ["journal", Journal],
            ["journal/:slug", JournalPost],
            ["faq", FAQ],
            ["contact", Contact],
            ["cart", Cart],
            ["wishlist", Wishlist],
            ["checkout", Checkout],
            ["*", NotFound],
          ].map(([path, Page]) => {
            const Component = Page as React.LazyExoticComponent<() => JSX.Element>;
            return (
              <Route
                key={path as string}
                path={path as string}
                element={
                  <Suspense fallback={<PageSkeleton />}>
                    <Component />
                  </Suspense>
                }
              />
            );
          })}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
