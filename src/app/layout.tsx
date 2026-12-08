import type { Metadata } from 'next';
import '@fontsource/cormorant-garamond/300.css';
import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/400-italic.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/500-italic.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/manrope/300.css';
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/500.css';
import '@fontsource/manrope/600.css';
import '@/styles/globals.css';
import { SITE_CONTENT } from '@/data/siteContent';
import { SmoothScrollProvider } from '@/components/motion/SmoothScrollProvider';

export const metadata: Metadata = {
  title: `${SITE_CONTENT.doctor.name} — ${SITE_CONTENT.doctor.role} (${SITE_CONTENT.doctor.crm})`,
  description: `${SITE_CONTENT.doctor.name} (${SITE_CONTENT.doctor.crm}) — ${SITE_CONTENT.doctor.signature} Atendimento médico em Aracaju, Itabaiana e São Paulo. Membro da Sociedade de Cirurgia Capilar (@sbrccoficial).`,
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    title: `${SITE_CONTENT.doctor.name} • ${SITE_CONTENT.doctor.crm}`,
    description: `${SITE_CONTENT.doctor.signature} Atendimento em Aracaju, Itabaiana e São Paulo.`,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_CONTENT.doctor.name} — ${SITE_CONTENT.doctor.crm}`,
    description: SITE_CONTENT.doctor.signature,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const physicianJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    name: SITE_CONTENT.doctor.name,
    description: `${SITE_CONTENT.doctor.role} (${SITE_CONTENT.doctor.crm}). ${SITE_CONTENT.doctor.signature}`,
    identifier: SITE_CONTENT.doctor.crm,
    memberOf: {
      '@type': 'Organization',
      name: 'Sociedade de Cirurgia Capilar',
      sameAs: SITE_CONTENT.doctor.societyMembership.url,
    },
    areaServed: [
      { '@type': 'City', name: 'Aracaju', addressRegion: 'SE', addressCountry: 'BR' },
      { '@type': 'City', name: 'Itabaiana', addressRegion: 'SE', addressCountry: 'BR' },
      { '@type': 'City', name: 'São Paulo', addressRegion: 'SP', addressCountry: 'BR' },
    ],
    sameAs: [SITE_CONTENT.social.instagramUrl],
  };

  return (
    <html lang="pt-BR">
      <body className="bg-obsidian text-ivory font-sans antialiased">
        {/* Granulação cinematográfica SVG (opacity 0.025) */}
        <div className="film-grain" aria-hidden="true" />

        {/* Dados Estruturados Schema.org / Physician */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(physicianJsonLd) }}
        />

        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
