
import React, { useState } from 'react';
import { Calendar, Clock, UserCheck, MessageSquare, CreditCard, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { BookingSlot } from '../types';

const MOCK_SLOTS: BookingSlot[] = [
  { id: '1', date: '2026-05-20', time: '10:00', type: 'CONSULTATION', available: true },
  { id: '2', date: '2026-05-20', time: '14:00', type: 'WORKSHOP', available: true },
  { id: '3', date: '2026-05-21', time: '11:30', type: 'CONSULTATION', available: false },
  { id: '4', date: '2026-05-22', time: '16:00', type: 'LECTURE', available: true },
];

const bookingTranslations = {
  ar: { badge: 'الخدمات الاستشارية والأكاديمية', title: 'احجز جلستك الفكرية', subtitle: 'تواصل مباشر مع الباحثة رجاء شعباني للنقاش حول الأبحاث السوسيولوجية، النقد الأدبي، أو ورش العمل التخصصية.', available: 'متاح', booked: 'محجوز', consultation: 'استشارة بحثية خاصة', workshop: 'ورشة عمل نقدية', lecture: 'محاضرة عامة', dates: 'المواعيد المتاحة - مايو 2026', summary: 'ملخص الحجز', serviceType: 'نوع الخدمة', serviceVal: 'استشارة بحثية خاصة (60 دقيقة)', dateLabel: 'الموعد المحدد', dateVal: '20 مايو 2026 - الساعة 10:00 صباحاً', note: '* سيتم إرسال رابط الجلسة عبر بريدك الإلكتروني المسجل فور تأكيد الدفع. الجلسة تتم عبر تقنية Hologram Live 2026.', pay: 'الانتقال للدفع الآمن', selectPrompt: 'يرجى اختيار موعد من القائمة الجانبية لبدء عملية الحجز.' },
  en: { badge: 'Consulting & Academic Services', title: 'Book Your Session', subtitle: 'Connect directly with researcher Raja Chaabani to discuss sociological research, literary criticism, or specialized workshops.', available: 'Available', booked: 'Booked', consultation: 'Private Research Consultation', workshop: 'Critical Workshop', lecture: 'Public Lecture', dates: 'Available Dates - May 2026', summary: 'Booking Summary', serviceType: 'Service Type', serviceVal: 'Private Research Consultation (60 min)', dateLabel: 'Selected Date', dateVal: 'May 20, 2026 - 10:00 AM', note: '* A session link will be sent to your registered email upon payment confirmation. The session uses Hologram Live 2026 technology.', pay: 'Proceed to Secure Payment', selectPrompt: 'Please select a date from the side list to start booking.' },
  fr: { badge: 'Services de Conseil & Académiques', title: 'Réservez Votre Session', subtitle: 'Contactez directement la chercheuse Raja Chaabani pour discuter de recherches sociologiques, de critique littéraire ou d\'ateliers spécialisés.', available: 'Disponible', booked: 'Réservé', consultation: 'Consultation de Recherche Privée', workshop: 'Atelier Critique', lecture: 'Conférence Publique', dates: 'Dates Disponibles - Mai 2026', summary: 'Résumé de Réservation', serviceType: 'Type de Service', serviceVal: 'Consultation de Recherche Privée (60 min)', dateLabel: 'Date Sélectionnée', dateVal: '20 Mai 2026 - 10h00', note: '* Un lien de session sera envoyé à votre email enregistré dès confirmation du paiement.', pay: 'Paiement Sécurisé', selectPrompt: 'Veuillez sélectionner une date dans la liste pour commencer la réservation.' },
};

interface BookingSectionProps {
  language?: 'ar' | 'en' | 'fr';
}

const BookingSection: React.FC<BookingSectionProps> = ({ language = 'ar' }) => {
  const t = bookingTranslations[language];
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [step, setStep] = useState(1);

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16 space-y-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-500 text-[10px] font-black uppercase tracking-[0.3em]"
        >
          <Sparkles size={12} />
          {t.badge}
        </motion.div>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white"
        >
          {t.title}
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-slate-600 dark:text-gray-400 max-w-2xl mx-auto text-lg font-light leading-relaxed"
        >
          {t.subtitle}
        </motion.p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 space-y-8"
        >
          <div className="bg-white dark:bg-white/5 rounded-[2.5rem] p-10 border border-slate-200 dark:border-white/10 shadow-xl dark:shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-600 to-transparent opacity-30"></div>
             
             <div className="flex items-center gap-4 mb-10">
               <div className="w-12 h-12 bg-amber-100 dark:bg-amber-500/20 rounded-2xl flex items-center justify-center text-amber-600 dark:text-amber-500">
                 <Calendar size={24} />
               </div>
               <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{t.dates}</h3>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               {MOCK_SLOTS.map((slot) => (
                 <button
                   key={slot.id}
                   disabled={!slot.available}
                   onClick={() => setSelectedSlot(slot.id)}
                   className={`p-6 rounded-2xl border transition-all text-right flex flex-col gap-3 relative overflow-hidden group ${
                     selectedSlot === slot.id 
                       ? 'bg-amber-600 border-amber-600 dark:border-amber-400 text-white shadow-lg' 
                       : slot.available 
                         ? 'bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-600 dark:text-gray-400 hover:border-amber-500/50 hover:bg-slate-100 dark:hover:bg-white/10' 
                         : 'bg-slate-100 dark:bg-white/5 border-slate-200 dark:border-white/5 opacity-40 cursor-not-allowed'
                   }`}
                 >
                   <div className="flex justify-between items-center">
                     <span className={`px-2 py-1 rounded text-[9px] font-black uppercase ${slot.available ? 'bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-400' : 'bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400'}`}>
                       {slot.available ? t.available : t.booked}
                     </span>
                     <div className="flex items-center gap-2 text-xs font-bold">
                       <Clock size={14} />
                       {slot.time}
                     </div>
                   </div>
                   <div className="text-lg font-bold">
                     {slot.type === 'CONSULTATION' ? t.consultation : slot.type === 'WORKSHOP' ? t.workshop : t.lecture}
                   </div>
                   <div className="text-[10px] opacity-60 font-black uppercase tracking-widest">{slot.date}</div>
                   
                   {selectedSlot === slot.id && (
                     <CheckCircle2 size={40} className="absolute -bottom-2 -left-2 opacity-20" />
                   )}
                 </button>
               ))}
             </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="space-y-8"
        >
          <div className="bg-white dark:bg-white/5 rounded-[2.5rem] p-8 border border-slate-200 dark:border-white/10 shadow-xl dark:shadow-2xl space-y-8 sticky top-32">
             <h3 className="text-xl font-bold text-amber-600 dark:text-amber-500 border-b border-slate-200 dark:border-white/10 pb-4">{t.summary}</h3>
             
             {selectedSlot ? (
               <div className="space-y-6">
                 <div className="flex flex-col gap-2">
                   <label className="text-[10px] font-black text-slate-500 dark:text-gray-500 uppercase tracking-widest">{t.serviceType}</label>
                   <p className="text-slate-900 dark:text-white font-bold">{t.serviceVal}</p>
                 </div>
                 <div className="flex flex-col gap-2">
                   <label className="text-[10px] font-black text-slate-500 dark:text-gray-500 uppercase tracking-widest">{t.dateLabel}</label>
                   <p className="text-slate-900 dark:text-white font-bold">{t.dateVal}</p>
                 </div>
                 <div className="p-4 bg-amber-50 dark:bg-amber-500/10 rounded-xl border border-amber-200 dark:border-amber-500/20">
                   <p className="text-xs text-amber-700 dark:text-amber-500/80 leading-relaxed">
                     {t.note}
                   </p>
                 </div>
                 <button className="w-full py-5 bg-amber-600 hover:bg-amber-700 dark:hover:bg-amber-500 text-white rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] transition-all shadow-xl shadow-amber-900/40 flex items-center justify-center gap-3 group">
                   <CreditCard size={18} />
                   {t.pay}
                 </button>
               </div>
             ) : (
               <div className="text-center py-12 space-y-4">
                 <UserCheck size={48} className="mx-auto text-slate-300 dark:text-gray-700" />
                 <p className="text-slate-500 dark:text-gray-500 text-sm">{t.selectPrompt}</p>
               </div>
             )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BookingSection;
