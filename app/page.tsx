'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import {
  Globe,
  LogIn,
  CheckCircle,
  BarChart3,
  QrCode,
  Mic,
  Bell,
  ArrowRight,
  ShieldCheck,
  Menu,
  X,
  LayoutDashboard,
  Briefcase,
  Users,
  CreditCard,
  Search,
  MoreVertical,
  MessageSquareText,
  Plus,
  Send,
  ChevronRight,
  Box,
  Package,
  Smartphone,
  WifiOff,
  LineChart,
  CheckCircle2,
  Calendar,
  CalendarDays,
  Siren,
  FileText,
  ShoppingCart,
  ClipboardList,
  Headset,
  MapPin,
  User,
  ArrowUpRight
} from 'lucide-react';

import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '@/lib/firebase'; 
import { getPlanPrice, PRICING_TIERS, validatePricingTiers } from '@/lib/pricing.mjs';

// Sabit veriler
const OPERATION_SCENARIOS = [
  {
    name: 'Bakım geçmişini bulun',
    role: 'ÖRNEK KULLANIM',
    text: 'Bir binadaki asansörün önceki bakımlarını, arıza kayıtlarını ve teknik bilgilerini aynı ekrandan inceleyin.',
  },
  {
    name: 'Aylık bakımları planlayın',
    role: 'ÖRNEK KULLANIM',
    text: 'Bakımı yaklaşan asansörleri aylık plana ekleyin. Görevleri çalışma günlerinize ve ekiplerinize göre dağıtın.',
  },
  {
    name: 'Servis sonucunu sahada kaydedin',
    role: 'ÖRNEK KULLANIM',
    text: 'Teknisyen işi telefondan tamamlasın; yapılan işlemi, fotoğrafı ve müşteri imzasını aynı kayda eklesin.',
  },
  {
    name: 'Arızayı doğru asansöre bağlayın',
    role: 'ÖRNEK KULLANIM',
    text: 'Müşteri asansörün QR kodunu okutup arıza bildirsin. Bildirim, ilgili asansör kaydıyla birlikte firmanıza ulaşsın.',
  },
];

const FEATURES = [
  {
    icon: Smartphone,
    title: 'Mobil Uygulama',
    desc: 'Uygulama marketleriyle uğraşmadan, tek tıkla ana ekrana ekleyin ve anında kullanmaya başlayın.',
  },
  {
    icon: WifiOff,
    title: 'Çevrimdışı Çalışma',
    desc: 'İnternet kopsa bile sahadaki işlemler durmaz. Veriler kuyruğa alınır, bağlantı gelince otomatik senkronize edilir.',
  },
  {
    icon: QrCode,
    title: 'QR Varlık & Etiket',
    desc: 'Cihazlarınıza özel QR kodlar oluşturun. Müşterileriniz tek tıkla arıza bildirsin veya bakım geçmişini görsün.',
  },
  {
    icon: Mic,
    title: 'Sesle Akıllı Form',
    desc: 'Sahadaki ustalarınız yazmakla uğraşmasın. Sesi metne çeviren yapay zeka ile saniyeler içinde iş kaydı oluşturun.',
  },
  {
    icon: Package,
    title: 'Akıllı Stok & Depo',
    desc: 'Kritik stok seviyesi uyarıları alın. Tek tuşla tedarikçinize WhatsApp üzerinden otomatik sipariş mesajı gönderin.',
  },
  {
    icon: CreditCard,
    title: 'Finans ve Kasa Takibi',
    desc: 'İş bitiminde fiyatı girin, anında kasanıza işlensin. Gelir ve giderlerinizi tek ekrandan detaylı şekilde yönetin.',
  },
  {
    icon: Users,
    title: 'Personel & Saha Ekibi',
    desc: 'Ekibinizin anlık durumunu görün (Sahada, Müsait, İş Atandı). Yetenek ve branşlarına göre iş dağıtımı yapın.',
  },
  {
    icon: Bell,
    title: 'Anlık Bildirim & Acil Durum',
    desc: 'Acil durum butonları tetiklendiğinde veya yeni bir arıza bildirildiğinde saniyeler içinde haberiniz olsun.',
  },
  {
    icon: LineChart,
    title: 'Performans & Büyüme',
    desc: 'Otomatik hesaplanan büyüme oranları ve personel iş tamamlama istatistikleriyle işletmenizi verilerle büyütün.',
  },
  {
    icon: Calendar,
    title: 'Periyodik Bakım Otopilotu',
    desc: 'Bakım yapılacak asansörleri çalışma günlerinize, ekip kapasitenize ve bölge/usta eşleşmelerine göre aylık iş planına dönüştürün.',
  },
  {
    icon: CheckCircle2,
    title: 'Dijital Servis Formu ve İmza',
    desc: 'Yapılan işlemi, kullanılan malzemeyi, fotoğrafları ve müşteri imzasını iş emrinde saklayın; geçmiş kayıtlara kolayca ulaşın.',
  },
  {
    icon: Briefcase,
    title: 'Teklif ve Uzaktan Onay',
    desc: 'Bakım veya revizyon teklifini müşterinize bağlantıyla iletin. Müşteri teklifi görüntüleyip dijital olarak onaylayabilsin.',
  },
  {
    icon: Box,
    title: 'Asansör Teknik Envanteri',
    desc: 'Asansör tipi, kapasite, durak sayısı, hız ve cihaz adedi gibi teknik bilgileri bina ve müşteri kayıtlarıyla ilişkilendirin.',
  },
  {
    icon: Package,
    title: 'Satın Alma ve Malzeme Takibi',
    desc: 'Depo miktarlarını izleyin, tedarikçi siparişlerini ve sahadan gelen malzeme taleplerini aynı operasyon akışında takip edin.',
  },
  {
    icon: MapPin,
    title: 'Müşteri & Bina Yönetimi',
    desc: 'Müşteri ve bina bilgilerini asansör kayıtlarıyla ilişkilendirin; iletişim ve servis geçmişine tek yerden ulaşın.',
  },
  {
    icon: ClipboardList,
    title: 'Arıza & İş Emri Takibi',
    desc: 'Arızaları ilgili asansöre bağlayıp saha ekibine atayın; iş durumunu ve çözüm geçmişini takip edin.',
  },
];

const PAIN_POINTS = [
  {
    icon: Calendar,
    title: 'Bakım günü unutulabiliyor',
    desc: 'Bakımı yaklaşan asansörleri aylık listede görün. Görevleri çalışma günlerinize ve ekibinize göre planlayın.',
  },
  {
    icon: MessageSquareText,
    title: 'Sahadaki bilgi ofise geç ulaşıyor',
    desc: 'Teknisyen işin durumunu telefonundan güncellesin; yapılan işi, fotoğrafı ve müşteri imzasını kaydetsin, uygun mobil tarayıcılarda notlarını sesle yazdırsın.',
  },
  {
    icon: QrCode,
    title: 'Arızanın hangi asansörde olduğu karışıyor',
    desc: 'Her asansöre özel QR kodu kullanın. Müşteri kodu okuttuğunda arıza bildirimi doğru cihazla eşleşsin.',
  },
  {
    icon: Package,
    title: 'Depodaki parçalar beklenmedik anda bitiyor',
    desc: 'Parça miktarlarını takip edin, azalan stoklar için uyarı alın ve tedarik siparişlerinizi kaydedin.',
  },
  {
    icon: WifiOff,
    title: 'İnternet kesintisi saha işini durduruyor',
    desc: 'Bağlantı yokken yapılan desteklenen işlemler cihazda sıraya alınır, internet gelince sisteme aktarılır.',
  },
  {
    icon: Users,
    title: 'Ekibin iş dağılımı net görünmüyor',
    desc: 'İşleri teknisyenlere atayın; kimin sahada, müsait veya iş beklediğini ve işlerin durumunu takip edin.',
  },
  {
    icon: MapPin,
    title: 'Müşteri ve asansör kayıtları dağınık kalıyor',
    desc: 'Müşteri, bina ve asansör bilgilerini ilişkilendirin; ilgili cihazları ve servis geçmişini aynı yerden bulun.',
  },
  {
    icon: Briefcase,
    title: 'Teklif onayı için evrak trafiği uzuyor',
    desc: 'Teklif bağlantısını müşteriye gönderin; müşteri belgeyi çevrimiçi inceleyip dijital olarak imzalayabilsin.',
  },
  {
    icon: CreditCard,
    title: 'Gelir ve gider hareketleri dağınık kalıyor',
    desc: 'İşletme gelirlerini ve giderlerini kasada kaydedin; sahadan girilen işlemleri onay bekleyenler arasında takip edin.',
  },
  {
    icon: Bell,
    title: 'Acil çağrılar ve arızalar gözden kaçabiliyor',
    desc: 'Sahadan gelen arıza bildirimlerini ve acil durum çağrılarını tek ekranda görüntüleyip müdahale durumunu güncelleyin.',
  },
  {
    icon: LineChart,
    title: 'Tamamlanan işler ve ekip performansı belirsiz',
    desc: 'Tamamlanan iş sayılarını ve ekip kayıtlarını inceleyerek iş yükünü ve ilerlemeyi takip edin.',
  },
  {
    icon: Package,
    title: 'Tedarik siparişlerinin teslimi belirsiz',
    desc: 'Sipariş edilen ve teslim alınan miktarları ayrı izleyin; kısmi teslimatları ve bekleyen malzemeleri takip edin.',
  },
];

const t = {
  brand: 'FixLog.co',
  login: 'Giriş Yap',
  tryFree: 'Ücretsiz Başlayın',
  heroTitle1: 'Asansör bakım operasyonunuzu',
  heroTitle2: 'tek merkezden yönetin',
  heroDesc:
    'Periyodik bakım planından arıza bildirimine, usta atamasından müşteri imzasına kadar tüm saha sürecini asansör firmanız için tasarlanmış tek platformda takip edin.',
  explore: 'Özellikleri İncele',
};

