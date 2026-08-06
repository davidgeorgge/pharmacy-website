export interface WorkingHoursConfig {
  dailyHoursAr: string;
  dailyHoursEn: string;
  openTimeStr: string;
  closeTimeStr: string;
  workingDaysAr: string;
  holidaysAr: string;
  whatsappNoticeAr: string;
}

export const WORKING_HOURS_DATA: WorkingHoursConfig = {
  dailyHoursAr: 'يوميًا من ١٠ صباحًا حتى ١٢ منتصف الليل',
  dailyHoursEn: 'Daily, 10:00 AM – 12:00 Midnight',
  openTimeStr: '10:00 ص',
  closeTimeStr: '12:00 م',
  workingDaysAr: 'طوال أيام الأسبوع (من السبت إلى الجمعة)',
  holidaysAr: 'مفتوح طوال السنة والأعياد الرسمية',
  whatsappNoticeAr: 'خدمة الواتساب والاستفسارات متاحة طوال ساعات العمل',
};
