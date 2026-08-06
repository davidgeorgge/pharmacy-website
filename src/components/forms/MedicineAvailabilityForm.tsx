import React, { useState } from 'react';
import { Input, Textarea } from '../primitives/Input';
import { Button } from '../primitives/Button';
import { Alert } from '../primitives/Alert';
import { buildWhatsAppUrl } from '../../lib/whatsapp';
import { trackFormSubmission, trackWhatsAppClick } from '../../lib/analytics';
import { MessageCircle, Send, CheckCircle2 } from 'lucide-react';

export const MedicineAvailabilityForm: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [medicineName, setMedicineName] = useState('');
  const [notes, setNotes] = useState('');
  const [contactMethod, setContactMethod] = useState<'whatsapp' | 'call'>('whatsapp');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim() || !phone.trim() || !medicineName.trim()) {
      setError('من فضلك أكمل جميع الحقول المطلوبة (الاسم، رقم الهاتف، اسم الدواء).');
      return;
    }

    if (!/^01[0125][0-9]{8}$/.test(phone.trim())) {
      setError('من فضلك أدخل رقم هاتف مصري صحيح (مثال: 01286310099).');
      return;
    }

    setIsSubmitting(true);

    trackFormSubmission('medicine_availability', {
      fullName,
      phone,
      medicineName,
      contactMethod,
    });

    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 800);
  };

  const whatsappFormattedMsg = `طلب استفسار عن دواء:
- الاسم: ${fullName}
- الهاتف: ${phone}
- اسم الدواء: ${medicineName}
- ملاحظات: ${notes || 'لا يوجد'}
- طريقة التواصل المفضلة: ${contactMethod === 'whatsapp' ? 'واتساب' : 'اتصال هاتفي'}`;

  const directWhatsAppUrl = buildWhatsAppUrl(whatsappFormattedMsg);

  if (isSubmitted) {
    return (
      <div className="bg-white p-6 sm:p-8 rounded-xl border border-emerald-200 shadow-sm text-right space-y-4">
        <Alert type="success" title="تم استلام طلبك بنجاح!">
          سيتواصل معك صيدلي من صيدلية د. مينريت فائق في أقرب وقت لتأكيد توفر الدواء وميعاد الاستلام أو التوصيل.
        </Alert>

        <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 text-xs space-y-2 text-slate-700">
          <div className="font-bold text-slate-900 border-b pb-2">ملخص الطلب:</div>
          <div>👤 الاسم: {fullName}</div>
          <div>📞 رقم الهاتف: {phone}</div>
          <div>💊 الدواء المطلوب: {medicineName}</div>
          {notes && <div>📝 ملاحظات: {notes}</div>}
        </div>

        <div className="pt-2 flex flex-col sm:flex-row gap-3">
          <a
            href={directWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick({ source: 'medicine_availability_form_success', message: whatsappFormattedMsg })}
            className="flex-1"
          >
            <Button
              variant="primary-whatsapp"
              fullWidth
              icon={<MessageCircle className="w-5 h-5" />}
            >
              إرسال التفاصيل مباشرة عبر واتساب الآن
            </Button>
          </a>
          <Button
            variant="secondary"
            onClick={() => {
              setIsSubmitted(false);
              setFullName('');
              setPhone('');
              setMedicineName('');
              setNotes('');
            }}
          >
            إرسال طلب جديد
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 sm:p-8 rounded-xl border border-slate-200 shadow-xs space-y-5 text-right"
    >
      <div className="border-b border-slate-100 pb-3">
        <h3 className="font-extrabold text-lg text-slate-900">
          استفسار عن توفر دواء
        </h3>
        <p className="text-xs text-slate-500 mt-1">
          اكتب تفاصيل الدواء وسنرد عليك بالتوفر والسعر خلال دقائق.
        </p>
      </div>

      {error && <Alert type="error">{error}</Alert>}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="الاسم الكامل"
          required
          placeholder="مثال: أحمد محمد"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />
        <Input
          label="رقم الهاتف"
          required
          type="tel"
          placeholder="مثال: 01286310099"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </div>

      <Input
        label="اسم الدواء أو المادة الفعالة"
        required
        placeholder="اكتب اسم الدواء كما هو مدون على العبوة"
        value={medicineName}
        onChange={(e) => setMedicineName(e.target.value)}
      />

      <Textarea
        label="ملاحظات إضافية (التركيز أو الجرعة أو الكمية)"
        placeholder="مثال: تركيز 500 ملجم - علبتين - أو أرفق أي تفاصيل تهمك"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />

      {/* Preferred Contact Method */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-700 block">
          طريقة التواصل المفضلة:
        </label>
        <div className="flex items-center gap-6 text-xs font-medium">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="contactMethod"
              value="whatsapp"
              checked={contactMethod === 'whatsapp'}
              onChange={() => setContactMethod('whatsapp')}
              className="accent-[#0A6EBD]"
            />
            <span>واتساب (تأكيد سريع)</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="contactMethod"
              value="call"
              checked={contactMethod === 'call'}
              onChange={() => setContactMethod('call')}
              className="accent-[#0A6EBD]"
            />
            <span>اتصال هاتفي</span>
          </label>
        </div>
      </div>

      <div className="pt-2 flex flex-col sm:flex-row gap-3">
        <Button
          type="submit"
          variant="primary-blue"
          fullWidth
          disabled={isSubmitting}
          icon={
            isSubmitting ? (
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            ) : (
              <Send className="w-4 h-4" />
            )
          }
        >
          {isSubmitting ? 'جارٍ إرسال الطلب...' : 'إرسال طلب الاستفسار'}
        </Button>

        <a
          href={directWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick({ source: 'medicine_availability_form_direct', message: whatsappFormattedMsg })}
          className="sm:w-auto shrink-0"
        >
          <Button
            type="button"
            variant="primary-whatsapp"
            icon={<MessageCircle className="w-4 h-4" />}
          >
            تواصل عبر واتساب فورًا
          </Button>
        </a>
      </div>
    </form>
  );
};