export default function LandingPage() {
  const router = useRouter();

  const handleLogin = () => router.push('/login');
  const handleRegister = () => router.push('/register');
  const handleRegisterForInterval = (interval: 'monthly' | 'annual') => router.push(`/register?billing=${interval}`);

  const [issueIndex, setIssueIndex] = useState(0);
  const [billingInterval, setBillingInterval] = useState<'monthly' | 'annual'>('annual');
  const [pricingTiers, setPricingTiers] = useState(PRICING_TIERS);
  const [pricingLoaded, setPricingLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const loadPricing = async () => {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://api.fixlog.co';
        const response = await fetch(`${apiUrl}/get-pricing-config`, { cache: 'no-store' });
        const result = await response.json();
        if (!response.ok || !result.success) {
          throw new Error(result.error || 'Güncel fiyat tarifesi alınamadı.');
        }
        const tiers = validatePricingTiers(result.globalPricing);
        if (!cancelled) {
          setPricingTiers(tiers);
        }
      } catch (error) {
        console.error('Güncel fiyat tarifesi yüklenemedi:', error);
      } finally {
        if (!cancelled) setPricingLoaded(true);
      }
    };
    loadPricing();
    return () => { cancelled = true; };
  }, []);

  const firstTier = pricingTiers[0];
  const firstTierIsFree = firstTier?.monthlyPrice === 0 && firstTier?.annualPrice === 0;
  const hasAnnualSavings = pricingTiers.some((tier) =>
    tier.monthlyPrice !== null && tier.annualPrice !== null && tier.monthlyPrice * 12 > tier.annualPrice
  );
  const pricingSummary = firstTierIsFree
    ? `1–${firstTier.maxElevators} asansör ücretsiz`
    : 'Güncel fiyatlar paketlerde gösterilir';

  const [mockupTab, setMockupTab] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const [isStaffModalOpen, setIsStaffModalOpen] = useState(false);
  const [staffSlugInput, setStaffSlugInput] = useState('');
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [demoForm, setDemoForm] = useState({ name: '', company: '', phone: '', time: '', note: '' });
  const [demoKvkkAccepted, setDemoKvkkAccepted] = useState(false);

  const handleDemoRequest = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!demoKvkkAccepted) return;
    const message = [
      'Merhaba, FixLog için canlı demo talep ediyorum.',
      `Ad Soyad: ${demoForm.name}`,
      `Firma: ${demoForm.company}`,
      `Telefon: ${demoForm.phone}`,
      `Uygun Zaman: ${demoForm.time || 'Belirtilmedi'}`,
      demoForm.note ? `Demo hakkında: ${demoForm.note}` : '',
    ].filter(Boolean).join('\n');
    window.open(`https://wa.me/905457846752?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    setIsDemoModalOpen(false);
    setDemoKvkkAccepted(false);
  };

  const [infoModalContent, setInfoModalContent] = useState<{ title: string, content: string } | null>(null);

  const openInfoModal = (title: string, content: string) => {
    setInfoModalContent({ title, content });
    window.history.pushState({ modal: 'infoModal' }, '');
  };

  const closeInfoModal = () => {
    setInfoModalContent(null);
  };

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && infoModalContent) {
        closeInfoModal();
        if (window.history.state?.modal === 'infoModal') {
            window.history.back();
        }
      }
    };

    const handlePopState = () => {
      if (infoModalContent) {
        closeInfoModal();
      }
    };

    window.addEventListener('keydown', handleEsc);
    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('keydown', handleEsc);
      window.removeEventListener('popstate', handlePopState);
    };
  }, [infoModalContent]);

  // YENİ: PWA AKILLI YÖNLENDİRİCİ (TRAFİK POLİSİ)
  useEffect(() => {
    // 🚀 BUG FIX: Token'ın süresinin dolup dolmadığını ve gerçek bir token olup olmadığını kontrol eden fonksiyon
    const isTokenValid = (token: string | null) => {
      if (!token || token === 'null' || token === 'undefined') return false;
      try {
        const base64Url = token.split('.')[1];
        if (!base64Url) return false;
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(atob(base64).split('').map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join(''));
        const payload = JSON.parse(jsonPayload);
        
        // Token süresi dolmuşsa (Backend milisaniye olarak exp gönderiyor)
        if (payload.exp && Date.now() > payload.exp * 1000) {
          return false;
        }
        return true;
      } catch (error) {
        return false;
      }
    };

    const patronToken = localStorage.getItem('patron_authToken');
    const patronSlug = localStorage.getItem('patron_userSlug');

    const staffToken = localStorage.getItem('staff_authToken');
    const staffSlug = localStorage.getItem('staff_userSlug');

    // 1. Patron ise ve token GÜNCELSE direkt Dashboard paneline fırlat
    if (isTokenValid(patronToken) && patronSlug && patronSlug !== 'null' && patronSlug !== 'undefined') {
      router.replace(`/${patronSlug}/dashboard`);
      return;
    }

    // 2. Personel ise ve token GÜNCELSE role göre fırlat
    if (isTokenValid(staffToken) && staffSlug && staffSlug !== 'null' && staffSlug !== 'undefined') {
      const staffRole = localStorage.getItem('staff_userRole');
      if (staffRole === 'Yönetici') {
        router.replace(`/${staffSlug}/manager`);
      } else if (staffRole === 'Usta') {
        router.replace(`/${staffSlug}/worker`);
      } else {
        router.replace(`/${staffSlug}/login`);
      }
      return;
    }

    // Çöp olmuş, süresi geçmiş veya bozuk tokenları localStorage'dan temizle ki arka planda bug yaratmasın
    if (patronToken && !isTokenValid(patronToken)) localStorage.removeItem('patron_authToken');
    if (staffToken && !isTokenValid(staffToken)) localStorage.removeItem('staff_authToken');

    // Public landing HTML is rendered on the server; authenticated users are redirected above.
  }, [router]);

  useEffect(() => {
    const timer = setInterval(
      () => setIssueIndex((prev) => (prev + 1) % OPERATION_SCENARIOS.length),
      5000
    );
    return () => clearInterval(timer);
  }, []);

  const visibleIssues = [
    OPERATION_SCENARIOS[issueIndex],
    OPERATION_SCENARIOS[(issueIndex + 1) % OPERATION_SCENARIOS.length],
    OPERATION_SCENARIOS[(issueIndex + 2) % OPERATION_SCENARIOS.length],
  ];

const PRICING_FAQS = [
  {
    question: 'FixLog.co ücretsiz deneme sunuyor mu?',
    answer: 'Tüm paketlerde kredi kartı gerektirmeyen 30 günlük ücretsiz deneme vardır. Deneme sonrası ücret, seçilen fatura dönemi ve güncel tarifeye göre belirlenir.',
  },
  {
    question: '1–20 asansör için ücret öder miyim?',
    answer: '1–20 asansör paketi için güncel aylık ve yıllık tutarlar fiyatlandırma kartlarında gösterilir.',
  },
  {
    question: 'FixLog.co fiyatı nasıl belirleniyor?',
    answer: 'Aylık veya yıllık ücret, firmanızın yönettiği asansör adedine göre belirlenir. Gösterilen fiyatlara KDV dahildir.',
  },
  {
    question: 'Yıllık ödeme seçeneğinde ne kadar tasarruf edilir?',
    answer: 'Aylık ve yıllık fiyatlar ayrı belirlenir. Seçtiğiniz dönem için güncel tutarı fiyatlandırma kartlarında görebilirsiniz.',
  },
  {
    question: '500 ve üzeri asansör için fiyat nedir?',
    answer: '500 ve üzeri asansör için ihtiyaçlarınıza göre özel fiyat teklifi hazırlanır.',
  },
  {
    question: 'Deneme süresi bitince otomatik ödeme alınır mı?',
    answer: 'Hayır. Otomatik tahsilat yapılmaz. Ücretli kullanıma geçiş ve ödeme için FixLog.co ile iletişime geçebilirsiniz.',
  },
];

// Google için yapılandırılmış arama sonucu verisi.
const createPricingJsonLd = (tiers: typeof PRICING_TIERS) => {
  const amounts = (field: 'monthlyPrice' | 'annualPrice') => tiers.map((tier) => Number(tier[field]));
  const monthlyPrices = amounts('monthlyPrice');
  const annualPrices = amounts('annualPrice');
  return {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "FixLog.co",
  "operatingSystem": "Web, Android, iOS",
  "applicationCategory": "BusinessApplication",
  "description": "Asansör bakım firmaları için periyodik bakım planlama, arıza takibi, saha ekip yönetimi ve müşteri onayı platformu.",
  "url": "https://fixlog.co",
  "offers": [
    {
      "@type": "AggregateOffer",
      "name": "Aylık asansör bakım yazılımı paketleri",
      "lowPrice": String(Math.min(...monthlyPrices)),
      "highPrice": String(Math.max(...monthlyPrices)),
      "priceCurrency": "TRY",
      "offerCount": "5"
    },
    {
      "@type": "AggregateOffer",
      "name": "Yıllık asansör bakım yazılımı paketleri",
      "lowPrice": String(Math.min(...annualPrices)),
      "highPrice": String(Math.max(...annualPrices)),
      "priceCurrency": "TRY",
      "offerCount": "5"
    }
  ],
  "publisher": {
    "@type": "Organization",
    "name": "FixLog.co",
    "logo": {
      "@type": "ImageObject",
      "url": "https://fixlog.co/icons/icon-512x512.png"
    }
  }
};
};
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": PRICING_FAQS.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

return (
  <div className="min-h-[100dvh] bg-white text-gray-900 font-sans selection:bg-blue-100 selection:text-blue-900 overflow-x-hidden flex flex-col relative">
    
    {/* 🚀 GOOGLE BOTLARI İÇİN GİZLİ YAPI ETİKETİ */}
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(createPricingJsonLd(pricingTiers)) }}
    />
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
    />
    {/* HEADER */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <img src="/icons/icon-192x192.png" alt="FixLog Logo" className="w-7 h-7 sm:w-8 sm:h-8 object-contain" />
            <span translate="no" className="notranslate text-lg sm:text-xl font-black tracking-tight text-gray-900">
              {t.brand}
            </span>
          </div>
          <div className="flex items-center gap-1 sm:gap-4">
            <button onClick={handleLogin} className="flex min-h-11 items-center gap-1 sm:gap-1.5 text-gray-600 hover:text-blue-600 text-xs sm:text-sm font-bold transition-all active:scale-95">
              <LogIn className="w-4 h-4" /> <span className="hidden sm:inline">Patron Girişi</span><span className="sm:hidden">Giriş</span>
            </button>
            <button onClick={() => setIsStaffModalOpen(true)} className="hidden md:flex items-center gap-1.5 text-gray-600 hover:text-blue-600 text-sm font-bold transition-all active:scale-95">
              <Users className="w-4 h-4" /> Personel Girişi
            </button>
            <button onClick={() => setIsDemoModalOpen(true)} className="hidden sm:flex bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-full text-sm font-bold transition-all items-center gap-2 shadow-md shadow-emerald-600/20 active:scale-95">
              <Headset className="w-4 h-4" /> Canlı Demo İste
            </button>
            <button onClick={handleRegister} className="hidden md:flex bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full text-sm font-bold transition-all shadow-md shadow-blue-600/20 items-center gap-2 hover:scale-105 active:scale-95">
              {t.tryFree}
            </button>
            <button onClick={handleRegister} className="md:hidden min-h-11 bg-blue-600 hover:bg-blue-700 text-white px-2 sm:px-3.5 py-2.5 rounded-xl text-[11px] sm:text-xs font-bold shadow-sm active:scale-95">
              Ücretsiz
            </button>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label={isMobileMenuOpen ? 'Menüyü kapat' : 'Menüyü aç'} aria-expanded={isMobileMenuOpen} className="md:hidden min-h-11 min-w-11 flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded-lg transition-colors active:scale-95">
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="md:hidden border-b border-gray-100 bg-white absolute w-full overflow-hidden shadow-2xl">
              <div className="px-4 pt-4 pb-6 flex flex-col gap-3">
                <button onClick={() => { setIsMobileMenuOpen(false); handleLogin(); }} className="w-full flex items-center justify-center gap-2 bg-gray-50 text-gray-700 hover:bg-gray-100 px-4 py-3.5 rounded-xl text-sm font-bold transition-all active:scale-95">
                  <LogIn className="w-4 h-4" /> Patron Girişi
                </button>
                <button onClick={() => { 
                    setIsMobileMenuOpen(false); 
                    setIsStaffModalOpen(true);
                }} className="w-full flex items-center justify-center gap-2 bg-blue-50 text-blue-700 hover:bg-blue-100 px-4 py-3.5 rounded-xl text-sm font-bold transition-all active:scale-95">
                  <Users className="w-4 h-4" /> Personel Girişi
                </button>
                <button onClick={() => { setIsMobileMenuOpen(false); handleRegister(); }} className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-3.5 rounded-xl text-sm font-bold transition-all shadow-md shadow-blue-600/20 flex items-center justify-center gap-2 active:scale-95">
                  {t.tryFree}
                </button>
                <button onClick={() => { setIsMobileMenuOpen(false); setIsDemoModalOpen(true); }} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3.5 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 active:scale-95">
                  <Headset className="w-4 h-4" /> Canlı Demo İste
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1">
        
        <section className="relative pt-10 sm:pt-12 md:pt-20 pb-12 sm:pb-16 md:pb-24 overflow-hidden px-4 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-50/70 via-white to-white">
          <div className="max-w-5xl mx-auto text-center relative z-10">
            <motion.h1 initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="text-[clamp(2rem,8vw,3rem)] sm:text-5xl lg:text-6xl font-black text-gray-900 tracking-tight mb-4 sm:mb-5 leading-[1.12]">
              {t.heroTitle1} <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-500 to-amber-500">
                {t.heroTitle2}
              </span>
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-[15px] sm:text-lg text-gray-600 mb-7 sm:mb-10 max-w-2xl mx-auto leading-relaxed px-1 sm:px-2 font-medium">
              {t.heroDesc}
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="flex flex-col sm:flex-row justify-center gap-2.5 sm:gap-3 mb-10 sm:mb-20 px-0 sm:px-4">
              <button onClick={handleRegister} className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 sm:py-3.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-3 shadow-xl shadow-gray-900/20 w-full sm:w-auto active:scale-95">
                <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5 bg-white rounded-full p-0.5" />
                {t.tryFree}
              </button>
              <button onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })} className="bg-white border-2 border-gray-200 hover:border-blue-600 text-gray-700 hover:text-blue-600 px-8 py-4 sm:py-3.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 w-full sm:w-auto hover:bg-blue-50 active:scale-95">
                {t.explore} <ArrowRight className="w-4 h-4" />
              </button>
              <button onClick={() => setIsDemoModalOpen(true)} className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 sm:py-3.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 w-full sm:w-auto shadow-lg shadow-emerald-600/20 active:scale-95">
                <Headset className="w-4 h-4" /> Canlı Demo İste
              </button>
            </motion.div>

            {/* İNTERAKTİF DASHBOARD ÖNİZLEMESİ */}
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="relative mx-auto max-w-5xl text-left group px-2 sm:px-0">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-blue-400 to-amber-500 rounded-[2rem] blur-2xl opacity-30 group-hover:opacity-50 transition duration-700"></div>
              
              <div className="relative bg-white border border-gray-200/80 rounded-2xl sm:rounded-[1.5rem] shadow-2xl overflow-hidden flex flex-col md:flex-row h-[440px] sm:h-[600px] md:h-[500px] ring-1 ring-gray-100 transition-all duration-500">
                
                {/* Sol Menü */}
                <div role="group" aria-label="Ürün önizleme bölümleri" className="w-full md:w-60 bg-[#F8FAFC] border-b md:border-b-0 md:border-r border-gray-200 p-1.5 sm:p-2 md:p-5 flex flex-row md:flex-col gap-1.5 sm:gap-2 z-10 overflow-x-auto md:overflow-y-auto custom-scrollbar items-center md:items-stretch shrink-0 snap-x">
                  <div className="hidden md:flex items-center gap-2.5 mb-6 px-2">
                    <img src="/icons/icon-192x192.png" alt="FixLog Logo" className="w-8 h-8 object-contain drop-shadow-sm" />
                    <span className="font-black text-gray-900 text-base tracking-tight">FixLog.co</span>
                  </div>

                  {[
                    { id: 'dashboard', icon: LayoutDashboard, label: 'Genel Bakış' },
                    { id: 'personel', icon: Users, label: 'Personel & Ekipler' },
                    { id: 'isler', icon: Briefcase, label: 'İş Emirleri' },
                    { id: 'completed', icon: CheckCircle2, label: 'Tamamlanan İşler' },
                    { id: 'musteriler', icon: Users, label: 'Müşteri Bilgileri' },
                    { id: 'varliklar', icon: Box, label: 'Varlık Yönetimi' },
                    { id: 'stok', icon: Package, label: 'Stok & Depo' },
                    { id: 'bakim', icon: CalendarDays, label: 'Periyodik Bakım' },
                    { id: 'arizalar', icon: Siren, label: 'Arıza & Acil Durum' },
                    { id: 'teklifler', icon: FileText, label: 'Teklif & Sözleşmeler' },
                    { id: 'satinalma', icon: ShoppingCart, label: 'Satın Alma' },
                    { id: 'formlar', icon: ClipboardList, label: 'Servis Formları' },
                    { id: 'finans', icon: CreditCard, label: 'Finans' },
                    { id: 'mesajlar', icon: MessageSquareText, label: 'Saha İletişimi' },
                    { id: 'destek', icon: Headset, label: 'Destek & Yardım' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      aria-pressed={mockupTab === item.id}
                      onClick={() => setMockupTab(item.id)}
                      className={`flex items-center gap-2 md:gap-3 px-3 py-2.5 sm:px-3.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 whitespace-nowrap shrink-0 snap-start min-h-11 ${
                        mockupTab === item.id ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20 md:translate-x-1' : 'text-gray-500 hover:bg-gray-100 hover:text-blue-600'
                      }`}
                    >
                      <item.icon className={`w-4 h-4 ${mockupTab === item.id ? 'text-white' : 'text-gray-400'}`} />
                      {item.label}
                      {item.id === 'mesajlar' && <span className="ml-auto bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">1</span>}
                    </button>
                  ))}

                  <div className="hidden md:block mt-auto border-t border-gray-200 pt-4">
                    <div className="flex items-center gap-3 px-2 cursor-pointer hover:bg-gray-100 p-2.5 rounded-xl transition-colors">
                      <div className="w-10 h-10 bg-gray-900 text-white rounded-full flex items-center justify-center text-sm font-black shadow-md">P</div>
                      <div>
                        <div className="text-sm font-bold text-gray-900">Patron Hesabı</div>
                        <div className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider mt-0.5">Premium Aktif</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Ana İçerik */}
                <div className="flex-1 bg-white flex flex-col overflow-hidden relative z-10">
                  <div className="h-14 sm:h-16 border-b border-gray-100 flex items-center justify-between px-3 sm:px-8 bg-white shrink-0">
                    <div className="text-sm sm:text-base font-black text-gray-800 tracking-tight truncate pr-2">
                      {mockupTab === 'dashboard' && 'İşletme Özeti'}
                      {mockupTab === 'personel' && 'Yönetici ve Usta Atamaları'}
                      {mockupTab === 'isler' && 'İş Kayıtları ve Planlama'}
                      {mockupTab === 'completed' && 'Tamamlanan İşler Arşivi'}
                      {mockupTab === 'mesajlar' && 'Saha Yöneticisi İletişimi'}
                      {mockupTab === 'musteriler' && 'Müşteri Bilgileri ve Yönetimi'}
                      {mockupTab === 'varliklar' && 'Varlık Yönetimi ve QR İşlemleri'}
                      {mockupTab === 'stok' && 'Depo ve Stok Takibi'}
                      {mockupTab === 'bakim' && 'Periyodik Bakım Planı'}
                      {mockupTab === 'arizalar' && 'Arıza ve Acil Durum Takibi'}
                      {mockupTab === 'teklifler' && 'Teklif ve Sözleşme Yönetimi'}
                      {mockupTab === 'satinalma' && 'Satın Alma Siparişleri'}
                      {mockupTab === 'formlar' && 'Dijital Servis Formları'}
                      {mockupTab === 'finans' && 'Gelir / Gider Analizi'}
                      {mockupTab === 'destek' && 'Destek ve Yardım'}
                    </div>
                    <div className="flex items-center gap-3 sm:gap-5 text-gray-400 shrink-0">
                      <Search className="w-5 h-5 cursor-pointer hover:text-blue-600 transition-colors" />
                      <div className="relative">
                        <Bell className="w-5 h-5 cursor-pointer hover:text-blue-600 transition-colors" />
                        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 sm:p-8 flex-1 overflow-y-auto bg-gray-50/50 custom-scrollbar">
                    <AnimatePresence mode="wait">
                      <motion.div key={mockupTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }} className="h-full flex flex-col gap-4 sm:gap-6">
                        
                        {/* 1. DASHBOARD TAB */}
                        {mockupTab === 'dashboard' && (
                          <>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-5">
                              <div className="bg-white p-3 sm:p-5 rounded-xl sm:rounded-2xl border border-gray-100 shadow-sm">
                                <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Bu Ay Ciro</div>
                                <div className="text-2xl lg:text-3xl font-black text-gray-900">₺145.250</div>
                              </div>
                              <div className="bg-white p-3 sm:p-5 rounded-xl sm:rounded-2xl border border-gray-100 shadow-sm">
                                <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Bekleyen İş</div>
                                <div className="text-2xl lg:text-3xl font-black text-amber-600">12 Adet</div>
                              </div>
                              <div className="bg-white p-3 sm:p-5 rounded-xl sm:rounded-2xl border border-gray-100 shadow-sm col-span-2 sm:col-span-1">
                                <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Sahadaki Ekip</div>
                                <div className="text-2xl lg:text-3xl font-black text-blue-600">8 Usta</div>
                              </div>
                            </div>
                            <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5 flex flex-col min-h-[200px] h-auto">
                              <div className="text-xs font-black text-gray-400 mb-4 uppercase tracking-widest shrink-0">Son Tamamlanan İşler</div>
                              <div className="flex flex-col gap-1">
                                {[1, 2, 3].map((i) => (
                                  <div key={i} className="flex justify-between items-center py-3 border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors rounded-xl px-2 -mx-2">
                                    <div className="truncate pr-2">
                                      <div className="text-sm font-bold text-gray-900 truncate">
                                        {i === 1 ? 'Merkez Plaza Periyodik Bakım' : i === 2 ? 'A Blok Asansör Arıza Kontrolü' : 'Gül Apartmanı Revizyon İncelemesi'}
                                      </div>
                                      <div className="text-xs font-medium text-gray-500 mt-0.5">
                                        {i === 1 ? 'Ali M. • 2 saat sürdü' : i === 2 ? 'Mehmet U. • 45 dk sürdü' : 'Murat K. • 4 saat sürdü'}
                                      </div>
                                    </div>
                                    <span className="shrink-0 bg-emerald-100 text-emerald-700 px-3 py-1.5 rounded-lg text-[10px] font-bold tracking-wide">TAMAMLANDI</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </>
                        )}

                        {/* 2. İŞ EMİRLERİ TAB */}
                        {mockupTab === 'isler' && (
                          <div className="flex flex-col gap-4">
                            <div className="flex justify-between items-center">
                              <div className="text-sm font-bold text-slate-800">Aktif Sahadaki İşler</div>
                              <button className="bg-blue-600 text-white px-3 py-1.5 rounded-xl text-xs font-bold hover:bg-blue-700 shadow-sm">+ Yeni İş Ata</button>
                            </div>
                            <div className="flex flex-col gap-3">
                              {[
                                { name: 'Asansör Motor Kontrolü', loc: 'Merkez Plaza', date: 'Yarın, 14:00', status: 'Gelecek', color: 'bg-slate-100 text-slate-600' },
                                { name: 'Yıllık Periyodik Bakım', loc: 'Gül Apartmanı', date: 'Bugün, 10:00', status: 'Devam Ediyor', color: 'bg-blue-100 text-blue-700' },
                                { name: 'Kapı Sensörü Kontrolü', loc: 'A Blok', date: 'Bekliyor', status: 'Beklemede', color: 'bg-amber-100 text-amber-700' }
                              ].map((job, idx) => (
                                <div key={idx} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                  <div>
                                    <div className="font-bold text-slate-800 text-sm">{job.name}</div>
                                    <div className="text-xs text-slate-500 flex items-center gap-1.5 mt-1"><MapPin size={12}/> {job.loc}</div>
                                  </div>
                                  <div className="flex items-center gap-3">
                                    <div className="text-xs font-bold text-slate-500 bg-slate-50 px-2 py-1 rounded-md border border-slate-100 flex items-center gap-1.5"><Calendar size={12}/>{job.date}</div>
                                    <span className={`px-2 py-1 rounded-md text-[10px] font-black uppercase tracking-wider ${job.color}`}>{job.status}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* 3. TAMAMLANAN İŞLER TAB */}
                        {mockupTab === 'completed' && (
                          <div className="flex flex-col gap-4">
                            <div className="flex justify-between items-center">
                              <div className="text-sm font-bold text-slate-800">Geçmiş Teslimatlar Arşivi</div>
                            </div>
                            <div className="flex flex-col gap-3">
                              {[
                                { name: 'Merkez Plaza Asansör Bakımı', staff: 'Ali Usta', date: 'Bugün' },
                                { name: 'A Blok Kapı Mekanizması Kontrolü', staff: 'Mehmet U.', date: 'Dün' },
                                { name: 'Gül Apartmanı Periyodik Bakımı', staff: 'Murat K.', date: '3 gün önce' }
                              ].map((job, idx) => (
                                <div key={idx} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 group hover:border-emerald-300 transition-colors">
                                  <div>
                                    <div className="font-bold text-slate-800 text-sm group-hover:text-emerald-700 transition-colors">{job.name}</div>
                                    <div className="text-xs text-slate-500 flex items-center gap-1.5 mt-1"><User size={12} className="text-blue-500"/> {job.staff}</div>
                                  </div>
                                  <div className="flex items-center gap-3">
                                    <div className="text-xs font-bold text-slate-500"><Calendar size={12} className="inline mr-1 text-emerald-500"/>{job.date}</div>
                                    <span className="bg-emerald-100 text-emerald-700 px-2.5 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider border border-emerald-200 shadow-sm">Tamamlandı</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* 4. PERSONEL TAB */}
                        {mockupTab === 'personel' && (
                          <div className="flex flex-col gap-4">
                            <div className="flex justify-between items-center">
                              <div>
                                <div className="text-sm font-bold text-slate-800">Aktif Saha Ekibi</div>
                                <div className="text-xs text-slate-500 mt-1">Görev, bölge ve uygunluk durumunu tek ekranda izleyin.</div>
                              </div>
                              <button className="bg-slate-100 text-slate-700 px-3 py-1.5 rounded-xl text-xs font-bold hover:bg-slate-200">Personel Ekle</button>
                            </div>
                            <div className="grid grid-cols-3 gap-2">
                              <div className="bg-white border border-slate-200 rounded-xl p-3"><div className="text-[10px] uppercase tracking-wide text-slate-500 font-bold">Toplam ekip</div><div className="text-lg font-black text-slate-800 mt-1">8 kişi</div></div>
                              <div className="bg-white border border-slate-200 rounded-xl p-3"><div className="text-[10px] uppercase tracking-wide text-slate-500 font-bold">Sahada</div><div className="text-lg font-black text-blue-700 mt-1">5 kişi</div></div>
                              <div className="bg-white border border-slate-200 rounded-xl p-3"><div className="text-[10px] uppercase tracking-wide text-slate-500 font-bold">Müsait</div><div className="text-lg font-black text-emerald-700 mt-1">2 kişi</div></div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              {[
                                { name: 'Yavuz Ş.', role: 'Yönetici', detail: 'Merkez ofis', status: 'Müsait', color: 'bg-emerald-100 text-emerald-700' },
                                { name: 'Ali M.', role: 'Bakım Ustası', detail: 'Kadıköy · 3 görev', status: 'Sahada', color: 'bg-blue-100 text-blue-700' },
                                { name: 'Murat K.', role: 'Bakım Ustası', detail: 'Üsküdar · 2 görev', status: 'İş başında', color: 'bg-blue-100 text-blue-700' },
                                { name: 'Ece A.', role: 'Planlama Sorumlusu', detail: 'Merkez ofis', status: 'Müsait', color: 'bg-emerald-100 text-emerald-700' }
                              ].map((p, idx) => (
                                <div key={idx} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between gap-3">
                                  <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center font-black">{p.name.charAt(0)}</div>
                                    <div>
                                      <div className="font-bold text-slate-800 text-sm">{p.name}</div>
                                      <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">{p.role}</div>
                                       <div className="text-[10px] text-slate-400 mt-1">{p.detail}</div>
                                    </div>
                                  </div>
                                  <span className={`px-2 py-1 rounded-md text-[9px] font-black uppercase tracking-wider border border-white/0 shadow-sm ${p.color}`}>{p.status}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* 5. MÜŞTERİLER TAB */}
                        {mockupTab === 'musteriler' && (
                          <div className="flex flex-col gap-4">
                            <div className="flex justify-between items-center">
                              <div className="text-sm font-bold text-slate-800">Kayıtlı Müşteri ve Binalar</div>
                            </div>
                            <div className="flex flex-col gap-3">
                              {[
                                { name: 'Merkez Plaza (A Blok)', contact: 'Ahmet Bey (Yönetici)', phone: '0532 *** ** **' },
                                { name: 'Gül Apartmanı', contact: 'Ayşe Hanım', phone: '0533 *** ** **' }
                              ].map((m, idx) => (
                                <div key={idx} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                  <div>
                                    <div className="font-bold text-slate-800 text-sm">{m.name}</div>
                                    <div className="text-xs text-slate-500 mt-0.5">{m.contact}</div>
                                  </div>
                                  <div className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-100">{m.phone}</div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* 6. VARLIKLAR (QR) TAB */}
                        {mockupTab === 'varliklar' && (
                          <div className="flex flex-col gap-4">
                            <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 flex items-start gap-3">
                              <QrCode className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" />
                              <div>
                                <div className="text-sm font-bold text-blue-900">QR Etiket Sistemi</div>
                                <div className="text-xs text-blue-700 mt-1">Cihazların üzerine yapıştırmak için QR kodu yazdırın. Müşteri tek tıkla arıza bildirsin.</div>
                              </div>
                            </div>
                            <div className="flex flex-col gap-3">
                              {[
                                { name: 'Merkez Plaza Ana Asansör', code: 'VAR-1892' },
                                { name: 'A Blok Zemin Kat Asansörü', code: 'VAR-2041' }
                              ].map((v, idx) => (
                                <div key={idx} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 group">
                                  <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors"><Box size={18}/></div>
                                    <div>
                                      <div className="font-bold text-slate-800 text-sm">{v.name}</div>
                                      <div className="text-[10px] text-slate-500 font-semibold mt-0.5">ID: {v.code}</div>
                                    </div>
                                  </div>
                                  <button className="text-xs font-bold text-blue-600 bg-white border border-blue-200 px-3 py-1.5 rounded-lg shadow-sm flex items-center gap-2 hover:bg-blue-50 transition-colors w-full sm:w-auto justify-center"><QrCode size={14}/> QR Yazdır</button>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* 7. STOK TAB */}
                        {mockupTab === 'stok' && (
                          <div className="flex flex-col gap-4">
                            <div className="flex justify-between items-center">
                              <div className="text-sm font-bold text-slate-800">Merkez Depo Durumu</div>
                            </div>
                            <div className="flex flex-col gap-3">
                              {[
                                { name: 'Kontaktör 24V', cat: 'Elektrik Aksamı', qty: '145 Adet', status: 'İyi', color: 'bg-emerald-100 text-emerald-700' },
                                { name: 'V Kayışı (Tip B)', cat: 'Mekanik Parçalar', qty: '4 Adet', status: 'Kritik', color: 'bg-rose-100 text-rose-700 animate-pulse' }
                              ].map((s, idx) => (
                                <div key={idx} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                  <div>
                                    <div className="font-bold text-slate-800 text-sm">{s.name}</div>
                                    <div className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold mt-0.5">{s.cat}</div>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <span className="font-black text-slate-700 text-sm">{s.qty}</span>
                                    <span className={`px-2 py-1 rounded-md text-[9px] font-black uppercase tracking-wider border border-white/0 shadow-sm ${s.color}`}>{s.status}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* 8. FİNANS TAB */}
                        {mockupTab === 'finans' && (
                          <div className="flex flex-col gap-4">
                            <div className="grid grid-cols-2 gap-3">
                              <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-2xl">
                                <div className="text-xs text-emerald-600 font-bold uppercase tracking-wider mb-1">Aylık Gelir</div>
                                <div className="text-xl font-black text-emerald-700">₺155.000</div>
                              </div>
                              <div className="bg-rose-50 border border-rose-100 p-4 rounded-2xl">
                                <div className="text-xs text-rose-600 font-bold uppercase tracking-wider mb-1">Aylık Gider</div>
                                <div className="text-xl font-black text-rose-700">₺42.500</div>
                              </div>
                            </div>
                            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col p-4 gap-3">
                               <div className="text-xs font-black text-slate-400 uppercase tracking-widest">Son Finansal Hareketler</div>
                               <div className="flex justify-between items-center border-b border-slate-50 pb-2">
                                 <div className="text-sm font-semibold text-slate-700">Merkez Plaza Bakım Faturası</div>
                                 <div className="text-sm font-black text-emerald-600">+₺12.000</div>
                               </div>
                               <div className="flex justify-between items-center border-b border-slate-50 pb-2">
                                 <div className="text-sm font-semibold text-slate-700">Tedarikçi (Motor Alımı)</div>
                                 <div className="text-sm font-black text-rose-600">-₺8.500</div>
                               </div>
                            </div>
                          </div>
                        )}

                        {/* 9. MESAJLAR TAB */}
                        {mockupTab === 'mesajlar' && (
                          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm flex flex-col h-full min-h-[300px] overflow-hidden">
                            <div className="p-3 border-b border-slate-100 bg-slate-50 flex items-center gap-3">
                              <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold shrink-0 shadow-sm">YŞ</div>
                              <div className="truncate">
                                <div className="text-xs font-bold text-slate-800 truncate">Yavuz Şef (Saha Yöneticisi)</div>
                                <div className="text-[10px] text-emerald-500 flex items-center gap-1 font-semibold">
                                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full inline-block"></span> Çevrimiçi
                                </div>
                              </div>
                            </div>
                            <div className="p-4 flex-1 flex flex-col gap-3 overflow-y-auto bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-opacity-5">
                              <div className="bg-slate-100 text-slate-800 p-3 rounded-2xl rounded-tl-sm text-xs self-start max-w-[85%] font-medium shadow-sm">
                                Patron, A binasının asansör revizyonu tamamlandı. Fotoğrafları sisteme yükledim, faturayı kesebiliriz.
                              </div>
                              <div className="bg-blue-600 text-white p-3 rounded-2xl rounded-tr-sm text-xs self-end max-w-[85%] shadow-md font-medium">
                                Harika, elinize sağlık. Faturayı şimdi muhasebeye iletiyorum.
                              </div>
                            </div>
                            <div className="p-3 border-t border-slate-100 flex gap-2 shrink-0 bg-white">
                              <input type="text" placeholder="Cevap yaz..." disabled className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs outline-none focus:border-blue-400 focus:bg-white transition-colors cursor-not-allowed" />
                              <button className="bg-blue-600 text-white p-2.5 rounded-xl opacity-50 cursor-not-allowed"><Send className="w-4 h-4" /></button>
                            </div>
                          </div>
                        )}

                        {!['dashboard', 'personel', 'isler', 'completed', 'mesajlar', 'musteriler', 'varliklar', 'stok', 'finans'].includes(mockupTab) && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {(mockupTab === 'bakim' ? [
                              ['Bakım tarihi yaklaşanlar', 'Yaklaşan asansör bakımlarını tek listede görün.'],
                              ['Aylık görev planı', 'Bakım işlerini takvime ekleyip ekiplere atayın.'],
                              ['Otomatik görev oluşturma', 'Otopilottaki cihazlar için dönemsel bakım işleri oluşturun.'],
                              ['Ekip iş yükü', 'Ustaların görev yoğunluğunu planlarken dikkate alın.'],
                            ] : mockupTab === 'arizalar' ? [
                              ['Yeni arıza bildirimleri', 'Bina yöneticisinin bildirimini ilgili asansör kaydıyla görün.'],
                              ['Acil çağrılar', 'Acil yardım taleplerini ayrı listede takip edin.'],
                              ['İş emrine dönüştürme', 'Arıza kaydını saha ekibine atanabilir işe çevirin.'],
                              ['Çözüm geçmişi', 'Tamamlanan arıza ve müdahaleleri cihaz geçmişinde saklayın.'],
                            ] : mockupTab === 'teklifler' ? [
                              ['Teklif hazırlama', 'Müşteriye sunacağınız bakım ve revizyon tekliflerini kaydedin.'],
                              ['Uzaktan onay', 'Teklif bağlantısını paylaşın; müşteri dijital olarak onaylasın.'],
                              ['Bakım sözleşmeleri', 'Sözleşme bilgilerini müşteri ve asansör kayıtlarıyla ilişkilendirin.'],
                              ['Talep takibi', 'Web sitenizden gelen teklif taleplerini tek yerde görün.'],
                            ] : mockupTab === 'satinalma' ? [
                              ['Tedarikçi siparişleri', 'Siparişleri tedarikçi ve malzeme bazında kaydedin.'],
                              ['Kısmi teslimat', 'Gelen miktarı işleyin, stok seviyesini güncel tutun.'],
                              ['Sipariş durumu', 'Bekleyen, kısmi teslim edilen ve tamamlanan siparişleri izleyin.'],
                              ['Stok bağlantısı', 'Sipariş kalemlerini mevcut depo malzemeleriyle eşleştirin.'],
                            ] : mockupTab === 'formlar' ? [
                              ['Sahada dijital form', 'Usta bakım ve arıza kontrol listesini telefondan doldursun.'],
                              ['Fotoğraf ve notlar', 'Yapılan işi fotoğraf ve açıklamayla kayıt altına alın.'],
                              ['Müşteri imzası', 'Servis sonunda müşteri imzasını aynı kayda ekleyin.'],
                              ['Cihaz geçmişi', 'Tamamlanan servis formlarını asansör kaydından tekrar bulun.'],
                            ] : [
                              ['Yardım talepleri', 'Sorularınızı ve destek taleplerinizi uygulama içinden iletin.'],
                              ['Yanıt takibi', 'Destek ekibinden gelen yanıtları aynı ekranda görün.'],
                              ['Sık kullanılan bilgiler', 'Firma ve ekip yönetimiyle ilgili yardım konularına ulaşın.'],
                              ['Geri bildirim', 'Ürünle ilgili önerilerinizi doğrudan paylaşın.'],
                            ]).map(([title, description]) => (
                              <div key={title} className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
                                <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3">
                                  <CheckCircle className="w-4 h-4" />
                                </div>
                                <h3 className="font-bold text-gray-900 text-sm mb-1">{title}</h3>
                                <p className="text-xs leading-relaxed text-gray-500">{description}</p>
                              </div>
                            ))}
                          </div>
                        )}

                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </motion.div>
            <p className="mt-4 text-center text-xs text-gray-400">Ekran önizlemesinde örnek kayıtlar gösterilmektedir.</p>
          </div>
        </section>

        {/* ASANSÖR FİRMALARININ ÇÖZDÜĞÜ SORUNLAR */}
        <section className="py-12 sm:py-16 md:py-24 bg-white px-4">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-12">
              <span className="bg-amber-100 text-amber-800 px-4 py-1.5 rounded-full font-black tracking-widest uppercase text-[10px] mb-4 inline-block">GÜNLÜK OPERASYONLAR İÇİN</span>
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight mb-4">Fixlog hangi sorunları çözüyor?</h2>
              <p className="text-gray-600 leading-relaxed">Bakım firmalarında sık karşılaşılan takip ve koordinasyon yükünü, asansör odaklı dijital iş akışlarına dönüştürün.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PAIN_POINTS.map((item) => (
                <article key={item.title} className="rounded-3xl border border-gray-200 bg-gray-50 p-6 hover:border-blue-300 hover:bg-blue-50/50 transition-colors">
                  <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center mb-5">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-black text-gray-900 mb-3 leading-snug">{item.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                </article>
              ))}
            </div>
            <div className="mt-10 text-center">
              <button onClick={handleRegister} className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 px-6 py-3.5 text-white font-bold text-sm shadow-lg shadow-blue-600/20 transition-colors">
                Asansör firmanız için ücretsiz deneyin <ArrowRight className="w-4 h-4" />
              </button>
              <p className="mt-3 text-xs text-gray-500">{pricingSummary}</p>
            </div>
          </div>
        </section>

        {/* ÖZELLİKLER */}
        <section id="features" className="relative py-12 sm:py-16 md:py-24 bg-gray-50/50 border-y border-gray-100 overflow-hidden scroll-mt-20">
          
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-100/40 rounded-full blur-3xl mix-blend-multiply pointer-events-none hidden md:block"></div>
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-amber-50/60 rounded-full blur-3xl mix-blend-multiply pointer-events-none hidden md:block"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            
            <div className="text-center mb-8 sm:mb-12 md:mb-20 px-1">
              <span className="bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full font-black tracking-widest uppercase text-[10px] mb-4 inline-block shadow-sm">GÜÇLÜ ALTYAPI</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 mb-5 tracking-tight">
                Asansör bakım ekibinizin ihtiyaç duyduğu araçlar
              </h2>
              <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto px-2 font-medium leading-relaxed">
                Bina ve asansör envanterinden bakım planına, sahadaki servis formundan müşteri onayına kadar iş akışınızı tek yerde birleştirin.
              </p>
            </div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.1 },
                },
              }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
            >
              {FEATURES.map((f, i) => (
                <motion.div
                  key={i}
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  className="group relative bg-white p-5 sm:p-6 rounded-[2rem] border border-gray-200/60 hover:border-blue-300 hover:shadow-2xl hover:shadow-blue-900/10 transition-all duration-500 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                  <div className="absolute bottom-0 left-0 h-1.5 w-0 bg-gradient-to-r from-blue-600 to-amber-500 group-hover:w-full transition-all duration-500"></div>

                  <div className="relative z-10">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-700 text-white flex items-center justify-center mb-6 shadow-lg shadow-blue-600/30 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300">
                      <f.icon className="w-7 h-7" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-black text-gray-900 mb-3 group-hover:text-blue-700 transition-colors duration-300 tracking-tight">
                      {f.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed font-medium">
                      {f.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

          </div>
        </section>

        {/* PAKETLER VE SIKÇA SORULAN SORULAR */}
        <section id="fiyatlandirma" className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-blue-50/60 px-4 py-12 sm:py-14 md:py-20 scroll-mt-20">
          <div className="pointer-events-none absolute -left-24 top-20 h-64 w-64 rounded-full bg-blue-200/30 blur-3xl" />
          <div className="pointer-events-none absolute -right-24 bottom-24 h-72 w-72 rounded-full bg-indigo-200/30 blur-3xl" />
          <div className="relative mx-auto max-w-5xl">
            <div className="mx-auto mb-7 max-w-3xl text-center">
              <span className="mb-3 inline-flex items-center rounded-full border border-blue-100 bg-white/80 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.16em] text-blue-700 shadow-sm">Şeffaf fiyatlandırma</span>
              <h2 className="mb-3 text-2xl font-black tracking-tight text-slate-950 md:text-4xl">{firstTierIsFree ? `İlk ${firstTier.maxElevators} asansör ücretsiz.` : 'Asansör sayınıza göre net fiyat.'}</h2>
              <p className="text-sm leading-relaxed text-slate-600 md:text-base">Asansör sayınıza ve seçtiğiniz fatura dönemine göre güncel fiyatı görüntüleyin. Tüm özellikler ve kullanıcılar dahildir; fiyatlara KDV dahildir.</p>
              {!pricingLoaded && <p className="mt-2 text-xs font-semibold text-blue-700">Güncel tarife yükleniyor...</p>}
            </div>

            <div className="mx-auto mb-6 flex w-fit max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-center text-xs font-bold text-emerald-800 sm:text-sm">
              <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-black uppercase tracking-wide">30 gün</span>
              <span>Tüm paketlerde ücretsiz deneme</span>
              <span className="text-emerald-700">· Kredi kartı gerekmez</span>
              {firstTierIsFree && <span className="w-full text-[11px] font-semibold text-emerald-700">1–{firstTier.maxElevators} asansör paketi deneme sonrasında da ücretsizdir.</span>}
            </div>

            <div className="mb-6 flex flex-col items-center gap-2.5">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500">Fatura dönemi</span>
              <div className="inline-flex rounded-xl border border-slate-200/80 bg-white/90 p-1 shadow-md shadow-slate-200/40 backdrop-blur" role="group" aria-label="Fatura dönemi">
                <button type="button" onClick={() => setBillingInterval('monthly')} aria-pressed={billingInterval === 'monthly'} className={`rounded-lg px-4 py-2.5 text-sm font-bold transition-all ${billingInterval === 'monthly' ? 'bg-slate-950 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'}`}>Aylık</button>
                <button type="button" onClick={() => setBillingInterval('annual')} aria-pressed={billingInterval === 'annual'} className={`rounded-lg px-4 py-2.5 text-sm font-bold transition-all ${billingInterval === 'annual' ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' : 'text-slate-600 hover:bg-slate-100'}`}>Yıllık {hasAnnualSavings && <span className="ml-1 text-[10px] opacity-80">indirimli</span>}</button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {pricingTiers.map((tier) => {
                const pricing = getPlanPrice(tier.minElevators, billingInterval, pricingTiers);
                const isFree = pricing.price === 0;
                return (
                  <article key={tier.id} className={`group relative overflow-hidden rounded-2xl border p-5 transition-all duration-200 hover:-translate-y-0.5 sm:p-6 ${isFree ? 'border-blue-200 bg-gradient-to-br from-blue-50 via-white to-white shadow-md shadow-blue-100/60' : 'border-slate-200/80 bg-white/90 shadow-sm shadow-slate-200/40 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-100/50'}`}>
                    {isFree && <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-blue-100/60" />}
                    <div className="relative flex items-start justify-between gap-4">
                      <div>
                        <p className="mb-2 text-[10px] font-black uppercase tracking-[0.18em] text-slate-400">FixLog paketi</p>
                        <h3 className="text-lg font-black tracking-tight text-slate-950">{tier.minElevators}–{tier.maxElevators} asansör</h3>
                      </div>
                      {isFree ? (
                        <span className="rounded-full bg-blue-600 px-3 py-1.5 text-[10px] font-black uppercase tracking-wide text-white">Ücretsiz</span>
                      ) : billingInterval === 'annual' && pricing.annualSavings !== null && pricing.annualSavings > 0 ? (
                        <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-[10px] font-black text-emerald-700">₺{Number(pricing.annualSavings).toLocaleString('tr-TR')} avantaj</span>
                      ) : null}
                    </div>

                    <div className="relative mt-5">
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-black tracking-tight text-slate-950">₺{Number(pricing.price).toLocaleString('tr-TR')}</span>
                        {!isFree && <span className="text-sm font-semibold text-slate-500">/{billingInterval === 'annual' ? 'yıl' : 'ay'}</span>}
                      </div>
                      <p className="mt-2 text-sm font-semibold text-slate-500">{isFree ? 'Her zaman ücretsiz' : 'KDV dahil'}</p>
                      {billingInterval === 'annual' && !isFree && (
                        <p className="mt-3 inline-flex rounded-lg bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-600">Aylık karşılığı ₺{Number(pricing.monthlyEquivalent).toLocaleString('tr-TR')}</p>
                      )}
                    </div>

                    <div className="mt-5 border-t border-slate-100 pt-4">
                      <p className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-xs font-black text-emerald-700">✓</span>
                        Tüm özellikler ve kullanıcılar dahil
                      </p>
                    </div>
                  </article>
                );
              })}
              <article className="relative flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 p-5 text-white shadow-lg shadow-slate-300/40 sm:p-6">
                <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-blue-500/20 blur-2xl" />
                <div className="relative">
                  <p className="mb-2 text-[10px] font-black uppercase tracking-[0.18em] text-blue-300">Kurumsal çözüm</p>
                  <h3 className="text-lg font-black tracking-tight">500+ asansör</h3>
                  <p className="mt-6 text-2xl font-black tracking-tight">Özel fiyat</p>
                  <p className="mt-2 text-sm text-slate-300">İhtiyacınıza göre teklif hazırlayalım.</p>
                </div>
                <a href="https://wa.me/905457846752?text=500%20ve%20%C3%BCzeri%20asans%C3%B6r%20i%C3%A7in%20fiyat%20teklifi%20almak%20istiyorum." target="_blank" rel="noopener noreferrer" className="relative mt-auto pt-8">
                  <span className="block w-full rounded-xl bg-white px-4 py-3 text-center text-sm font-black text-slate-950 transition hover:bg-blue-50">Özel teklif iste</span>
                </a>
              </article>
            </div>

            <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-md shadow-slate-200/40 backdrop-blur sm:flex-row sm:p-6">
              <div className="text-center sm:text-left">
                <h3 className="text-lg font-black text-slate-950">Hemen başlayın</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{pricingSummary}.</p>
              </div>
              <button type="button" onClick={() => handleRegisterForInterval(billingInterval)} className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-black text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700 sm:w-auto">
                Ücretsiz hesap oluştur <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-4 text-center text-xs text-slate-500">Otomatik tahsilat yapılmaz.</p>

            <div className="mx-auto mt-12 max-w-3xl">
              <h2 className="text-center text-xl font-black text-gray-900 mb-5 md:text-2xl">Sıkça sorulan sorular</h2>
              <div className="space-y-2.5">
                {PRICING_FAQS.map(({ question, answer }) => (
                  <details key={question} className="group rounded-xl border border-gray-200 bg-white p-4">
                    <summary className="cursor-pointer list-none pr-6 text-sm font-black text-gray-900 marker:hidden">{question}</summary>
                    <p className="mt-3 text-sm leading-relaxed text-gray-600">{answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* KAYIT FORMU */}
        <section className="py-16 md:py-24 bg-gray-50 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="bg-gray-900 rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row border border-gray-800 relative">
              <div className="lg:w-1/2 p-8 md:p-14 flex flex-col justify-center relative overflow-hidden z-10">
                <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>
                <h2 className="text-3xl md:text-4xl font-black text-white mb-3 tracking-tight">
                  Hemen Ücretsiz Kurun
                </h2>
                <p className="text-gray-400 mb-8 md:mb-10 text-sm md:text-base font-medium">
                  {pricingSummary}.
                </p>
                <div className="mb-6">
                  <label className="block text-[11px] font-black text-gray-400 mb-2 uppercase tracking-widest">
                    Faaliyet Alanımız
                  </label>
                  <div className="w-full rounded-2xl border-2 border-gray-700 bg-gray-800 px-5 py-4 text-sm font-bold text-white">
                    Asansör Bakım &amp; Montaj
                  </div>
                </div>
                <button
                  onClick={handleRegister}
                  className="w-full bg-blue-600 hover:bg-blue-500 text-white py-4 sm:py-4 rounded-2xl font-black text-base transition-all flex items-center justify-center gap-3 mb-5 hover:shadow-lg hover:shadow-blue-600/30 active:scale-95"
                >
                  <img
                    src="https://www.svgrepo.com/show/475656/google-color.svg"
                    alt="Google"
                    className="w-6 h-6 bg-white rounded-full p-0.5"
                  />
                  Google ile Ücretsiz Dene
                </button>
                <p className="text-center text-[11px] font-bold text-gray-500 uppercase tracking-widest">
                  Sadece Firma Sahibi hesapları içindir.
                </p>
              </div>

              <div className="lg:w-1/2 bg-gray-800 p-8 md:p-14 relative flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-gray-700 z-10">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
                  <h3 className="text-xl font-black text-white flex items-center gap-2">
                    <CheckCircle className="w-6 h-6 text-emerald-400 shrink-0" />{' '}
                    Asansör firmaları Fixlog’u nasıl kullanır?
                  </h3>
                  <div className="flex gap-2">
                    {OPERATION_SCENARIOS.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setIssueIndex(idx)}
                        className={`w-2.5 h-2.5 rounded-full transition-all ${
                          issueIndex === idx
                            ? 'bg-blue-500 w-6'
                            : 'bg-gray-600 hover:bg-gray-500'
                        }`}
                        aria-label={`Sorun ve çözüm ${idx + 1}`}
                      />
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-4">
                  <AnimatePresence mode="popLayout">
                    {visibleIssues.map((r, i) => (
                      <motion.div
                        key={r.name + issueIndex + i}
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className={`bg-gray-900 p-5 sm:p-6 rounded-2xl border border-gray-700 shadow-xl ${
                          i === 2 ? 'hidden sm:block' : 'block'
                        }`}
                      >
                        <p className="text-gray-300 text-sm md:text-base mb-5 font-medium leading-relaxed">
                          {r.text}
                        </p>
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-gray-800 border-2 border-gray-700 text-gray-300 rounded-xl flex items-center justify-center font-black text-sm shrink-0">
                            {r.name.charAt(0)}
                          </div>
                          <div>
                            <div className="text-white font-bold text-sm">
                              {r.name}
                            </div>
                            <div className="text-blue-400 text-[10px] font-black uppercase tracking-widest mt-0.5">
                              {r.role}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </section>
        </main>

<AnimatePresence>
  {isDemoModalOpen && (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[120] flex items-center justify-center bg-gray-900/60 backdrop-blur-sm px-3 py-3 sm:px-4 sm:py-6 overflow-y-auto"
      onClick={() => setIsDemoModalOpen(false)}
    >
      <motion.div
        initial={{ scale: 0.96, opacity: 0, y: 10 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.96, opacity: 0, y: 10 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 shadow-2xl w-full max-w-lg max-h-[calc(100dvh-1.5rem)] overflow-y-auto border border-gray-100 my-auto"
      >
        <div className="flex justify-between items-start mb-2">
          <div>
            <div className="inline-flex items-center gap-2 text-emerald-700 text-xs font-black uppercase tracking-wider mb-2"><Headset className="w-4 h-4" /> WhatsApp üzerinden</div>
            <h3 className="text-2xl font-black text-gray-900 tracking-tight">Canlı demo isteyin</h3>
          </div>
          <button type="button" onClick={() => setIsDemoModalOpen(false)} aria-label="Kapat" className="text-gray-400 hover:text-gray-700 p-2 hover:bg-gray-100 rounded-xl"><X className="w-5 h-5" /></button>
        </div>
        <p className="text-sm text-gray-500 font-medium mb-6">Bilgilerinizi bırakın; demo talebiniz WhatsApp üzerinden bize iletilsin.</p>
        <form onSubmit={handleDemoRequest} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="text-xs font-bold text-gray-600">Ad soyad *
              <input required autoFocus value={demoForm.name} onChange={(e) => setDemoForm({ ...demoForm, name: e.target.value })} className="mt-1.5 w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-3 text-sm text-gray-900 outline-none focus:border-emerald-500 focus:bg-white" placeholder="Adınız Soyadınız" />
            </label>
            <label className="text-xs font-bold text-gray-600">Firma adı *
              <input required value={demoForm.company} onChange={(e) => setDemoForm({ ...demoForm, company: e.target.value })} className="mt-1.5 w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-3 text-sm text-gray-900 outline-none focus:border-emerald-500 focus:bg-white" placeholder="Firma adınız" />
            </label>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="text-xs font-bold text-gray-600">Telefon *
              <input required type="tel" value={demoForm.phone} onChange={(e) => setDemoForm({ ...demoForm, phone: e.target.value })} className="mt-1.5 w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-3 text-sm text-gray-900 outline-none focus:border-emerald-500 focus:bg-white" placeholder="05xx xxx xx xx" />
            </label>
            <label className="text-xs font-bold text-gray-600">Uygun olduğunuz zaman
              <select value={demoForm.time} onChange={(e) => setDemoForm({ ...demoForm, time: e.target.value })} className="mt-1.5 w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-3 text-sm text-gray-900 outline-none focus:border-emerald-500 focus:bg-white">
                <option value="">Fark etmez</option><option>Hafta içi sabah</option><option>Hafta içi öğleden sonra</option><option>Hafta içi akşam</option>
              </select>
            </label>
          </div>
          <label className="block text-xs font-bold text-gray-600">Demo sırasında görmek istediğiniz konu (isteğe bağlı)
            <textarea rows={3} value={demoForm.note} onChange={(e) => setDemoForm({ ...demoForm, note: e.target.value })} className="mt-1.5 w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-3 text-sm text-gray-900 outline-none focus:border-emerald-500 focus:bg-white" placeholder="Örn. bakım planlama, ekip takibi, QR arıza bildirimi" />
          </label>
          <label className="flex items-start gap-3 rounded-xl border border-gray-200 bg-gray-50 p-3 text-xs leading-5 text-gray-600">
            <input type="checkbox" required checked={demoKvkkAccepted} onChange={(e) => setDemoKvkkAccepted(e.target.checked)} className="mt-0.5 h-4 w-4 accent-emerald-600" />
            <span>Ad, firma, telefon ve demo notlarımın demo talebimin karşılanması için işleneceğini kabul ediyorum. <a href="/kvkk" target="_blank" className="font-bold text-blue-700 underline">KVKK Metni</a></span>
          </label>
          <button type="submit" disabled={!demoKvkkAccepted} className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed text-white py-3.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 active:scale-[0.99]">
            WhatsApp’tan demo talep et <ArrowUpRight className="w-4 h-4" />
          </button>
          <p className="text-[11px] text-gray-400 text-center">Devam ettiğinizde WhatsApp açılır; mesajı göndermeden önce gözden geçirip düzenleyebilirsiniz.</p>
        </form>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>

<AnimatePresence>
  {isStaffModalOpen && (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }} 
      className="fixed inset-0 z-[100] flex items-center justify-center bg-gray-900/40 backdrop-blur-sm px-4"
    >
      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }} 
        animate={{ scale: 1, opacity: 1 }} 
        exit={{ scale: 0.95, opacity: 0 }} 
        className="bg-white rounded-[2rem] p-6 md:p-8 shadow-2xl w-full max-w-sm border border-gray-100"
      >
        <div className="flex justify-between items-center mb-5">
          <h3 className="text-xl font-black text-gray-900 tracking-tight flex items-center gap-2">
            <Users className="w-6 h-6 text-blue-600" />
            Personel Girişi
          </h3>
          <button onClick={() => setIsStaffModalOpen(false)} className="text-gray-400 hover:text-gray-700 transition-colors p-1.5 hover:bg-gray-100 rounded-xl">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <p className="text-sm text-gray-500 font-medium mb-6">
          Sisteme giriş yapmak için yöneticinizin size verdiği firma kodunu girin.
        </p>

        <div className="mb-6 relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <ShieldCheck className="h-5 w-5 text-gray-400" />
          </div>
          <input 
            type="text" 
            placeholder="Örn: merkez-asansor" 
            value={staffSlugInput}
            onChange={(e) => setStaffSlugInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && staffSlugInput.trim()) {
                setIsStaffModalOpen(false);
                router.push(`/${staffSlugInput.trim().toLowerCase()}/login`);
              }
            }}
            className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border-2 border-gray-100 rounded-xl outline-none focus:bg-white focus:border-blue-500 text-gray-900 font-bold transition-all placeholder:text-gray-400 placeholder:font-medium"
          />
        </div>

        <button 
          onClick={() => {
            if(staffSlugInput.trim()) {
              setIsStaffModalOpen(false);
              router.push(`/${staffSlugInput.trim().toLowerCase()}/login`);
            }
          }}
          disabled={!staffSlugInput.trim()}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-200 disabled:text-gray-400 text-white py-3.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-md shadow-blue-600/20 active:scale-95"
        >
          Giriş Yap <ArrowRight className="w-4 h-4" />
        </button>
        </motion.div>
    </motion.div>
  )}
</AnimatePresence>

{/* BİLGİ MODALI */}
<AnimatePresence>
  {infoModalContent && (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }} 
      className="fixed inset-0 z-[110] flex items-center justify-center bg-gray-900/60 backdrop-blur-sm px-4"
      onClick={() => {
        closeInfoModal();
        if (window.history.state?.modal === 'infoModal') {
            window.history.back();
        }
      }}
    >
      <motion.div 
        initial={{ scale: 0.95, opacity: 0, y: 10 }} 
        animate={{ scale: 1, opacity: 1, y: 0 }} 
        exit={{ scale: 0.95, opacity: 0, y: 10 }} 
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl p-6 md:p-8 shadow-2xl w-full max-w-lg border border-gray-100 flex flex-col max-h-[80vh]"
      >
        <div className="flex justify-between items-center mb-5 border-b border-gray-100 pb-4 shrink-0">
          <h3 className="text-xl font-black text-gray-900 tracking-tight">
            {infoModalContent.title}
          </h3>
          <button onClick={() => {
            closeInfoModal();
            if (window.history.state?.modal === 'infoModal') {
                window.history.back();
            }
          }} className="text-gray-400 hover:text-gray-900 transition-colors p-2 hover:bg-gray-100 rounded-xl bg-gray-50">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="text-sm text-gray-600 font-medium leading-relaxed overflow-y-auto custom-scrollbar pr-2 whitespace-pre-wrap">
          {infoModalContent.content}
        </div>

        <div className="mt-6 pt-4 border-t border-gray-100 shrink-0">
          <button 
            onClick={() => {
                closeInfoModal();
                if (window.history.state?.modal === 'infoModal') {
                    window.history.back();
                }
            }}
            className="w-full bg-gray-900 hover:bg-gray-800 text-white py-3.5 rounded-xl font-bold text-sm transition-all shadow-md active:scale-95"
          >
            Anladım, Kapat
          </button>
        </div>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>

<footer className="bg-white border-t border-gray-100 py-12 md:py-16 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
            <div className="col-span-1 sm:col-span-2 lg:col-span-2 lg:pr-16">
              <div className="flex items-center gap-2 mb-5">
                <img src="/icons/icon-192x192.png" alt="FixLog Logo" className="w-8 h-8 object-contain" />
                <span translate="no" className="notranslate text-xl font-black text-gray-900 tracking-tight">
                FixLog.co
                </span>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed pr-4 font-medium">
                Asansör bakım firmaları için bakım planlarını, arıza kayıtlarını,
                saha ekiplerini ve müşteri süreçlerini tek platformda yönetin.
              </p>
            </div>
            <div>
              <h4 className="font-black text-gray-900 mb-5 text-sm uppercase tracking-widest">
                Kurumsal
              </h4>
              <ul className="space-y-4 text-sm text-gray-500 font-medium">
                <li onClick={() => openInfoModal('Hakkımızda', `Fixlog.co olarak, saha operasyonlarının zorluklarını ve karmaşasını kökünden çözmek amacıyla yola çıktık. Geleneksel iş takip yöntemlerinin, kağıt kürek işlerinin ve ofis ile saha arasındaki iletişim kopukluklarının işletmelere ne kadar zaman ve maliyet kaybettirdiğini çok iyi biliyoruz. Amacımız, sahadaki ekiplerinizle merkez ofisiniz arasında kesintisiz, akıcı ve akıllı bir köprü kurarak sizi sektörünüzde tartışmasız bir numaraya taşımaktır. Vizyonumuz sadece bir yazılım sunmak değil; işletmenizin kalbine yerleşecek, operasyonlarınızı otonom hale getirecek ve büyümenize ivme kazandıracak stratejik bir iş ortağı olmaktır. Fixlog ile karmaşayı geride bırakın, kontrolü tamamen elinize alın ve geleceğin saha yönetimi standartlarına bugünden adım atın.`)} className="hover:text-blue-600 cursor-pointer transition-colors">Hakkımızda</li>
                <li onClick={() => openInfoModal('Asansör Firmaları İçin', `Fixlog; asansör bakım ve montaj firmalarının bina ve cihaz envanterini, periyodik bakım planlarını, arıza kayıtlarını, saha ekiplerini ve müşteri iletişimini tek yerde yönetmesine yardımcı olur. Asansörlere özel QR kodlarıyla müşteriler doğru cihaz için arıza bildirebilir ve bakım geçmişini görüntüleyebilir. Ekipler mobil iş emirlerini güncelleyebilir, fotoğraf ve imza ekleyebilir. Yönetim tarafında bakım planlama, stok ve satın alma takibi ile teklif onay süreçleri aynı operasyon akışında izlenir.`)} className="hover:text-blue-600 cursor-pointer transition-colors">Asansör Firmaları İçin</li>
                <li><a href="/blog" className="hover:text-blue-600 transition-colors">Blog</a></li>
                <li><a href="/asansor-bakim-programi" className="hover:text-blue-600 transition-colors">Asansör Bakım Programı</a></li>
                <li onClick={() => document.getElementById('fiyatlandirma')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-blue-600 cursor-pointer transition-colors">Fiyatlandırma</li>
                <li onClick={() => openInfoModal('İletişim & Destek', `Saha operasyonlarının 7 gün 24 saat kesintisiz devam etmesi gerektiğinin bilincindeyiz. Bu nedenle Fixlog.co olarak sadece bir hizmet sağlayıcı değil, her an yanınızda olan güvenilir bir destek ekibi olarak konumlanıyoruz. Sisteme adaptasyon sürecinizden günlük kullanımdaki en ufak sorularınıza kadar her adımda size rehberlik etmek için buradayız. Platformumuz üzerinden veya e-posta ve telefon yoluyla bize dilediğiniz an ulaşabilirsiniz. İşletmenizin duraksamaması ve sahadaki ekiplerinizin sorunsuz çalışmaya devam etmesi için uzman ekibimiz, en hızlı ve en etkili çözümleri üretmek üzere arkanızda sağlam bir güç olarak durmaktadır.`)} className="hover:text-blue-600 cursor-pointer transition-colors">İletişim & Destek</li>
              </ul>
            </div>
            <div>
              <h4 className="font-black text-gray-900 mb-5 text-sm uppercase tracking-widest">
                Yasal
              </h4>
              <ul className="space-y-4 text-sm text-gray-500 font-medium">
                <li onClick={() => router.push('/kullanim-kosullari')} className="hover:text-blue-600 cursor-pointer transition-colors">Kullanım Koşulları</li>
                <li onClick={() => router.push('/gizlilik')} className="hover:text-blue-600 cursor-pointer transition-colors">Gizlilik Politikası</li>
                <li onClick={() => router.push('/kvkk')} className="hover:text-blue-600 cursor-pointer transition-colors">KVKK Aydınlatma Metni</li>
                <li onClick={() => openInfoModal('İptal ve İade', `Sunduğumuz teknolojiye ve platformumuzun işletmenize katacağı güce o kadar inanıyoruz ki, sizi zorunlu taahhütlerle veya ağır sözleşmelerle sistemde tutmaya ihtiyaç duymuyoruz. İş süreçlerinizde bir değişiklik olması veya hizmetimizden beklediğiniz verimi alamadığınızı düşünmeniz durumunda, aboneliğinizi dilediğiniz an, hiçbir cezai şart veya gizli kesinti olmadan iptal edebilirsiniz. İptal talebinizi ilettiğinizde, o ayki faturalandırma döngünüzün sonunda hizmetiniz durdurulur ve sonraki aylar için hiçbir ücret yansıtılmaz. Bizim için asıl olan sözleşme maddeleri değil, sağladığımız yüksek memnuniyet ve operasyonel başarı ile kurduğumuz uzun vadeli iş ortaklığıdır.`)} className="hover:text-blue-600 cursor-pointer transition-colors">İptal ve İade</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-100 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-bold text-gray-400">
            <p>© {new Date().getFullYear()} FixLog.co. Tüm hakları saklıdır.</p>
            <div className="flex gap-4">
              <Globe className="w-4 h-4 hover:text-gray-600 cursor-pointer transition-colors" />
              <span>Türkiye / İstanbul</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}


