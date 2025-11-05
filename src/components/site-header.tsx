"use client";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo.svg" alt="MAXTECH" width={28} height={28} />
          <span className="text-lg font-semibold">MAXTECH</span>
        </Link>

        <nav className="flex items-center gap-6 text-sm">
          <Link href="/modelos" className="text-muted-foreground hover:text-foreground">
            Modelos
          </Link>
          <Button asChild>
            <Link href="/personalizar">Personalizar agora</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}

