import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import LanguageToggle from "@/components/LanguageToggle";
import ProgressIndicator from "@/components/ProgressIndicator";
import MembershipTypeCard from "@/components/MembershipTypeCard";
import PersonalInfoForm from "@/components/PersonalInfoForm";
import ExperienceSelection from "@/components/ExperienceSelection";
import DocumentUpload from "@/components/DocumentUpload";
import SignatureCanvas from "@/components/SignatureCanvas";
import ReviewSummary from "@/components/ReviewSummary";
import ConfirmationScreen from "@/components/ConfirmationScreen";
import logoUrl from "@assets/Digiskill new logo black_1763540262264.png";

type MembershipType = 'active' | 'supporting' | null;

export default function MembershipApplication() {
  const [language, setLanguage] = useState<'ar' | 'en'>('ar');
  const [currentStep, setCurrentStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [referenceNumber, setReferenceNumber] = useState('');

  const [membershipType, setMembershipType] = useState<MembershipType>(null);
  const [personalInfo, setPersonalInfo] = useState({
    fullName: '',
    nationality: '',
    nationalId: '',
    email: '',
    mobilePhone: '',
    workNature: '',
    hasOtherMemberships: '',
    otherMemberships: '',
  });
  const [experienceAreas, setExperienceAreas] = useState<string[]>([]);
  const [experienceOther, setExperienceOther] = useState('');
  const [civilIdFile, setCivilIdFile] = useState<File | null>(null);
  const [signature, setSignature] = useState<string | null>(null);
  const [agreed, setAgreed] = useState(false);

  const handlePersonalInfoChange = (field: string, value: string) => {
    setPersonalInfo(prev => ({ ...prev, [field]: value }));
  };

  const handleExperienceToggle = (area: string) => {
    setExperienceAreas(prev =>
      prev.includes(area) ? prev.filter(a => a !== area) : [...prev, area]
    );
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return membershipType !== null;
      case 2:
        return personalInfo.fullName.trim() !== '' && 
               personalInfo.nationality.trim() !== '' && 
               personalInfo.nationalId.length === 10 && 
               personalInfo.email.trim() !== '' && 
               personalInfo.mobilePhone.length === 8 && 
               personalInfo.workNature.trim() !== '' &&
               personalInfo.hasOtherMemberships.trim() !== '' &&
               (personalInfo.hasOtherMemberships === 'no' || personalInfo.otherMemberships.trim() !== '');
      case 3:
        return experienceAreas.length > 0 && 
               (!experienceAreas.includes('other') || experienceOther.trim() !== '');
      case 4:
        return civilIdFile !== null && signature !== null;
      case 5:
        return agreed;
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmit = () => {
    const refNum = `DS${new Date().getFullYear()}-${String(Math.floor(Math.random() * 10000)).padStart(4, '0')}`;
    setReferenceNumber(refNum);
    setSubmitted(true);
    console.log('Application submitted with reference:', refNum);
  };

  const handleEdit = (step: number) => {
    setCurrentStep(step);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isRTL = language === 'ar';

  const content = {
    title: {
      ar: 'نموذج طلب انتساب لبرنامج العضوية - للأفراد',
      en: 'Individual Membership Application Form'
    },
    subtitle: {
      ar: 'نشكركم على اهتمامكم بالانضمام لبرنامج عضوية جمعية المهارات الرقمية. يهدف برنامج العضوية إلى تكثيف وتوحيد الجهود لتمكين الشباب الأردني، وتعزيز القوى العاملة الرقمية، ودفع عجلة الابتكار في الاقتصاد الرقمي.',
      en: 'Thank you for your interest in joining Digiskills Association membership program. The membership program aims to intensify and unify efforts to empower Jordanian youth, enhance the digital workforce, and drive innovation in the digital economy.'
    },
    selectMembership: {
      ar: 'الرجاء تحديد نوع العضوية التي ترغب بها:',
      en: 'Please select the type of membership you prefer:'
    },
    next: { ar: 'التالي', en: 'Next' },
    back: { ar: 'السابق', en: 'Back' },
    submit: { ar: 'تقديم الطلب', en: 'Submit Application' },
  };

  if (submitted) {
    return <ConfirmationScreen language={language} referenceNumber={referenceNumber} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <img 
            src={logoUrl} 
            alt="Digiskills Logo" 
            className="h-32 md:h-60"
            data-testid="img-logo"
          />
          <LanguageToggle 
            language={language} 
            onToggle={() => setLanguage(prev => prev === 'ar' ? 'en' : 'ar')} 
          />
        </div>
      </header>

      <ProgressIndicator currentStep={currentStep} language={language} />

      <main className="max-w-4xl mx-auto px-4 pb-12">
        {currentStep === 1 && (
          <Card className="p-6 md:p-8">
            <div className="text-center mb-8" dir={isRTL ? 'rtl' : 'ltr'}>
              <h1 className="text-2xl md:text-3xl font-bold text-navy mb-4">
                {isRTL ? content.title.ar : content.title.en}
              </h1>
              <p className="text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                {isRTL ? content.subtitle.ar : content.subtitle.en}
              </p>
            </div>

            <div className="mb-6" dir={isRTL ? 'rtl' : 'ltr'}>
              <h2 className="text-xl font-semibold text-navy mb-6">
                {isRTL ? content.selectMembership.ar : content.selectMembership.en}
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <MembershipTypeCard
                type="active"
                selected={membershipType === 'active'}
                onSelect={() => setMembershipType('active')}
                language={language}
              />
              <MembershipTypeCard
                type="supporting"
                selected={membershipType === 'supporting'}
                onSelect={() => setMembershipType('supporting')}
                language={language}
              />
            </div>
          </Card>
        )}

        {currentStep === 2 && (
          <Card className="p-6 md:p-8">
            <h2 className="text-2xl font-bold text-navy mb-6" dir={isRTL ? 'rtl' : 'ltr'}>
              {language === 'ar' ? 'المعلومات الشخصية' : 'Personal Information'}
            </h2>
            <PersonalInfoForm
              language={language}
              formData={personalInfo}
              onChange={handlePersonalInfoChange}
            />
          </Card>
        )}

        {currentStep === 3 && (
          <Card className="p-6 md:p-8">
            <ExperienceSelection
              language={language}
              selectedAreas={experienceAreas}
              otherText={experienceOther}
              onToggleArea={handleExperienceToggle}
              onOtherTextChange={setExperienceOther}
            />
          </Card>
        )}

        {currentStep === 4 && (
          <Card className="p-6 md:p-8">
            <div className="space-y-8">
              <DocumentUpload
                language={language}
                file={civilIdFile}
                onFileSelect={setCivilIdFile}
              />
              <SignatureCanvas
                language={language}
                signature={signature}
                onSignatureChange={setSignature}
              />
            </div>
          </Card>
        )}

        {currentStep === 5 && (
          <div>
            <h2 className="text-2xl font-bold text-navy mb-6 text-center" dir={isRTL ? 'rtl' : 'ltr'}>
              {language === 'ar' ? 'مراجعة الطلب' : 'Review Application'}
            </h2>
            <ReviewSummary
              language={language}
              data={{
                membershipType: membershipType!,
                ...personalInfo,
                experienceAreas,
                experienceOther,
                civilIdFile,
                signature,
              }}
              agreed={agreed}
              onAgreedChange={setAgreed}
              onEdit={handleEdit}
            />
          </div>
        )}

        <div className="flex gap-4 mt-8 justify-between">
          {currentStep > 1 && (
            <Button
              variant="outline"
              onClick={handleBack}
              data-testid="button-back"
            >
              {language === 'ar' ? content.back.ar : content.back.en}
            </Button>
          )}
          <Button
            onClick={handleNext}
            disabled={!canProceed()}
            className={currentStep === 1 ? 'ml-auto' : 'ml-auto'}
            data-testid="button-next"
          >
            {currentStep === 5 
              ? (language === 'ar' ? content.submit.ar : content.submit.en)
              : (language === 'ar' ? content.next.ar : content.next.en)}
          </Button>
        </div>
      </main>

      <footer className="bg-navy text-white py-6 mt-12">
        <div className="max-w-4xl mx-auto px-4 text-center" dir={isRTL ? 'rtl' : 'ltr'}>
          <p className="text-sm">
            {language === 'ar' 
              ? 'جمعية المهارات الرقمية © 2025 - جميع الحقوق محفوظة'
              : 'Digiskills Association © 2025 - All Rights Reserved'}
          </p>
        </div>
      </footer>
    </div>
  );
}
