import { useState } from 'react';
import MembershipTypeCard from '../MembershipTypeCard';

export default function MembershipTypeCardExample() {
  const [selected, setSelected] = useState<'active' | 'supporting' | null>('active');
  
  return (
    <div className="grid md:grid-cols-2 gap-6 max-w-4xl">
      <MembershipTypeCard
        type="active"
        selected={selected === 'active'}
        onSelect={() => {
          setSelected('active');
          console.log('Active membership selected');
        }}
        language="ar"
      />
      <MembershipTypeCard
        type="supporting"
        selected={selected === 'supporting'}
        onSelect={() => {
          setSelected('supporting');
          console.log('Supporting membership selected');
        }}
        language="ar"
      />
    </div>
  );
}
