import { useState } from 'react';
import ProgressIndicator from '../ProgressIndicator';
import { Button } from '@/components/ui/button';

export default function ProgressIndicatorExample() {
  const [currentStep, setCurrentStep] = useState(2);
  
  return (
    <div className="space-y-4">
      <ProgressIndicator currentStep={currentStep} language="ar" />
      <div className="flex gap-2 justify-center">
        <Button 
          onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
          size="sm"
          variant="outline"
        >
          Previous
        </Button>
        <Button 
          onClick={() => setCurrentStep(Math.min(5, currentStep + 1))}
          size="sm"
        >
          Next
        </Button>
      </div>
    </div>
  );
}
