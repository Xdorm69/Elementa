"use client";

import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div role="alert" className="p-12 text-center">
      <p className="mb-4">This page could not load.</p>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
