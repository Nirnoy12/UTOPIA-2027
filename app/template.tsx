import type { ReactNode } from "react";
import { PageCurtain } from "@/components/site/PageCurtain";

export default function Template({ children }: { children: ReactNode }) {
  return (
    <>
      <PageCurtain />
      {children}
    </>
  );
}
