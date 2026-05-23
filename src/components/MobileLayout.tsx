import { ReactNode } from "react";
import BottomNav from "./BottomNav";
import scenery from "@/assets/scenery-seoul.png";

const MobileLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="mx-auto min-h-screen max-w-md bg-background relative overflow-hidden">
      {/* Soft Korean scenery background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[hsl(210_80%_96%)] via-background to-[hsl(212_70%_92%)]"
      />
      <img
        src={scenery}
        alt=""
        aria-hidden
        className="pointer-events-none absolute bottom-16 left-0 right-0 w-full opacity-20 select-none"
      />
      <main className="pb-20 relative">{children}</main>
      <BottomNav />
    </div>
  );
};

export default MobileLayout;
