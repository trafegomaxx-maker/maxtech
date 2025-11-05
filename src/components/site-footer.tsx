import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="w-full border-t mt-12">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">© MAX TECH - Todos os direitos reservados</p>
        <div className="flex items-center gap-4 text-sm">
          <Link
            href="https://wa.me/5562993590503"
            className="text-muted-foreground hover:text-foreground"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </Link>
          <Link
            href="#instagram"
            className="text-muted-foreground hover:text-foreground"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </Link>
        </div>
      </div>
    </footer>
  );
}
