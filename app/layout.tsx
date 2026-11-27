import type { Metadata, Viewport } from 'next';
import './globals.css';
import OfflineSyncManager from '@/components/OfflineSyncManager';
import PwaRegistry from '@/components/PwaRegistry';
import AlertDialogHost from '@/components/ui/AlertDialogHost';

export const viewport: Viewport = {
  themeColor: "#0f172a",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://fixlog.co'),
  title: 'Asansör Bakım Programı | FixLog.co',
  description: 'Asansör bakım firmaları için periyodik bakım planı, asansör envanteri, arıza takibi ve saha ekibi yönetimi. 30 gün ücretsiz deneyin.',
  keywords: ['saha servis yönetimi', 'asansör bakım programı', 'iş takip sistemi', 'teknik servis programı', 'qr barkod sistemi', 'stok takip programı', 'bakım yazılımı', 'saas', 'periyodik bakım', 'asansör', 'teknik servis', 'fixlog', 'fix', 'log', 'fixlog.co', 'fixlog.com', 'asansör bakım', 'elf asansör', 'elevator', 'lift', 'yolcu asansörü', 'asansör parçası', 'uzkan tuna', 'türkiye asansör', 'istanbul asansör', 'asansör firmaları'],
  authors: [{ name: 'FixLog.co' }],
  creator: 'FixLog.co',
  publisher: 'FixLog.co',
  robots: 'index, follow', // Google botlarının siteyi taramasına ve linkleri takip etmesine izin ver

  // WhatsApp, Twitter, Facebook vb. platformlarda paylaşıldığında çıkacak GÖRSEL ve Başlık ayarları (Open Graph)
  openGraph: {
    type: 'website',
    url: 'https://fixlog.co',
    title: 'Asansör Bakım Programı | FixLog.co',
    description: 'Asansör bakım planı, arıza takibi, envanter ve saha ekibi yönetimi için sektör odaklı yazılım.',
    siteName: 'FixLog.co',
    images: [{
      url: 'https://fixlog.co/icons/icon-512x512.png', // Büyük ve net logonu çeker
      width: 512,
      height: 512,
      alt: 'FixLog.co Saha ve İş Yönetim Sistemi'
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Asansör Bakım Programı | FixLog.co',
    description: 'Asansör bakım firmaları için planlama, envanter ve saha operasyonları tek platformda.',
    images: ['https://fixlog.co/icons/icon-512x512.png'],
  },

  // 🚀 CACHE-BUSTING İÇİN STATİK MANİFESTİ KALDIRDIK! 
  // DynamicPWA bileşeni, manifest'i dinamik zaman damgasıyla kendi basacak.
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent", // iOS PWA'da en üstteki çentik rengini koyulaştırır
    title: "FixLog.co",
  },
  other: {
    "mobile-web-app-capable": "yes"
  },
  formatDetection: {
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://fixlog.co/#organization",
                  name: "FixLog.co",
                  url: "https://fixlog.co/",
                  logo: {
                    "@type": "ImageObject",
                    url: "https://fixlog.co/icons/icon-512x512.png",
                  },
                },
                {
                  "@type": "WebSite",
                  "@id": "https://fixlog.co/#website",
                  url: "https://fixlog.co/",
                  name: "FixLog.co",
                  alternateName: "FixLog",
                  inLanguage: "tr-TR",
                  publisher: { "@id": "https://fixlog.co/#organization" },
                },
              ],
            }),
          }}
        />
        {/* 🚀 GOOGLE SEARCH CONSOLE DOĞRULAMA KODU */}
        <meta name="google-site-verification" content="OHA0sINLXAbEuPKjXi84t-Fp-X0FnZXFKE4aSOnAVus" />
        <meta name="google-site-verification" content="v16zHF6vWvcfrlqRJ6TOEw4ZMvmnIDlaYVSjze3npV8" />
      </head>
      <body>
        {children}
        <AlertDialogHost />
        <OfflineSyncManager />
        <PwaRegistry />
      </body>
    </html>
  );
}
