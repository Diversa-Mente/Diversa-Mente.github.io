"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function MenuNavegacion() {
  const pathname = usePathname();

  if (pathname === "/") {
    return (
      <Link
        href="/autismo"
        className="bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-1.5 rounded-lg transition-colors"
      >
        Explorar Recursos
      </Link>
    );
  }

  return (
    <Link
      href="/"
      className="bg-sky-500 hover:bg-sky-600 text-white px-3 py-1.5 rounded-lg transition-colors"
    >
      Inicio
    </Link>
  );
}
