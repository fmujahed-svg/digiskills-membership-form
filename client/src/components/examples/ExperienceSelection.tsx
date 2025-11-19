import { useState } from 'react';
import ExperienceSelection from '../ExperienceSelection';

export default function ExperienceSelectionExample() {
  const [selectedAreas, setSelectedAreas] = useState<string[]>(['digital-skills']);
  const [otherText, setOtherText] = useState('');

  const handleToggle = (area: string) => {
    setSelectedAreas(prev => 
      prev.includes(area) 
        ? prev.filter(a => a !== area)
        : [...prev, area]
    );
    console.log('Areas toggled:', area);
  };

  return (
    <ExperienceSelection
      language="ar"
      selectedAreas={selectedAreas}
      otherText={otherText}
      onToggleArea={handleToggle}
      onOtherTextChange={(text) => {
        setOtherText(text);
        console.log('Other text:', text);
      }}
    />
  );
}
