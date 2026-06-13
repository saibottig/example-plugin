import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Inter } from 'next/font/google';
import { routing } from '@/i18n/routing';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const isDE = locale === 'de';
  return {
    title: 'Tobias Woelk — Senior Software Engineer & Technical Lead',
    description: isDE
      ? 'Als Senior Software Engineer mit 8 Jahren Erfahrung bringe ich tiefgreifende Expertise in hochregulierten KRITIS-Umfeldern und skalierbaren Backend-Architekturen mit.'
      : 'As a Senior Software Engineer with 8 years of experience, I bring deep expertise in highly regulated KRITIS environments and scalable backend architectures.',
    keywords: [
      'Senior Software Engineer', 'Technical Lead', 'Java', 'Spring Boot',
      'KRITIS', 'Banking', 'Freelancer', 'Münster', 'Remote', 'IT Consultant',
    ],
    openGraph: {
      type: 'website',
      locale: isDE ? 'de_DE' : 'en_US',
      title: 'Tobias Woelk — Senior Software Engineer & Technical Lead',
      description: isDE
        ? 'Freelance Senior Software Engineer mit Expertise in KRITIS-Umfeldern und Backend-Architekturen.'
        : 'Freelance Senior Software Engineer specializing in KRITIS environments and backend architectures.',
    },
  };
}

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!routing.locales.includes(locale as 'de' | 'en')) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale} className={inter.variable}>
      <body className="bg-background text-slate-100 antialiased font-sans">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
