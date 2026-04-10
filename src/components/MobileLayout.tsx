import { ReactNode } from "react";
import BottomNav from "./BottomNav";

const MobileLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="mx-auto min-h-screen max-w-md bg-background">
      <main className="pb-20">{children}</main>
      <BottomNav />
    </div>
  );
};

export default MobileLayout;
