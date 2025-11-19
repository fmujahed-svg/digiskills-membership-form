import { useState } from 'react';
import ReviewSummary from '../ReviewSummary';

export default function ReviewSummaryExample() {
  const [agreed, setAgreed] = useState(false);

  const mockData = {
    membershipType: 'active' as const,
    fullName: 'أحمد محمد علي',
    nationality: 'أردني',
    nationalId: '1234567890',
    email: 'ahmad@example.com',
    mobilePhone: '+962 79 123 4567',
    workNature: 'مطور برمجيات - شركة التقنية المتقدمة',
    otherMemberships: 'جمعية المبرمجين الأردنيين',
    experienceAreas: ['digital-skills', 'it-digital'],
    experienceOther: '',
    civilIdFile: new File([''], 'civil-id.pdf', { type: 'application/pdf' }),
    signature: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
  };

  return (
    <ReviewSummary
      language="ar"
      data={mockData}
      agreed={agreed}
      onAgreedChange={setAgreed}
      onEdit={(step) => console.log('Edit step:', step)}
    />
  );
}
