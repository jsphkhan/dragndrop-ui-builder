"use client";

import dynamic from "next/dynamic";

const PreviewClient = dynamic(
  () => import("@/components/preview/preview-client"),
  { ssr: false },
);

export default function PreviewGate() {
  return <PreviewClient />;
}
