import { ViewTransition, type ReactNode } from "react";

export function PieceImageTransition({ slug, children }: { slug?: string; children: ReactNode }) {
  return (
    <ViewTransition name={slug ? "piece-" + slug : undefined} share={slug ? "piece-morph" : "none"} default="none">
      {children}
    </ViewTransition>
  );
}
