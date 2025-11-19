import { useState } from 'react';
import PersonalInfoForm from '../PersonalInfoForm';

export default function PersonalInfoFormExample() {
  const [formData, setFormData] = useState({
    fullName: 'أحمد محمد علي',
    nationality: 'أردني',
    nationalId: '1234567890',
    email: 'ahmad@example.com',
    mobilePhone: '12345678',
    workNature: 'مطور برمجيات',
    hasOtherMemberships: 'yes',
    otherMemberships: 'جمعية المبرمجين الأردنية',
  });

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    console.log(`${field} updated:`, value);
  };

  return (
    <PersonalInfoForm 
      language="ar" 
      formData={formData} 
      onChange={handleChange}
    />
  );
}
