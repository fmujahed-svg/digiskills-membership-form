import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Upload, FileText, X } from "lucide-react";

interface DocumentUploadProps {
  language: 'ar' | 'en';
  file: File | null;
  onFileSelect: (file: File | null) => void;
}

export default function DocumentUpload({ language, file, onFileSelect }: DocumentUploadProps) {
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    const validTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
    const maxSize = 5 * 1024 * 1024; // 5MB

    if (!validTypes.includes(file.type)) {
      alert(language === 'ar' 
        ? 'يرجى تحميل ملف PDF أو صورة (JPG, PNG) فقط' 
        : 'Please upload PDF or image (JPG, PNG) only');
      return;
    }

    if (file.size > maxSize) {
      alert(language === 'ar' 
        ? 'حجم الملف يجب أن يكون أقل من 5 ميجابايت' 
        : 'File size must be less than 5MB');
      return;
    }

    onFileSelect(file);
  };

  return (
    <div className="space-y-4" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div>
        <h3 className="text-lg font-semibold text-navy mb-2">
          {language === 'ar' ? 'صورة الهوية' : 'Civil ID Copy'}
          <span className="text-destructive ml-1">*</span>
        </h3>
        <p className="text-sm text-muted-foreground mb-4">
          {language === 'ar' 
            ? 'الرجاء إرفاق صورة عن هوية الأحوال المدنية مع الطلب (PDF, JPG, PNG - حد أقصى 5 ميجابايت)' 
            : 'Please attach a copy of your civil ID (PDF, JPG, PNG - max 5MB)'}
        </p>
      </div>

      {!file ? (
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-all cursor-pointer hover-elevate ${
            dragActive ? 'border-primary bg-accent/20' : 'border-border'
          }`}
          onClick={() => inputRef.current?.click()}
          data-testid="dropzone-civil-id"
        >
          <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
          <p className="text-sm font-medium mb-1">
            {language === 'ar' 
              ? 'اسحب وأفلت الملف هنا أو انقر للتحميل' 
              : 'Drag and drop file here or click to upload'}
          </p>
          <p className="text-xs text-muted-foreground">
            PDF, JPG, PNG (max 5MB)
          </p>
          <input
            ref={inputRef}
            type="file"
            className="hidden"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={handleChange}
            data-testid="input-file-upload"
          />
        </div>
      ) : (
        <div className="border rounded-lg p-4 flex items-center justify-between bg-accent/20">
          <div className="flex items-center gap-3">
            <FileText className="w-8 h-8 text-primary" />
            <div>
              <p className="text-sm font-medium">{file.name}</p>
              <p className="text-xs text-muted-foreground">
                {(file.size / 1024).toFixed(2)} KB
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onFileSelect(null)}
            data-testid="button-remove-file"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      )}
    </div>
  );
}
