import { useEffect, useRef, useState, type DragEvent, type FormEvent } from 'react';
import {
  PERSONAL_ID_TYPES,
  formatFileSize,
  validateDocumentFile,
  type CompanyOnboardingData,
  type UploadedDocumentMeta,
} from '../../types/organizerOnboarding';
import { OnboardingSplitLayout } from './OnboardingSplitLayout';
import { JamboSelect } from './JamboSelect';

interface VerifyCompanyStepProps {
  data: CompanyOnboardingData;
  onChange: (patch: Partial<CompanyOnboardingData>) => void;
  onBack: () => void;
  onSubmit: () => void;
  onSkip: () => void;
}

interface VerificationErrors {
  rcNumber?: string;
  cacStatusReport?: string;
  personalIdType?: string;
  personalIdDocument?: string;
}

interface UploadDropzoneProps {
  id: string;
  label: string;
  helperText: string;
  file: UploadedDocumentMeta | null;
  error?: string;
  onSelectFile: (file: File) => string | null;
  onUploadComplete: (meta: UploadedDocumentMeta) => void;
  onClearFile: () => void;
}

const UPLOAD_DURATION_MS = 650;

function DocumentUploadDropzone({
  id,
  label,
  helperText,
  file,
  error,
  onSelectFile,
  onUploadComplete,
  onClearFile,
}: UploadDropzoneProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadingMeta, setUploadingMeta] = useState<UploadedDocumentMeta | null>(null);
  const [progress, setProgress] = useState<number>(0);

  const cancelAnimation = () => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  useEffect(() => {
    return () => cancelAnimation();
  }, []);

  const startAnimatedUpload = (picked: File) => {
    const validationError = onSelectFile(picked);
    if (validationError) {
      cancelAnimation();
      setUploadingMeta(null);
      setProgress(0);
      return;
    }

    cancelAnimation();
    const meta: UploadedDocumentMeta = {
      name: picked.name,
      size: picked.size,
      type: picked.type,
    };
    setUploadingMeta(meta);
    setProgress(8);

    const startTime = performance.now();
    const tick = () => {
      const elapsed = performance.now() - startTime;
      const t = Math.min(elapsed / UPLOAD_DURATION_MS, 1);
      // Smooth ease-out cubic progression
      const eased = 1 - Math.pow(1 - t, 3);
      const nextPct = Math.max(8, Math.round(eased * 100));
      setProgress(nextPct);

      if (t < 1) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
        setUploadingMeta(null);
        setProgress(100);
        onUploadComplete(meta);
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const dropped = e.dataTransfer.files?.[0];
    if (dropped) {
      startAnimatedUpload(dropped);
    }
  };

  const handleClear = () => {
    cancelAnimation();
    setUploadingMeta(null);
    setProgress(0);
    onClearFile();
  };

  const isUploading = uploadingMeta !== null;
  const activeMeta = uploadingMeta ?? file;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[14px] font-medium leading-[20px] text-[#2e2e2e]">
        {label}
      </label>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`flex w-full items-center gap-3 rounded-[12px] border border-dashed p-3 transition-all duration-200 ${
          error
            ? 'border-[#d80027] bg-[#fff5f6]'
            : isDragging
              ? 'border-[#ff5200] bg-[#fff8f5]'
              : isUploading
                ? 'border-[#ff5200]/70 bg-[#fffaf7]'
                : file
                  ? 'border-[#00a552]/40 bg-white hover:border-[#00a552]/70'
                  : 'border-[#d4d2d2] bg-[#f9f9f9]/90 hover:border-[#807e7e]'
        }`}
      >
        <input
          id={id}
          ref={inputRef}
          type="file"
          accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
          onChange={(e) => {
            const picked = e.target.files?.[0];
            if (picked) {
              startAnimatedUpload(picked);
            }
            e.target.value = '';
          }}
          className="sr-only"
        />

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left focus:outline-none"
        >
          {/* Animated Status Icon Box */}
          <div
            className={`flex size-10 shrink-0 items-center justify-center rounded-[8px] border transition-all duration-200 ${
              isUploading
                ? 'border-[#ffd6c2] bg-[#fff2eb] text-[#ff5200]'
                : file
                  ? 'border-[#00a552]/20 bg-[#e6faf0] text-[#00a552]'
                  : isDragging
                    ? '-translate-y-0.5 scale-105 border-[#ffd6c2] bg-[#fff2eb] text-[#ff5200]'
                    : 'border-[#f3f3f3] bg-white text-[#2e2e2e]'
            }`}
          >
            {file && !isUploading ? (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="animate-upload-check"
              >
                <path
                  d="M5 12.5L9.5 17L19 7.5"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className={isUploading ? 'animate-pulse' : ''}
              >
                <path
                  d="M9 17V11L7 13M9 11L11 13"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M22 10V15C22 20 20 22 15 22H9C4 22 2 20 2 15V9C2 4 4 2 9 2H14"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M22 10H18C15 10 14 9 14 6V2L22 10Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </div>

          <div className="min-w-0 flex-1">
            {isUploading && activeMeta ? (
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-[14px] font-medium text-[#2e2e2e]">
                    {activeMeta.name}
                  </p>
                  <span className="shrink-0 font-mono text-[12px] font-medium text-[#ff5200]">
                    {progress}%
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-label={`Uploading ${label}`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={progress}
                  className="relative h-1.5 w-full overflow-hidden rounded-full bg-[#f0ebe8]"
                >
                  <div
                    className="h-full rounded-full transition-[width] duration-75 ease-out"
                    style={{
                      width: `${progress}%`,
                      backgroundImage: 'linear-gradient(90deg, #ff7a33 0%, #ff5200 100%)',
                    }}
                  />
                  <div className="animate-upload-shimmer pointer-events-none absolute inset-0" />
                </div>
                <p className="text-[11px] text-[#807e7e]">
                  Uploading · {formatFileSize(activeMeta.size)}
                </p>
              </div>
            ) : file ? (
              <div className="flex flex-col gap-1">
                <p className="truncate text-[14px] font-medium text-[#2e2e2e]">{file.name}</p>
                <div className="flex items-center gap-2">
                  <span className="text-[12px] font-medium text-[#00a552]">
                    Uploaded · {formatFileSize(file.size)}
                  </span>
                </div>
                <div className="h-1 w-full overflow-hidden rounded-full bg-[#e6faf0]">
                  <div className="h-full w-full rounded-full bg-[#00a552] transition-colors duration-300" />
                </div>
              </div>
            ) : (
              <>
                <p className="text-[14px] font-medium text-[#2e2e2e]">
                  {isDragging ? 'Drop your file here' : 'Click to upload or drag & drop'}
                </p>
                <p className="text-[12px] text-[#807e7e]">{helperText}</p>
              </>
            )}
          </div>
        </button>

        {(file || isUploading) && (
          <button
            type="button"
            onClick={handleClear}
            aria-label={isUploading ? `Cancel ${label} upload` : `Remove ${label}`}
            className="shrink-0 cursor-pointer rounded-lg px-2 py-1 text-[12px] font-medium text-[#807e7e] transition-colors hover:bg-[#fafafa] hover:text-[#d80027]"
          >
            {isUploading ? 'Cancel' : 'Remove'}
          </button>
        )}
      </div>

      {error && (
        <p role="alert" className="text-[12px] text-[#d80027]">
          {error}
        </p>
      )}
    </div>
  );
}

export function VerifyCompanyStep({
  data,
  onChange,
  onBack,
  onSubmit,
  onSkip,
}: VerifyCompanyStepProps) {
  const [errors, setErrors] = useState<VerificationErrors>({});

  const fullName = [data.firstName.trim(), data.lastName.trim()].filter(Boolean).join(' ');

  const validateAndTrackFile = (
    field: 'cacStatusReport' | 'personalIdDocument',
    file: File,
  ): string | null => {
    const validationError = validateDocumentFile(file);
    if (validationError) {
      setErrors((prev) => ({ ...prev, [field]: validationError }));
      return validationError;
    }

    setErrors((prev) => ({ ...prev, [field]: undefined }));
    return null;
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: VerificationErrors = {};

    if (!data.rcNumber.trim()) {
      nextErrors.rcNumber = 'Please enter your Business Registration (RC) number.';
    }
    if (!data.cacStatusReport) {
      nextErrors.cacStatusReport = 'Please upload your CAC Status Report.';
    }
    if (!data.personalIdType) {
      nextErrors.personalIdType = 'Please select a means of verification.';
    }
    if (!data.personalIdDocument) {
      nextErrors.personalIdDocument = 'Please upload your personal ID document.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    onSubmit();
  };

  return (
    <OnboardingSplitLayout
      onBack={onBack}
      imageSrc="/assets/97a51.png"
      imageAlt="Crowd enjoying a live concert under stage lights"
    >
      <form onSubmit={handleFormSubmit} noValidate className="flex flex-col gap-8">
        {/* Heading */}
        <div className="flex flex-col gap-2">
          <h1 className="font-display text-[28px] font-semibold leading-[36px] tracking-[-0.02em] text-[#2e2e2e] sm:text-[32px] sm:leading-[40px]">
            Verify Company Details
          </h1>
          <p className="text-[16px] font-normal leading-[24px] text-[#807e7e]">
            Submit your business registration details and a personal ID for review.
          </p>
        </div>

        {/* 1. Business verification */}
        <div className="flex flex-col gap-4">
          <h2 className="text-[16px] font-medium leading-[24px] text-black">
            1. Business verification
          </h2>

          {/* RC Number */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="agency-rc-number"
              className="text-[14px] font-medium leading-[20px] text-[#2e2e2e]"
            >
              Business Registration (RC) number
            </label>
            <div
              className={`flex h-[48px] items-center gap-2 rounded-[12px] border bg-white px-3 transition-colors focus-within:border-[#ff5200] ${
                errors.rcNumber ? 'border-[#d80027]' : 'border-[#d4d2d2]'
              }`}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="shrink-0 text-[#807e7e]"
              >
                <path
                  d="M13 22H5C3 22 2 21 2 19V11C2 9 3 8 5 8H10V19C10 21 11 22 13 22Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M10 19V5C10 3 11 2 13 2H19C21 2 22 3 22 5V19C22 21 21 22 19 22H13C11 22 10 21 10 19Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M14 8V13M18 8V13M6 13V17"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              <input
                id="agency-rc-number"
                type="text"
                value={data.rcNumber}
                onChange={(e) => {
                  onChange({ rcNumber: e.target.value });
                  if (errors.rcNumber) {
                    setErrors((prev) => ({ ...prev, rcNumber: undefined }));
                  }
                }}
                placeholder="e.g. RC-1849201"
                className="w-full min-w-0 bg-transparent text-[14px] text-[#2e2e2e] placeholder:text-[#807e7e] focus:outline-none"
              />
            </div>
            {errors.rcNumber && (
              <p role="alert" className="text-[12px] text-[#d80027]">
                {errors.rcNumber}
              </p>
            )}
          </div>

          {/* CAC Status Report */}
          <DocumentUploadDropzone
            id="agency-cac-report"
            label="Status Report"
            helperText="CAC Status Report · PDF, JPG, or PNG · Max 10 MB"
            file={data.cacStatusReport}
            error={errors.cacStatusReport}
            onSelectFile={(file) => validateAndTrackFile('cacStatusReport', file)}
            onUploadComplete={(meta) => onChange({ cacStatusReport: meta })}
            onClearFile={() => onChange({ cacStatusReport: null })}
          />
        </div>

        {/* 2. Personal verification */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="text-[16px] font-medium leading-[24px] text-black">
              2. Personal verification
            </h2>
            <p className="text-[14px] leading-[20px] text-[#807e7e]">
              For{' '}
              <span className="italic text-[#2e2e2e]">
                {fullName || '[Personal name]'}
              </span>{' '}
              — matches the personal name entered during account creation.
            </p>
          </div>

          {/* Means of verification */}
          <JamboSelect
            id="agency-id-type"
            label="Means of verification"
            placeholder="Select ID type"
            value={data.personalIdType}
            options={PERSONAL_ID_TYPES}
            error={errors.personalIdType}
            onChange={(personalIdType) => {
              onChange({ personalIdType });
              if (errors.personalIdType) {
                setErrors((prev) => ({ ...prev, personalIdType: undefined }));
              }
            }}
            leadingIcon={
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect
                  x="2"
                  y="4"
                  width="20"
                  height="16"
                  rx="3"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path d="M2 9.5H22" stroke="currentColor" strokeWidth="1.5" />
                <path
                  d="M6 15H10"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            }
          />

          {/* Personal ID Upload */}
          <DocumentUploadDropzone
            id="agency-personal-id"
            label="Upload personal ID document"
            helperText="Clear copy showing full name · PDF, JPG, or PNG · Max 10 MB"
            file={data.personalIdDocument}
            error={errors.personalIdDocument}
            onSelectFile={(file) => validateAndTrackFile('personalIdDocument', file)}
            onUploadComplete={(meta) => onChange({ personalIdDocument: meta })}
            onClearFile={() => onChange({ personalIdDocument: null })}
          />
        </div>

        {/* Continue CTA & Skip option */}
        <div className="flex flex-col gap-5">
          <button
            type="submit"
            className="btn-jambo-primary flex h-[46px] w-full cursor-pointer items-center justify-center gap-3 rounded-[15px] px-[18px] text-[15px] font-semibold leading-[20px] text-white"
          >
            <span>Continue</span>
            <img src="/assets/b9518.svg" alt="" className="size-4" />
          </button>

          <p className="text-center text-[14px] font-normal leading-[20px] text-[#807e7e]">
            Prefer to do this later?{' '}
            <button
              type="button"
              onClick={onSkip}
              className="cursor-pointer font-semibold text-[#ff5200] transition-opacity hover:underline"
            >
              Skip for now
            </button>
          </p>
        </div>
      </form>
    </OnboardingSplitLayout>
  );
}
