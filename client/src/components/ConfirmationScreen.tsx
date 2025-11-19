import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Download, Mail } from "lucide-react";

interface ConfirmationScreenProps {
  language: 'ar' | 'en';
  referenceNumber: string;
  onDownload?: () => void;
}

export default function ConfirmationScreen({ language, referenceNumber, onDownload }: ConfirmationScreenProps) {
  const isRTL = language === 'ar';

  return (
    <div className="max-w-2xl mx-auto py-12 px-4" dir={isRTL ? 'rtl' : 'ltr'}>
      <Card className="p-8 text-center">
        <div className="flex justify-center mb-6">
          <CheckCircle className="w-20 h-20 text-green-500" />
        </div>
        
        <h2 className="text-3xl font-bold text-navy mb-4">
          {language === 'ar' ? 'تم تقديم الطلب بنجاح!' : 'Application Submitted Successfully!'}
        </h2>
        
        <p className="text-muted-foreground mb-8">
          {language === 'ar' 
            ? 'شكراً لك على اهتمامك بالانضمام لجمعية المهارات الرقمية' 
            : 'Thank you for your interest in joining Digiskills Association'}
        </p>

        <div className="bg-accent/20 rounded-lg p-6 mb-8">
          <p className="text-sm text-muted-foreground mb-2">
            {language === 'ar' ? 'رقم المرجع' : 'Reference Number'}
          </p>
          <p className="text-3xl font-bold text-primary" data-testid="text-reference-number">
            {referenceNumber}
          </p>
        </div>

        <div className="space-y-4 text-right mb-8" dir={isRTL ? 'rtl' : 'ltr'}>
          <h3 className="font-semibold text-navy text-lg">
            {language === 'ar' ? 'الخطوات التالية:' : 'Next Steps:'}
          </h3>
          <ul className="space-y-2 text-sm text-foreground">
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">1.</span>
              <span>
                {language === 'ar' 
                  ? 'سيتم دراسة طلب الانتساب الخاص بك من قبل مجلس إدارة الجمعية'
                  : 'Your application will be reviewed by the association\'s board of directors'}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">2.</span>
              <span>
                {language === 'ar' 
                  ? 'سيتم الحصول على الموافقات اللازمة من قبل الجهات الرسمية ذات العلاقة'
                  : 'Necessary approvals will be obtained from relevant official authorities'}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">3.</span>
              <span>
                {language === 'ar' 
                  ? 'يتم دفع رسوم الانتساب والاشتراك السنوي بعد صدور الموافقة وتبليغك بها'
                  : 'Registration and annual fees are payable after approval and notification'}
              </span>
            </li>
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          {onDownload && (
            <Button
              variant="outline"
              onClick={onDownload}
              data-testid="button-download"
              className="gap-2"
            >
              <Download className="w-4 h-4" />
              {language === 'ar' ? 'تحميل نسخة PDF' : 'Download PDF'}
            </Button>
          )}
        </div>

        <div className="mt-8 pt-6 border-t">
          <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
            <Mail className="w-4 h-4" />
            {language === 'ar' 
              ? 'في حال وجود أي استفسارات، الرجاء التواصل من خلال: ' 
              : 'For any inquiries, please contact: '}
            <a href="mailto:bdmanager@digiskills.jo" className="text-primary hover:underline">
              bdmanager@digiskills.jo
            </a>
          </p>
        </div>
      </Card>
    </div>
  );
}
