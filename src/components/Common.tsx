import React, { useState } from 'react';

interface IconProps {
  name: string;
  filled?: boolean;
  className?: string;
}

export const Icon: React.FC<IconProps> = ({ name, filled = false, className = '' }) => (
  <span
    className={`material-symbols-outlined ${className}`}
    style={{
      fontVariationSettings: filled ? "'FILL' 1, 'wght' 400" : "'FILL' 0, 'wght' 400",
    }}
    aria-hidden="true"
  >
    {name}
  </span>
);

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackLabel?: string;
  fallbackIcon?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
  fallbackIcon = 'pets',
  ...rest
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-primary-fixed/70 via-surface-container to-secondary-container text-primary select-none ${className}`}
        role="img"
        aria-label={alt || fallbackLabel || '宠物图片'}
      >
        <Icon name={fallbackIcon} filled className="text-[28px] opacity-80" />
        {fallbackLabel && (
          <span className="mt-1 text-xs font-medium text-on-surface-variant px-2 text-center truncate max-w-full">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
};

interface SocialAuthButtonsProps {
  disabled?: boolean;
  onSelect: (provider: 'google' | 'facebook') => void;
}

export const SocialAuthButtons: React.FC<SocialAuthButtonsProps> = ({
  disabled = false,
  onSelect,
}) => (
  <div className="grid grid-cols-2 gap-3.5">
    <button
      type="button"
      disabled={disabled}
      onClick={() => onSelect('google')}
      className="h-12 rounded-2xl bg-surface-container-lowest border border-outline-variant/25 shadow-[0_4px_12px_rgba(45,37,32,0.05)] hover:bg-surface-container-low active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 text-[14px] font-semibold text-on-surface cursor-pointer disabled:opacity-60"
    >
      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="#4285F4"
          d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
        />
        <path
          fill="#34A853"
          d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
        />
        <path
          fill="#FBBC05"
          d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
        />
        <path
          fill="#EA4335"
          d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
        />
      </svg>
      <span>Google</span>
    </button>

    <button
      type="button"
      disabled={disabled}
      onClick={() => onSelect('facebook')}
      className="h-12 rounded-2xl bg-[#1877F2] text-white shadow-[0_4px_14px_rgba(24,119,242,0.22)] hover:opacity-95 active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 text-[14px] font-semibold cursor-pointer disabled:opacity-60"
    >
      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073Z" />
      </svg>
      <span>Facebook</span>
    </button>
  </div>
);
