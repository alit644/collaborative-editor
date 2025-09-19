import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Header = ({ children, className }: HeaderProps) => {
  return (
    <div
      className={cn(
        "flex items-center justify-center gap-2  p-2 mb-4 border-b border-input",
        className
      )}
    >
      <Link href={"/"} className="flex-1">
        <Image
          src="/layer.png"
          alt="Logo with name"
          width={44}
          height={32}
          className="hidden md:block"
        />
        <Image
          src="/layer.png"
          alt="Logo"
          width={32}
          height={32}
          className="mr-2 md:hidden"
        />
      </Link>
      {children}
    </div>
  );
};

export default Header;
