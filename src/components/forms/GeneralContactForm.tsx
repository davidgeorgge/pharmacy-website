import React, { useState } from 'react';
import { Input, Textarea } from '../primitives/Input';
import { Button } from '../primitives/Button';
import { Alert } from '../primitives/Alert';
import { buildWhatsAppUrl } from '../../lib/whatsapp';
import { MessageCircle, Send } from 'lucide-react';

export const GeneralContactForm: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim() || !phone.trim() || !message.trim()) {
      setError('من فضلك أدخل الاسم، رقم الهاتف، ونشرة الرسالة.');
      return;
    }

    if (!/^01[0125][0-9]{8}$/.test(phone.trim())) {
      setError('من فضلك أدخل رقم هاتف مصري صحيح (مثال: 01286310099).');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 800);
  };

  const whatsappMsg = `رسالة تواصل عامة:
- الاسم: ${fullName}
- الهاتف: ${phone}
- الرسالة: ${message}`;

  const directWhatsAppUrl = buildWhatsAppUrl(whatsappMsg);

  if (isSubmitted) {
    return (
      <div className="bg-white p-6 sm:p-8 rounded-xl border border-emerald-200 shadow-sm text-right space-y-4">
        <Alert type="success" title="شكرًا لتواصلك معنا!">
          تم استلام رسالتك وسيتم الرد عليك فورًا من قبل فريق صيدلية د. مينريت فائق.
        </Alert>

        <div className="pt-2 flex flex-col sm:flex-row gap-3">
          <a
            href={directWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1"
          >
            <Button
              variant="primary-whatsapp"
              fullWidth
              icon={<MessageCircle className="w-5 h-5" />}
            >
              متابعة الرسالة عبر واتساب مباشرة
            </Button>
          </a>
          <Button
            variant="secondary"
            onClick={() => {
              setIsSubmitted(false);
              setFullName('');
              setPhone('');
              setMessage('');
            }}
          >
            كتابة رسالة أخرى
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
          أرسل لنا رسالة مباشرة
        </h3>
        <p className="text-xs text-slate-500 mt-1">
          فريق الصيدلية يسعده الرد على كافة استفساراتكم واقتراحاتكم.
        </p>
      </div>

      {error && <Alert type="error">{error}</Alert>}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="الاسم الكامل"
          required
          placeholder="مثال: سارة أحمد"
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

      <Textarea
        label="رسالتك أو استفسارك"
        required
        placeholder="اكتب استفسارك بالتفصيل..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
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
          {isSubmitting ? 'جارٍ إرسال الرسالة...' : 'إرسال الرسالة'}
        </Button>

        <a
          href={directWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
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
