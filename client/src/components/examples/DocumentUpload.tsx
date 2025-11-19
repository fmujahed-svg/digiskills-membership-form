import { useState } from 'react';
import DocumentUpload from '../DocumentUpload';

export default function DocumentUploadExample() {
  const [file, setFile] = useState<File | null>(null);

  return (
    <DocumentUpload
      language="ar"
      file={file}
      onFileSelect={(newFile) => {
        setFile(newFile);
        console.log('File selected:', newFile?.name);
      }}
    />
  );
}
