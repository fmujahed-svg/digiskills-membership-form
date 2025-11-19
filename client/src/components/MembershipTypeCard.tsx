import { Card } from "@/components/ui/card";
import { Check } from "lucide-react";

interface MembershipTypeCardProps {
  type: 'active' | 'supporting';
  selected: boolean;
  onSelect: () => void;
  language: 'ar' | 'en';
}

const content = {
  active: {
    titleAr: 'عضو عامل',
    titleEn: 'Active Member',
    descriptionAr: 'يتمتع العضو العامل بحقوق العضوية الكاملة بما في ذلك حضور اجتماعات الهيئة العامة العادية وغير العادية والتصويت على القرارات المقترحة والتصويت في انتخابات الهيئة الإدارة والاشتراك في لجان الجمعية المختلفة.',
    descriptionEn: 'Active members enjoy full membership rights including attending regular and extraordinary general assembly meetings, voting on proposed decisions, voting in board elections, and participating in various association committees.',
    registrationAr: 'رسم الانتساب (تُدفع مرة واحدة فقط): 50 دينار أردني',
    registrationEn: 'Registration Fee (one-time): 50 JOD',
    annualAr: 'الاشتراك السنوي: 50 دينار أردني',
    annualEn: 'Annual Subscription: 50 JOD',
  },
  supporting: {
    titleAr: 'عضو مؤازر',
    titleEn: 'Supporting Member',
    descriptionAr: 'لا تنطبق على العضو المؤازر شروط العضو العامل، ولكنه يرغب بالمشاركة في تحقيق أهداف الجمعية ومؤازرتها.',
    descriptionEn: 'Supporting members do not have active member conditions, but wish to participate in achieving the association\'s goals and supporting it.',
    registrationAr: 'رسم الانتساب (تُدفع مرة واحدة فقط): 20 دينار أردني',
    registrationEn: 'Registration Fee (one-time): 20 JOD',
    annualAr: 'الاشتراك السنوي: 20 دينار أردني',
    annualEn: 'Annual Subscription: 20 JOD',
  },
};

export default function MembershipTypeCard({ 
  type, 
  selected, 
  onSelect, 
  language 
}: MembershipTypeCardProps) {
  const data = content[type];
  
  return (
    <Card
      onClick={onSelect}
      className={`p-6 cursor-pointer transition-all hover-elevate ${
        selected ? 'border-2 border-primary bg-accent/20' : 'border-2 border-transparent'
      }`}
      data-testid={`card-membership-${type}`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-1 ${
            selected ? 'border-primary bg-primary' : 'border-input'
          }`}
        >
          {selected && <Check className="w-3 h-3 text-white" />}
        </div>
        <div className="flex-1 space-y-3" dir={language === 'ar' ? 'rtl' : 'ltr'}>
          <h3 className="text-xl font-semibold text-navy">
            {language === 'ar' ? data.titleAr : data.titleEn}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {language === 'ar' ? data.descriptionAr : data.descriptionEn}
          </p>
          <div className="pt-3 border-t space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-foreground">
                {language === 'ar' ? data.registrationAr : data.registrationEn}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-foreground">
                {language === 'ar' ? data.annualAr : data.annualEn}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
