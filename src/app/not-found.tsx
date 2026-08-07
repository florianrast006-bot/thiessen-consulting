import Link from "next/link";

export default function RootNotFound() {
  return (
    <html lang="de">
      <body>
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#FAF6EE] px-6 text-center font-sans text-[#211D18]">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#8A8478]">404</p>
          <h1 className="text-2xl font-medium">Seite nicht gefunden / Page not found</h1>
          <Link href="/de" className="mt-2 inline-flex items-center gap-2 border border-[#1F3D2E] px-6 py-3 text-sm text-[#1F3D2E]">
            Zur Startseite / Homepage
          </Link>
        </div>
      </body>
    </html>
  );
}
