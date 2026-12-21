import { useEffect, useId, useRef, useState, type ReactNode } from 'react';

export interface JamboSelectOption {
  value: string;
  label: string;
}

interface JamboSelectProps {
  id: string;
  label?: string;
  ariaLabel?: string;
  value: string;
  options: Array<string | JamboSelectOption>;
  placeholder?: string;
  leadingIcon?: ReactNode;
  error?: string;
  compact?: boolean;
  onChange: (value: string) => void;
}

export function JamboSelect({
  id,
  label,
  ariaLabel,
  value,
  options,
  placeholder = 'Select an option',
  leadingIcon,
  error,
  compact = false,
  onChange,
}: JamboSelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const listboxId = useId();

  const normalizedOptions: JamboSelectOption[] = options.map((opt) =>
    typeof opt === 'string' ? { value: opt, label: opt } : opt,
  );

  const selectedOption = normalizedOptions.find((opt) => opt.value === value);

  useEffect(() => {
    if (!open) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  if (compact) {
    return (
      <div ref={containerRef} className="relative shrink-0">
        <button
          id={id}
          type="button"
          aria-label={ariaLabel}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listboxId}
          onClick={() => setOpen((prev) => !prev)}
          className="flex cursor-pointer items-center gap-1 py-1 text-[13px] leading-[20px] text-[#5f5e5e] transition-colors hover:text-[#2e2e2e] focus:outline-none"
        >
          <span>{selectedOption?.value ?? value}</span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className={`text-[#5f5e5e] transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
          >
            <path
              d="M6 9L12 15L18 9"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {open && (
          <div
            id={listboxId}
            role="listbox"
            aria-label={ariaLabel}
            className="absolute -left-3 top-10 z-40 w-36 rounded-[14px] border border-[#e7e5e5] bg-white p-1.5"
          >
            {normalizedOptions.map((opt) => {
              const isSelected = opt.value === value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-[10px] px-3 py-2 text-left text-[13px] leading-[18px] transition-colors ${
                    isSelected
                      ? 'bg-[#fff2eb] font-medium text-[#ff5200]'
                      : 'text-[#2e2e2e] hover:bg-[#fafafa]'
                  }`}
                >
                  <span>{opt.label}</span>
                  {isSelected && (
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M3.5 8.5L6.5 11.5L12.5 4.5"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-[14px] font-medium leading-[20px] text-[#2e2e2e]">
          {label}
        </label>
      )}

      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        onClick={() => setOpen((prev) => !prev)}
        className={`flex h-[48px] w-full cursor-pointer items-center gap-2 rounded-[12px] border bg-white px-3 text-left transition-colors focus:outline-none ${
          error
            ? 'border-[#d80027]'
            : open
              ? 'border-[#ff5200]'
              : 'border-[#d4d2d2] hover:border-[#807e7e]'
        }`}
      >
        {leadingIcon && <span className="shrink-0 text-[#807e7e]">{leadingIcon}</span>}

        <span
          className={`min-w-0 flex-1 truncate text-[14px] leading-[20px] ${
            selectedOption ? 'text-[#2e2e2e]' : 'text-[#807e7e]'
          }`}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </span>

        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={`shrink-0 text-[#2e2e2e] transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
        >
          <path
            d="M6 9L12 15L18 9"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open && (
        <div
          id={listboxId}
          role="listbox"
          aria-label={label ?? ariaLabel}
          className="absolute left-0 right-0 top-[calc(100%+6px)] z-40 max-h-[260px] overflow-y-auto rounded-[14px] border border-[#e7e5e5] bg-white p-1.5"
        >
          {normalizedOptions.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`flex w-full cursor-pointer items-center justify-between rounded-[10px] px-3 py-2.5 text-left text-[14px] leading-[20px] transition-colors ${
                  isSelected
                    ? 'bg-[#fff2eb] font-medium text-[#ff5200]'
                    : 'text-[#2e2e2e] hover:bg-[#fafafa]'
                }`}
              >
                <span>{opt.label}</span>
                {isSelected && (
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                    className="shrink-0 text-[#ff5200]"
                  >
                    <path
                      d="M3.5 8.5L6.5 11.5L12.5 4.5"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      )}

      {error && (
        <p role="alert" className="text-[12px] text-[#d80027]">
          {error}
        </p>
      )}
    </div>
  );
}
