import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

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
  otherMemberships: { ar: 'هل لديك عضوية في جمعيات أخرى - حدد', en: 'Other Association Memberships (Optional)' },
};

const nationalities = [
  { ar: 'أردني', en: 'Jordanian' },
  { ar: 'فلسطيني', en: 'Palestinian' },
  { ar: 'سوري', en: 'Syrian' },
  { ar: 'مصري', en: 'Egyptian' },
  { ar: 'لبناني', en: 'Lebanese' },
  { ar: 'عراقي', en: 'Iraqi' },
  { ar: 'سعودي', en: 'Saudi' },
  { ar: 'إماراتي', en: 'Emirati' },
  { ar: 'كويتي', en: 'Kuwaiti' },
  { ar: 'قطري', en: 'Qatari' },
  { ar: 'بحريني', en: 'Bahraini' },
  { ar: 'عماني', en: 'Omani' },
  { ar: 'يمني', en: 'Yemeni' },
  { ar: 'أخرى', en: 'Other' },
];

export default function PersonalInfoForm({ language, formData, onChange }: PersonalInfoFormProps) {
  return (
    <div className="space-y-6" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="space-y-2">
        <Label htmlFor="fullName">
          {language === 'ar' ? labels.fullName.ar : labels.fullName.en}
          <span className="text-destructive ml-1">*</span>
        </Label>
        <Input
          id="fullName"
          value={formData.fullName}
          onChange={(e) => onChange('fullName', e.target.value)}
          data-testid="input-full-name"
          className="h-12"
          required
        />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="nationality">
            {language === 'ar' ? labels.nationality.ar : labels.nationality.en}
            <span className="text-destructive ml-1">*</span>
          </Label>
          <Select
            value={formData.nationality}
            onValueChange={(value) => onChange('nationality', value)}
          >
            <SelectTrigger id="nationality" className="h-12" data-testid="select-nationality">
              <SelectValue placeholder={language === 'ar' ? 'اختر الجنسية' : 'Select Nationality'} />
            </SelectTrigger>
            <SelectContent>
              {nationalities.map((nat) => (
                <SelectItem key={nat.en} value={language === 'ar' ? nat.ar : nat.en}>
                  {language === 'ar' ? nat.ar : nat.en}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="nationalId">
            {language === 'ar' ? labels.nationalId.ar : labels.nationalId.en}
            <span className="text-destructive ml-1">*</span>
          </Label>
          <Input
            id="nationalId"
            value={formData.nationalId}
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, '').slice(0, 10);
              onChange('nationalId', value);
            }}
            data-testid="input-national-id"
            className="h-12"
            placeholder="1234567890"
            maxLength={10}
            required
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="email">
            {language === 'ar' ? labels.email.ar : labels.email.en}
            <span className="text-destructive ml-1">*</span>
          </Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => onChange('email', e.target.value)}
            data-testid="input-email"
            className="h-12"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="mobilePhone">
            {language === 'ar' ? labels.mobilePhone.ar : labels.mobilePhone.en}
            <span className="text-destructive ml-1">*</span>
          </Label>
          <div className="flex gap-2">
            <div className="bg-muted rounded-lg px-3 flex items-center border text-muted-foreground font-medium">
              07
            </div>
            <Input
              id="mobilePhone"
              value={formData.mobilePhone}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, '').slice(0, 8);
                onChange('mobilePhone', value);
              }}
              data-testid="input-mobile-phone"
              className="h-12 flex-1"
              placeholder="12345678"
              maxLength={8}
              required
            />
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="workNature">
          {language === 'ar' ? labels.workNature.ar : labels.workNature.en}
          <span className="text-destructive ml-1">*</span>
        </Label>
        <Input
          id="workNature"
          value={formData.workNature}
          onChange={(e) => onChange('workNature', e.target.value)}
          data-testid="input-work-nature"
          className="h-12"
          required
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
          placeholder={language === 'ar' ? 'اختياري' : 'Optional'}
        />
      </div>
    </div>
  );
}
