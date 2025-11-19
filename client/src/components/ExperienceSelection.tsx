import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface ExperienceSelectionProps {
  language: 'ar' | 'en';
  selectedAreas: string[];
  otherText: string;
  onToggleArea: (area: string) => void;
  onOtherTextChange: (text: string) => void;
}

const experienceAreas = [
  { id: 'digital-skills', labelAr: 'تطوير المهارات الرقمية', labelEn: 'Digital Skills Development' },
  { id: 'it-digital', labelAr: 'تكنولوجيا المعلومات والتحول الرقمي', labelEn: 'IT & Digital Transformation' },
  { id: 'employment', labelAr: 'التوظيف / التدريب', labelEn: 'Employment / Training' },
  { id: 'other', labelAr: 'أخرى', labelEn: 'Other' },
];

export default function ExperienceSelection({
  language,
  selectedAreas,
  otherText,
  onToggleArea,
  onOtherTextChange,
}: ExperienceSelectionProps) {
  return (
    <div className="space-y-6" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div>
        <h3 className="text-lg font-semibold text-navy mb-4">
          {language === 'ar' 
            ? 'هل لديك خبرة في مجال عمل الجمعية والعمل المرتكز على المهارات الرقمية:' 
            : 'Do you have experience in the association\'s field of work and digital skills-focused work:'}
          <span className="text-destructive ml-1">*</span>
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          {experienceAreas.map((area) => (
            <div key={area.id} className="flex items-center gap-3">
              <Checkbox
                id={area.id}
                checked={selectedAreas.includes(area.id)}
                onCheckedChange={() => onToggleArea(area.id)}
                data-testid={`checkbox-experience-${area.id}`}
              />
              <Label
                htmlFor={area.id}
                className="text-sm font-normal cursor-pointer"
              >
                {language === 'ar' ? area.labelAr : area.labelEn}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {selectedAreas.includes('other') && (
        <div className="space-y-2">
          <Label htmlFor="otherExperience">
            {language === 'ar' ? 'يرجى توضيح' : 'Please specify'}
            <span className="text-destructive ml-1">*</span>
          </Label>
          <Input
            id="otherExperience"
            value={otherText}
            onChange={(e) => onOtherTextChange(e.target.value)}
            data-testid="input-experience-other"
            className="h-12"
            placeholder={language === 'ar' ? 'أدخل التفاصيل...' : 'Enter details...'}
            required
          />
        </div>
      )}
    </div>
  );
}
