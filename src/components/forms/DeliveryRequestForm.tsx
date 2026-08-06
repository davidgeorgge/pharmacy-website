import React, { useState } from 'react';
import { Input, Textarea } from '../primitives/Input';
import { Button } from '../primitives/Button';
import { Alert } from '../primitives/Alert';
import { buildWhatsAppUrl } from '../../lib/whatsapp';
import { trackFormSubmission, trackWhatsAppClick } from '../../lib/analytics';
import { MessageCircle, Truck, Send } from 'lucide-react';

export const DeliveryRequestForm: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [items, setItems] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim() || !phone.trim() || !address.trim() || !items.trim()) {
      setError('من فضلك أكمل جميع الحقول المطلوبة لتأكيد التوصيل.');
      return;
    }

    if (!/^01[0125][0-9]{8}$/.test(phone.trim())) {
      setError('من فضلك أدخل رقم هاتف مصري صحيح (مثال: 01286310099).');
      return;
    }

    setIsSubmitting(true);
    trackFormSubmission('delivery_request', {
      fullName,
      phone,
      address,
      items,
    });

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 800);
  };

  const whatsappDeliveryMsg = `طلب توصيل أدوية/منتجات:
- الاسم: ${fullName}
- الهاتف: ${phone}
- عنوان التوصيل بالمحلة: ${address}
- الأصناف المطلوبة: ${items}`;

  const directWhatsAppUrl = buildWhatsAppUrl(whatsappDeliveryMsg);

  if (isSubmitted) {
    return (
      <div className="bg-white p-6 sm:p-8 rounded-xl border border-emerald-200 shadow-sm text-right space-y-4">
        <Alert type="success" title="تم استلام طلب التوصيل بنجاح!">
          سيتواصل معك مندوب الصيدلية لتأكيد التجهيز وتوقيت التوصيل لعنوانك بالمحلة الكبرى.
        </Alert>

        <div className="pt-2 flex flex-col sm:flex-row gap-3">
          <a
            href={directWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick({ source: 'delivery_form_success', message: whatsappDeliveryMsg })}
            className="flex-1"
          >
            <Button
              variant="primary-whatsapp"
              fullWidth
              icon={<MessageCircle className="w-5 h-5" />}
            >
              إرسال عنوان الطلب مباشرة عبر واتساب
            </Button>
          </a>
          <Button
            variant="secondary"
            onClick={() => {
              setIsSubmitted(false);
              setFullName('');
              setPhone('');
              setAddress('');
              setItems('');
            }}
          >
            طلب آخر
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
      <div className="border-b border-slate-100 pb-3 flex items-center gap-3">
        <div className="w-10 h-10 bg-emerald-100 text-emerald-700 rounded-lg flex items-center justify-center shrink-0 font-bold">
          <Truck className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-extrabold text-lg text-slate-900">
            طلب توصيل أدوية للمنزل
          </h3>
          <p className="text-xs text-slate-500">
            توصيل سريع وآمن لجميع مناطق المحلة الكبرى.
          </p>
        </div>
      </div>

      {error && <Alert type="error">{error}</Alert>}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="الاسم الكامل"
          required
          placeholder="مثال: محمد علي"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />
        <Input
          label="رقم الهاتف للتواصل"
          required
          type="tel"
          placeholder="مثال: 01286310099"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </div>

      <Input
        label="عنوان التوصيل التفصيلي بالمحلة الكبرى"
        required
        placeholder="مثال: شارع العباسي القديم - الشارع الجانبي لمول إخوان خليل - شقة 3"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />

      <Textarea
        label="الأصناف أو الأدوية المطلوبة"
        required
        placeholder="اكتب أسماء الأدوية أو المنتجات المطلوبة والكمية"
        value={items}
        onChange={(e) => setItems(e.target.value)}
      />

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
          {isSubmitting ? 'جارٍ إرسال طلب التوصيل...' : 'تأكيد طلب التوصيل'}
        </Button>

        <a
          href={directWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick({ source: 'delivery_form_direct', message: whatsappDeliveryMsg })}
          className="sm:w-auto shrink-0"
        >
          <Button
            type="button"
            variant="primary-whatsapp"
            icon={<MessageCircle className="w-4 h-4" />}
          >
            اطلب عبر واتساب مباشر
          </Button>
        </a>
      </div>
    </form>
  );
};
