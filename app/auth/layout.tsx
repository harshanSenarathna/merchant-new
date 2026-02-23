"use client";

import { ReactNode } from "react";
import { usePathname } from "next/navigation";
import LeftPanel from "../../components/left-panel/LeftPanel";
import PinCode from "../../components/pin-code/PinCode";
import '../../app/globals.css';

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  const pathname = usePathname();

  const isPinCodePage = pathname.includes("/auth/forgot-password/pin-verification");

  return (
    <div className="flex min-h-screen w-full overflow-hidden">
      {isPinCodePage ? <PinCode /> : <LeftPanel />}

      <div className="flex flex-col w-full md:w-1/2 justify-center md:justify-start p-0">
        {children}
      </div>
    </div>
  );
}
