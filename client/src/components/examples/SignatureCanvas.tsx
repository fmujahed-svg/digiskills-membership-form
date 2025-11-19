import { useState } from 'react';
import SignatureCanvas from '../SignatureCanvas';

export default function SignatureCanvasExample() {
  const [signature, setSignature] = useState<string | null>(null);

  return (
    <SignatureCanvas
      language="ar"
      signature={signature}
      onSignatureChange={(dataUrl) => {
        setSignature(dataUrl);
        console.log('Signature updated');
      }}
    />
  );
}
