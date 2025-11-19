import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Edit2, FileText } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

interface ReviewSummaryProps {
  language: 'ar' | 'en';
  data: {
    membershipType: 'active' | 'supporting';
    fullName: string;
    nationality: string;
    nationalId: string;
    email: string;
    mobilePhone: string;
    workNature: string;
    hasOtherMemberships: string;
    otherMemberships: string;
    experienceAreas: string[];
    experienceOther: string;
    civilIdFile: File | null;
    signature: string | null;
  };
  agreed: boolean;
  onAgreedChange: (agreed: boolean) => void;
  onEdit: (step: number) => void;
}

const experienceLabels: { [key: string]: { ar: string; en: string } } = {
  'digital-skills': { ar: 'تطوير المهارات الرقمية', en: 'Digital Skills Development' },
  'it-digital': { ar: 'تكنولوجيا المعلومات والتحول الرقمي', en: 'IT & Digital Transformation' },
  'employment': { ar: 'التوظيف / التدريب', en: 'Employment / Training' },
  'other': { ar: 'أخرى', en: 'Other' },
};

export default function ReviewSummary({ language, data, agreed, onAgreedChange, onEdit }: ReviewSummaryProps) {
  const isRTL = language === 'ar';

  return (
    <div className="space-y-6" dir={isRTL ? 'rtl' : 'ltr'}>
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-navy">
            {language === 'ar' ? 'نوع العضوية' : 'Membership Type'}
          </h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(1)}
            data-testid="button-edit-membership"
          >
            <Edit2 className="w-4 h-4" />
          </Button>
        </div>
        <p className="text-foreground">
          {data.membershipType === 'active' 
            ? (language === 'ar' ? 'عضو عامل' : 'Active Member')
            : (language === 'ar' ? 'عضو مؤازر' : 'Supporting Member')}
        </p>
      </Card>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-navy">
            {language === 'ar' ? 'المعلومات الشخصية' : 'Personal Information'}
          </h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(2)}
            data-testid="button-edit-personal"
          >
            <Edit2 className="w-4 h-4" />
          </Button>
        </div>
        <dl className="space-y-3">
          <div>
            <dt className="text-sm text-muted-foreground">
              {language === 'ar' ? 'الاسم الكامل' : 'Full Name'}
            </dt>
            <dd className="text-foreground">{data.fullName || '-'}</dd>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <dt className="text-sm text-muted-foreground">
                {language === 'ar' ? 'الجنسية' : 'Nationality'}
              </dt>
              <dd className="text-foreground">{data.nationality || '-'}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">
                {language === 'ar' ? 'الرقم الوطني' : 'National ID'}
              </dt>
              <dd className="text-foreground">{data.nationalId || '-'}</dd>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <dt className="text-sm text-muted-foreground">
                {language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
              </dt>
              <dd className="text-foreground">{data.email || '-'}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">
                {language === 'ar' ? 'رقم الهاتف' : 'Phone'}
              </dt>
              <dd className="text-foreground" dir="ltr">{data.mobilePhone ? `07${data.mobilePhone}` : '-'}</dd>
            </div>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">
              {language === 'ar' ? 'طبيعة ومكان العمل' : 'Work Nature'}
            </dt>
            <dd className="text-foreground">{data.workNature || '-'}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">
              {language === 'ar' ? 'عضوية في جمعيات أخرى' : 'Other Association Memberships'}
            </dt>
            <dd className="text-foreground">
              {data.hasOtherMemberships === 'yes' 
                ? (language === 'ar' ? `نعم - ${data.otherMemberships}` : `Yes - ${data.otherMemberships}`)
                : (language === 'ar' ? 'لا' : 'No')}
            </dd>
          </div>
        </dl>
      </Card>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-navy">
            {language === 'ar' ? 'مجالات الخبرة' : 'Experience Areas'}
          </h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(3)}
            data-testid="button-edit-experience"
          >
            <Edit2 className="w-4 h-4" />
          </Button>
        </div>
        <ul className="list-disc list-inside space-y-1">
          {data.experienceAreas.map((area) => (
            <li key={area} className="text-foreground">
              {language === 'ar' ? experienceLabels[area]?.ar : experienceLabels[area]?.en}
              {area === 'other' && data.experienceOther && `: ${data.experienceOther}`}
            </li>
          ))}
        </ul>
      </Card>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-navy">
            {language === 'ar' ? 'المستندات والتوقيع' : 'Documents & Signature'}
          </h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(4)}
            data-testid="button-edit-documents"
          >
            <Edit2 className="w-4 h-4" />
          </Button>
        </div>
        <div className="space-y-4">
          {data.civilIdFile && (
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              <span className="text-sm text-foreground">{data.civilIdFile.name}</span>
            </div>
          )}
          {data.signature && (
            <div>
              <p className="text-sm text-muted-foreground mb-2">
                {language === 'ar' ? 'التوقيع' : 'Signature'}
              </p>
              <img src={data.signature} alt="Signature" className="border rounded-lg max-w-xs" />
            </div>
          )}
        </div>
      </Card>

      <Card className="p-6 bg-accent/20">
        <div className="flex items-start gap-3">
          <Checkbox
            id="agreement"
            checked={agreed}
            onCheckedChange={(checked) => onAgreedChange(checked as boolean)}
            data-testid="checkbox-agreement"
          />
          <Label htmlFor="agreement" className="text-sm leading-relaxed cursor-pointer">
            {language === 'ar' 
              ? 'أتعهد بأن جميع البيانات الواردة في هذا الطلب صحيحة، وألتزم بإبلاغ الجمعية بأي تغيير يطرأ على هذه المعلومات. كما أوافق خطياً على النظام الأساسي للجمعية وشروط العضوية.'
              : 'I certify that all information provided in this application is accurate, and I commit to informing the association of any changes to this information. I also agree in writing to the association\'s bylaws and membership conditions.'}
          </Label>
        </div>
      </Card>
    </div>
  );
}
