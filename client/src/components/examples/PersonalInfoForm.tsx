import { useState } from 'react';
import PersonalInfoForm from '../PersonalInfoForm';

export default function PersonalInfoFormExample() {
  const [formData, setFormData] = useState({
    fullName: '',
    nationality: '',
    nationalId: '',
    email: '',
    mobilePhone: '',
    workNature: '',
    otherMemberships: '',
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
