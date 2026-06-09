import Link from "next/link";
import React from "react";

export default function NotFoundPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold mb-6">404 - Page non trouvée</h1>
      <p className="text-gray-300 text-lg leading-relaxed mb-6">
        La page que vous cherchez n&apos;existe pas.
      </p>
      <Link href="/" className="text-red-400 hover:text-blue-300 text-sm">
        Retour à l&apos;accueil →
      </Link>
    </div>
  );
}
