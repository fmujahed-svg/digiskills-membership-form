import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface PersonalInfoFormProps {
  language: 'ar' | 'en';
  formData: {
    fullName: string;
    nationality: string;
    nationalId: string;
    email: string;
    mobilePhone: string;
    workNature: string;
    otherMemberships: string;
  };
  onChange: (field: string, value: string) => void;
}

const labels = {
  fullName: { ar: 'الاسم الكامل', en: 'Full Name' },
  nationality: { ar: 'الجنسية', en: 'Nationality' },
  nationalId: { ar: 'الرقم الوطني', en: 'National ID Number' },
  email: { ar: 'البريد الإلكتروني', en: 'Email' },
  mobilePhone: { ar: 'رقم الهاتف الخلوي', en: 'Mobile Phone' },
  workNature: { ar: 'طبيعة ومكان العمل', en: 'Nature and Place of Work' },
  otherMemberships: { ar: 'هل لديك عضوية في جمعيات أخرى - حدد', en: 'Other Association Memberships' },
};

export default function PersonalInfoForm({ language, formData, onChange }: PersonalInfoFormProps) {
  return (
    <div className="space-y-6" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="space-y-2">
        <Label htmlFor="fullName">
          {language === 'ar' ? labels.fullName.ar : labels.fullName.en}
        </Label>
        <Input
          id="fullName"
          value={formData.fullName}
          onChange={(e) => onChange('fullName', e.target.value)}
          data-testid="input-full-name"
          className="h-12"
        />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="nationality">
            {language === 'ar' ? labels.nationality.ar : labels.nationality.en}
          </Label>
          <Input
            id="nationality"
            value={formData.nationality}
            onChange={(e) => onChange('nationality', e.target.value)}
            data-testid="input-nationality"
            className="h-12"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="nationalId">
            {language === 'ar' ? labels.nationalId.ar : labels.nationalId.en}
          </Label>
          <Input
            id="nationalId"
            value={formData.nationalId}
            onChange={(e) => onChange('nationalId', e.target.value)}
            data-testid="input-national-id"
            className="h-12"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="email">
            {language === 'ar' ? labels.email.ar : labels.email.en}
          </Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => onChange('email', e.target.value)}
            data-testid="input-email"
            className="h-12"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="mobilePhone">
            {language === 'ar' ? labels.mobilePhone.ar : labels.mobilePhone.en}
          </Label>
          <Input
            id="mobilePhone"
            type="tel"
            value={formData.mobilePhone}
            onChange={(e) => onChange('mobilePhone', e.target.value)}
            data-testid="input-mobile-phone"
            className="h-12"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="workNature">
          {language === 'ar' ? labels.workNature.ar : labels.workNature.en}
        </Label>
        <Input
          id="workNature"
          value={formData.workNature}
          onChange={(e) => onChange('workNature', e.target.value)}
          data-testid="input-work-nature"
          className="h-12"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="otherMemberships">
          {language === 'ar' ? labels.otherMemberships.ar : labels.otherMemberships.en}
        </Label>
        <Textarea
          id="otherMemberships"
          value={formData.otherMemberships}
          onChange={(e) => onChange('otherMemberships', e.target.value)}
          data-testid="input-other-memberships"
          rows={3}
        />
      </div>
    </div>
  );
}
