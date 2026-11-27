'use client';

import React, { useState } from 'react';
import { CreditCard, CheckCircle, Copy, Check } from 'lucide-react';
import { getPlanPrice } from '@/lib/pricing.mjs';

export default function BillingTab({ data, settingsForm = {}, companySlug = '', handleAction }: any) {
  const [copied, setCopied] = useState(false);
  const iban = 'TR660006200042500006287276';
  const companyName = settingsForm?.companyName || settingsForm?.company_name || data?.companyName || data?.company_name || data?.settings?.company_name || data?.settings?.companyName || 'Firma adı belirtilmedi';
  const companyCode = companySlug || data?.slug || settingsForm?.slug || 'Belirtilmedi';
  const copyIban = async () => {
    try { await navigator.clipboard.writeText(iban); setCopied(true); window.setTimeout(() => setCopied(false), 2000); }
    catch { alert('IBAN kopyalanamadı. Lütfen elle seçip kopyalayın.'); }
  };
  const refCode = settingsForm?.referralCode || settingsForm?.referral_code || data?.referralCode || data?.referral_code || 'BEKLENİYOR...';
  
  const {
    totalElevatorsCount,
    currentUsageBill,
    activeReferrals,
    isExempt,
    finalBill,
    billingInterval,
    subStatus,
    trialEndsAt,
    requiresCustomQuote,
    pendingProrataAmount,
    isFreePlan,
  } = React.useMemo(() => {
    const rawElevators = data?.elevator_count ?? settingsForm?.elevator_count ?? data?.stats?.assets ?? data?.assets?.length ?? 0;
    const elevatorsCount = Math.max(0, Number(rawElevators) || 0);
    const rawExempt = data?.has_masterboss_gift ?? settingsForm?.has_masterboss_gift;
    const exemptStatus = Number(rawExempt) === 1 || String(rawExempt).toLowerCase() === 'true';
    const aReferrals = Number(data?.free_months_balance ?? settingsForm?.free_months_balance ?? 0);
    const interval = data?.billing_interval === 'annual' ? 'annual' : 'monthly';
    const pricing = getPlanPrice(elevatorsCount, interval, data?.pricing_config);
    const isCustom = pricing.id === 'custom';
    const customMonthlyPrice = Number(data?.custom_monthly_price || 0) || null;
    const customAnnualPrice = Number(data?.custom_annual_price || 0) || null;
    const requiresCustom = isCustom && (!customMonthlyPrice || !customAnnualPrice);
    const selectedPrice = isCustom ? interval === 'annual' ? customAnnualPrice : customMonthlyPrice : pricing.price;
    const freePlan = !exemptStatus && !requiresCustom && (elevatorsCount === 0 || Number(selectedPrice || 0) === 0);
    const monthlyEquivalent = Number(isCustom ? customMonthlyPrice : pricing.monthlyEquivalent) || 0;
    const cUsageBill = exemptStatus || elevatorsCount === 0 || requiresCustom ? 0 : Number(selectedPrice || 0);
    const referralDiscount = !exemptStatus && aReferrals > 0 && elevatorsCount > 0
      ? Math.min(cUsageBill, monthlyEquivalent)
      : 0;
    const fBill = exemptStatus ? 0 : Math.max(0, cUsageBill - referralDiscount);
    const sStatus = data?.subscription_status || settingsForm?.subscription_status || 'active';
    const tEndsAt = data?.trial_ends_at || settingsForm?.trial_ends_at;

    return {
      totalElevatorsCount: elevatorsCount,
      currentUsageBill: cUsageBill,
      activeReferrals: aReferrals,
      isExempt: exemptStatus,
      finalBill: fBill,
      billingInterval: interval,
      subStatus: sStatus,
      trialEndsAt: tEndsAt,
      requiresCustomQuote: requiresCustom,
      pendingProrataAmount: Number(data?.pending_prorata_amount || 0),
      isFreePlan: freePlan,
    };
  }, [data, settingsForm]);

  const paymentAmount = pendingProrataAmount > 0 ? pendingProrataAmount : finalBill;
  const pendingBillingInterval = data?.pending_billing_interval || null;
  const updateBillingInterval = async (nextInterval: 'monthly' | 'annual') => {
    const hasCurrentPeriod = subStatus === 'active'
      && Number.isFinite(Date.parse(data?.billing_cycle_anchor || ''))
      && Date.parse(data.billing_cycle_anchor) > Date.now();
    const message = hasCurrentPeriod
      ? `Fatura dönemi mevcut dönem sonunda ${nextInterval === 'annual' ? 'yıllık' : 'aylık'} olarak değişecek. Devam edilsin mi?`
      : `Fatura dönemi ${nextInterval === 'annual' ? 'yıllık' : 'aylık'} olarak seçilecek. Devam edilsin mi?`;
    if (!window.confirm(message)) return;
    await handleAction?.('set-billing-interval', { billingInterval: nextInterval }, null, null);
  };
  const receiptMessage = [
    'Merhaba, banka havalesi/EFT dekontumu iletiyorum.',
    `Firma adı: ${companyName}`,
    `Firma kodu: ${companyCode}`,
    `Asansör adedi: ${totalElevatorsCount}`,
    `Plan: ${billingInterval === 'annual' ? 'Yıllık' : 'Aylık'}`,
    `Ödeme tutarı: ${requiresCustomQuote ? 'Özel fiyat teklifi gerekli' : `${paymentAmount.toLocaleString('tr-TR')} TL (KDV dahil)`}`,
    'Ödemenin kontrol edilerek aboneliğime işlenmesini rica ederim.'
  ].join('\n');

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
        {/* 🚀 YENİ: FATURA VE ABONELİK (İYZİCO ENTEGRASYON ALANI) */}

        <div className="border-t border-slate-200 pt-6"><h4 className="text-sm font-black text-slate-800">Abonelik ve Referans</h4><p className="mt-1 text-xs text-slate-500">Plan durumunuzu ve davet kodu kazanımlarınızı takip edin.</p></div>
        <div className="border-t border-slate-100 pt-6 pb-2">
           <label className="text-[11px] font-black text-blue-600 uppercase tracking-widest mb-3 flex items-center gap-1.5">
              <CreditCard size={16} /> Fatura ve Abonelik Yönetimi
           </label>
           <div className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:gap-5 sm:p-6 lg:grid-cols-[minmax(0,1fr)_260px] lg:items-start">
             <div className="w-full min-w-0 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 sm:p-6">
                <label className="block text-xs font-bold text-emerald-900">Fatura dönemi</label>
                <select value={pendingBillingInterval || billingInterval} onChange={(event) => updateBillingInterval(event.target.value as 'monthly' | 'annual')} className="mt-1 w-full rounded-xl border border-emerald-200 bg-white px-3 py-3 text-sm font-bold text-slate-900 sm:max-w-xs">
                  <option value="monthly">Aylık</option>
                  <option value="annual">Yıllık</option>
                </select>
                {pendingBillingInterval && <p className="mt-1 text-[11px] text-emerald-800">Bir sonraki dönemde {pendingBillingInterval === 'annual' ? 'yıllık' : 'aylık'} plana geçilecek.</p>}
                {requiresCustomQuote ? (
                  <>
                    <h4 className="text-sm font-black text-emerald-900">Özel fiyat teklifi</h4>
                    <p className="mt-1 text-xs text-emerald-800">500 ve üzeri asansör için teklif almak üzere bizimle iletişime geçin.</p>
                    <a href="https://wa.me/905457846752?text=500%20ve%20%C3%BCzeri%20asans%C3%B6r%20i%C3%A7in%20fiyat%20teklifi%20almak%20istiyorum." target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-[#25D366] px-4 py-3 text-sm font-black text-white shadow-sm transition hover:bg-[#1fb85a] sm:w-auto">Teklif iste · WhatsApp</a>
                  </>
                ) : totalElevatorsCount === 0 || isFreePlan ? (
                  <>
                    <h4 className="text-sm font-black text-emerald-900">Ücretsiz kullanım</h4>
                    <p className="mt-1 text-xs text-emerald-800">{totalElevatorsCount === 0 ? 'Asansör ekleyene kadar plan ücreti alınmaz.' : 'Güncel tarifeye göre bu plan ücretsizdir.'}</p>
                  </>
                ) : (
                  <>
                    <h4 className="text-sm font-black text-emerald-900">Banka Havalesi / EFT</h4>
                    <p className="mt-1 text-xs text-emerald-800">Ödeme açıklamasına firma adınızı yazın. Otomatik tahsilat yapılmaz.</p>
                    <div className="mt-3 rounded-xl border border-emerald-100 bg-white px-4 py-3">
                      <span className="block text-[11px] font-bold uppercase tracking-wide text-slate-500">{pendingProrataAmount > 0 ? 'Kalan dönem plan farkı' : `${billingInterval === 'annual' ? 'Yıllık' : 'Aylık'} plan ücreti`}</span>
                      <span className="mt-1 block text-lg font-black text-slate-900">₺{paymentAmount.toLocaleString('tr-TR')} <span className="text-xs font-bold text-slate-500">KDV dahil</span></span>
                    </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-emerald-100 bg-white px-4 py-3"><span className="block text-[11px] font-bold uppercase tracking-wide text-slate-500">Alıcı</span><span className="mt-1 block text-sm font-bold text-slate-900">Doğukan KAYA</span></div>
                  <div className="rounded-xl border border-emerald-100 bg-white px-4 py-3"><span className="block text-[11px] font-bold uppercase tracking-wide text-slate-500">Banka</span><span className="mt-1 block text-sm font-bold text-slate-900">Garanti Bankası</span></div>
                </div>
                <div className="mt-3 rounded-xl border border-emerald-100 bg-white p-3 sm:flex sm:items-center sm:justify-between sm:gap-4 sm:px-4">
                  <div className="min-w-0"><span className="block text-[11px] font-bold uppercase tracking-wide text-slate-500">IBAN</span><span className="mt-1 block break-all font-mono text-sm font-bold tracking-wide text-slate-900 sm:text-base">TR66 0006 2000 4250 0006 2872 76</span></div>
                  <button type="button" onClick={copyIban} className="mt-3 inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-700 sm:mt-0 sm:w-auto">{copied ? <Check size={16} /> : <Copy size={16} />}{copied ? 'IBAN Kopyalandı' : 'IBANı Kopyala'}</button>
                </div>
                <a href={`https://wa.me/905457846752?text=${encodeURIComponent(receiptMessage)}`} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-black text-white shadow-sm transition hover:bg-[#1fb85a] sm:w-auto">Dekont Gönder · WhatsApp</a>
                  </>
                )}
             </div>

             <div className="w-full min-w-0 rounded-2xl border border-blue-200 bg-blue-50/60 p-5 text-center shadow-sm lg:p-4">
                <span className="block text-[10px] uppercase font-black tracking-widest text-slate-400 mb-1">Durum</span>
                
                {isExempt ? (
                    <>
                        <span className="block text-lg font-black mb-1 text-purple-600">VIP (Muaf)</span>
                        <span className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">
                            Ücret: ₺0
                        </span>
                        <span className="block text-[9px] font-black text-purple-600 tracking-widest leading-tight bg-purple-50 py-1.5 px-2 rounded-lg border border-purple-200 shadow-sm">
                            Faturanız FixLog.co tarafından karşılanıyor.
                        </span>
                    </>
                ) : isFreePlan ? (
                    <>
                        <span className="block text-lg font-black mb-1 text-emerald-600">Ücretsiz Plan</span>
                        <span className="block text-[10px] font-bold text-emerald-700 uppercase mb-1.5">
                            {totalElevatorsCount === 0 ? 'Asansör ekleyene kadar' : 'Güncel tarifeye göre'}
                        </span>
                    </>
                ) : subStatus === 'trialing' ? (
                    <>
                        <span className="block text-lg font-black mb-1 text-blue-600">Deneme Sürümü</span>
                        {(() => {
                            if (!trialEndsAt) return <span className="block text-[10px] font-bold text-slate-500 uppercase">Deneme süresince ücretsiz</span>;
                            const today = new Date();
                            const endDate = new Date(trialEndsAt);
                            today.setHours(0, 0, 0, 0);
                            endDate.setHours(0, 0, 0, 0);
                            const diff = Math.ceil((endDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
                            if (diff <= 0) return <span className="block text-[9px] font-black text-rose-500 tracking-widest leading-tight bg-rose-50 py-1.5 px-2 rounded-lg border border-rose-200">Deneme süreniz sona erdi. Ücretli kullanıma geçmek için ödeme onayı gerekir.</span>;
                            return <span className="block text-[9px] font-black text-blue-500 tracking-widest leading-tight bg-blue-50 py-1.5 px-2 rounded-lg border border-blue-200">Kalan süre: {diff} gün.<br/>Deneme bitince devam etmek için ödeme onayı gerekir.</span>;
                        })()}
                    </>
                ) : subStatus === 'past_due' ? (
                  <>
                      <span className="block text-lg font-black mb-1 text-rose-600">Ödeme Bekliyor</span>
                      <span className="block text-[10px] font-bold text-rose-500 uppercase">Erişim Kısıtlandı</span>
                  </>
                ) : subStatus === 'canceled' ? (
                    <>
                        <span className="block text-lg font-black mb-1 text-slate-600">İptal Edildi</span>
                        <span className="block text-[10px] font-bold text-slate-500 uppercase">Hesabınız askıya alındı</span>
                    </>
                ) : (
                    <>
                        <span className="block text-lg font-black mb-1 text-emerald-600">Aktif</span>
                        
                        <span className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">
                            {billingInterval === 'annual' ? 'Yıllık' : 'Aylık'}: ₺{finalBill.toLocaleString('tr-TR')}
                            {activeReferrals > 0 && (
                                <span className="line-through text-slate-400 ml-1">₺{currentUsageBill.toLocaleString('tr-TR')}</span>
                            )}
                        </span>
                        
                        {activeReferrals > 0 ? (
                           <span className="block text-[9px] font-black text-emerald-600 uppercase tracking-widest leading-tight bg-emerald-50 py-1.5 px-2 rounded-lg border border-emerald-200">
                               🎁 Ücretsiz kullanım hakkı<br/>(Kalan: {activeReferrals} ay)
                           </span>
                        ) : (
                           <span className="block text-[9px] font-black text-emerald-600 tracking-widest leading-tight bg-emerald-50 py-1.5 px-2 rounded-lg border border-emerald-200">
                               Ödeme yaptığınız için teşekkürler!
                           </span>
                        )}
                    </>
                )}
             </div>
           </div>
        </div>

        {/* 🚀 YENİ: REFERANS PROGRAMI (TAVSİYE KODU VE KAZANÇLAR) */}
        <div className="border-t border-slate-100 pt-6 pb-2">
           <label className="text-[11px] font-black text-emerald-600 uppercase tracking-widest mb-3 flex items-center gap-1.5">
              <CheckCircle size={16} /> Referans Programı
           </label>
           <div className="bg-emerald-50/50 border border-emerald-200 p-5 rounded-2xl flex flex-col md:flex-row gap-6 items-center md:items-start shadow-sm">
             
             <div className="flex-1 space-y-3 w-full">
                <h4 className="font-black text-emerald-800 text-sm">Tavsiye Et, Kumbaranda Biriksin!</h4>
                <p className="text-xs text-emerald-700/80 font-medium leading-relaxed">
                  Referans kodunuz ile kayıt olan ve ilk ödemesini gerçekleştiren her firma için 1 ay ücretsiz kullanım hakkı kazanırsınız. Sınır yoktur; kayıt olan firma da 1 ay ücretsiz kullanım hakkı kazanır.
                </p>
                <div className="mt-4 flex flex-col sm:flex-row items-center gap-3">
                   <div className="flex bg-white border border-emerald-200 rounded-xl overflow-hidden w-full sm:w-auto shadow-sm">
                      <span className="bg-emerald-100 text-emerald-800 font-bold px-4 py-2 text-xs flex items-center border-r border-emerald-200">Kodunuz</span>
                      <input 
                         type="text" 
                         readOnly 
                         value={refCode} 
                         className="px-4 py-2 font-black text-slate-800 text-sm outline-none bg-transparent w-full sm:w-40 text-center"
                      />
                   </div>
                   <button 
                     disabled={refCode === 'BEKLENİYOR...'}
                     onClick={() => {
                       navigator.clipboard.writeText(refCode);
                       setCopied(true); setTimeout(() => setCopied(false), 1800);
                     }}
                     className="bg-emerald-600 text-white font-bold text-xs px-5 py-2.5 rounded-xl hover:bg-emerald-700 shadow-sm active:scale-95 transition-all w-full sm:w-auto disabled:opacity-50 flex justify-center"
                   >
                     {copied ? 'Kopyalandı' : 'Kodu Kopyala'}
                   </button>
                </div>
             </div>

             <div className="flex-shrink-0 bg-white border border-emerald-200 p-4 rounded-xl w-full md:w-48 text-center shadow-sm">
                <span className="block text-[10px] uppercase font-black tracking-widest text-slate-400 mb-1">Kumbarada Biriken</span>
                <span className="block text-4xl font-black text-emerald-600 mb-1">{activeReferrals}</span>
                <span className="block text-xs font-bold text-slate-600">Ücretsiz Ay</span>
             </div>

           </div>
        </div>

        {/* 🚀 YENİ: ÇALIŞMA GÜNLERİ AYARI (OTOPİLOT İÇİN) */}

    </div>
  );
}
