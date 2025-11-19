import { Check } from "lucide-react";

interface Step {
  id: number;
  nameAr: string;
  nameEn: string;
}

interface ProgressIndicatorProps {
  currentStep: number;
  language: 'ar' | 'en';
}

const steps: Step[] = [
  { id: 1, nameAr: 'نوع العضوية', nameEn: 'Membership Type' },
  { id: 2, nameAr: 'المعلومات الشخصية', nameEn: 'Personal Info' },
  { id: 3, nameAr: 'الخبرة', nameEn: 'Experience' },
  { id: 4, nameAr: 'المستندات', nameEn: 'Documents' },
  { id: 5, nameAr: 'المراجعة والتوقيع', nameEn: 'Review & Sign' },
];

export default function ProgressIndicator({ currentStep, language }: ProgressIndicatorProps) {
  const isRTL = language === 'ar';
  const displaySteps = isRTL ? [...steps].reverse() : steps;
  
  return (
    <div className="w-full py-8">
      <div className={`flex items-center justify-between max-w-4xl mx-auto px-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
        {displaySteps.map((step, index) => (
          <div key={step.id} className="flex items-center flex-1">
            <div className="flex flex-col items-center flex-1">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                  step.id < currentStep
                    ? 'bg-light-blue border-light-blue'
                    : step.id === currentStep
                    ? 'bg-primary border-primary'
                    : 'bg-white border-border'
                }`}
                data-testid={`progress-step-${step.id}`}
              >
                {step.id < currentStep ? (
                  <Check className="w-5 h-5 text-white" />
                ) : (
                  <span className={`text-sm font-medium ${
                    step.id <= currentStep ? 'text-white' : 'text-muted-foreground'
                  }`}>
                    {step.id}
                  </span>
                )}
              </div>
              <span className={`text-xs mt-2 text-center hidden md:block ${
                step.id <= currentStep ? 'text-navy font-medium' : 'text-muted-foreground'
              }`}>
                {language === 'ar' ? step.nameAr : step.nameEn}
              </span>
            </div>
            {index < displaySteps.length - 1 && (
              <div
                className={`h-0.5 flex-1 mx-2 transition-all ${
                  step.id < currentStep ? 'bg-light-blue' : 'bg-border'
                }`}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
