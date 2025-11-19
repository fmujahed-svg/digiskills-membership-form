import { useState } from 'react';
import LanguageToggle from '../LanguageToggle';

export default function LanguageToggleExample() {
  const [language, setLanguage] = useState<'ar' | 'en'>('ar');
  
  return (
    <LanguageToggle 
      language={language} 
      onToggle={() => {
        setLanguage(prev => prev === 'ar' ? 'en' : 'ar');
        console.log('Language toggled to:', language === 'ar' ? 'en' : 'ar');
      }}
    />
  );
}
