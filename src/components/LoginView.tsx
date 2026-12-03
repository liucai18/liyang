import React, { useState } from 'react';
import { Icon, SocialAuthButtons } from './Common';

interface LoginViewProps {
  onBack: () => void;
  onGoRegister: () => void;
  onLoginEmail: (email: string, password: string) => Promise<void>;
  onLoginSocial: (provider: 'google' | 'facebook') => Promise<void>;
  onShowToast: (msg: string) => void;
}

export const LoginView: React.FC<LoginViewProps> = ({
  onBack,
  onGoRegister,
  onLoginEmail,
  onLoginSocial,
  onShowToast,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      onShowToast('请输入有效的邮箱地址');
      return;
    }
    if (password.length < 4) {
      onShowToast('请输入至少 4 位登录密码');
      return;
    }
    try {
      setIsSubmitting(true);
      await onLoginEmail(trimmedEmail, password);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSocial = async (provider: 'google' | 'facebook') => {
    try {
      setIsSubmitting(true);
      await onLoginSocial(provider);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[100dvh] bg-surface md:bg-surface-container-low/65 text-on-surface flex flex-col items-center justify-center md:py-6 md:px-4">
      <div className="w-full min-h-[100dvh] md:min-h-[760px] md:max-w-[430px] bg-surface md:rounded-[32px] md:shadow-[0_24px_60px_rgba(45,37,32,0.12)] md:border md:border-outline-variant/25 overflow-hidden flex flex-col px-6 pt-[calc(env(safe-area-inset-top,0px)+20px)] pb-[calc(env(safe-area-inset-bottom,0px)+28px)]">
        {/* Top Back Button */}
        <div>
          <button
            type="button"
            aria-label="返回欢迎页"
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-surface-container-lowest shadow-[0_4px_12px_rgba(45,37,32,0.06)] border border-outline-variant/20 flex items-center justify-center text-on-surface hover:bg-surface-container-low active:scale-95 transition-all cursor-pointer"
          >
            <Icon name="arrow_back" className="text-[20px]" />
          </button>
        </div>

        {/* Title & Subtitle */}
        <header className="mt-8">
          <h1 className="text-[28px] leading-[36px] font-bold tracking-tight text-on-surface">
            欢迎回来！
          </h1>
          <p className="mt-2 text-[14px] text-on-surface-variant leading-relaxed">
            输入您的账号信息，继续寻找可爱的伙伴。
          </p>
        </header>

        {/* Email & Password Form */}
        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label
              htmlFor="login-email"
              className="text-[13px] font-semibold text-on-surface"
            >
              邮箱地址
            </label>
            <div className="flex items-center gap-3 h-[52px] px-4 rounded-2xl bg-surface-container-lowest border border-outline-variant/25 shadow-[0_4px_14px_rgba(45,37,32,0.04)] focus-within:ring-2 focus-within:ring-accent-action/50 focus-within:border-accent-action transition-all">
              <Icon
                name="mail"
                className="text-[20px] text-on-surface-variant/75 shrink-0"
              />
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@mail.com"
                autoComplete="email"
                className="w-full bg-transparent text-[14px] text-on-surface placeholder:text-outline/75 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <label
                htmlFor="login-password"
                className="text-[13px] font-semibold text-on-surface"
              >
                登录密码
              </label>
              <button
                type="button"
                onClick={() =>
                  onShowToast('演示环境可直接使用新密码或演示账号登录')
                }
                className="text-[12px] font-semibold text-accent-action hover:underline cursor-pointer"
              >
                忘记密码?
              </button>
            </div>
            <div className="flex items-center gap-3 h-[52px] px-4 rounded-2xl bg-surface-container-lowest border border-outline-variant/25 shadow-[0_4px_14px_rgba(45,37,32,0.04)] focus-within:ring-2 focus-within:ring-accent-action/50 focus-within:border-accent-action transition-all">
              <Icon
                name="lock"
                className="text-[20px] text-on-surface-variant/75 shrink-0"
              />
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="输入您的密码"
                autoComplete="current-password"
                className="w-full bg-transparent text-[14px] text-on-surface placeholder:text-outline/75 focus:outline-none"
              />
              <button
                type="button"
                aria-label={showPassword ? '隐藏密码' : '显示密码'}
                onClick={() => setShowPassword((v) => !v)}
                className="p-1 text-on-surface-variant/75 hover:text-on-surface transition-colors cursor-pointer shrink-0"
              >
                <Icon
                  name={showPassword ? 'visibility_off' : 'visibility'}
                  className="text-[20px]"
                />
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 w-full h-[52px] rounded-2xl bg-accent-action text-on-primary text-[15px] font-semibold shadow-[var(--shadow-accent)] hover:opacity-95 active:scale-[0.98] transition-all cursor-pointer disabled:opacity-60"
          >
            {isSubmitting ? '登录中...' : '立即登录'}
          </button>
        </form>

        {/* Divider */}
        <div className="mt-8 flex items-center gap-3">
          <div className="flex-1 h-px bg-outline-variant/35" />
          <span className="text-[12px] text-on-surface-variant/80 whitespace-nowrap">
            或者使用以下方式
          </span>
          <div className="flex-1 h-px bg-outline-variant/35" />
        </div>

        {/* Social Login Buttons */}
        <div className="mt-6">
          <SocialAuthButtons
            disabled={isSubmitting}
            onSelect={(provider) => void handleSocial(provider)}
          />
        </div>

        {/* Bottom Register Link */}
        <p className="mt-auto pt-8 text-center text-[13px] text-on-surface-variant">
          还没有账号？
          <button
            type="button"
            onClick={onGoRegister}
            className="text-accent-action font-semibold hover:underline active:opacity-80 transition-opacity ml-1 cursor-pointer min-h-[36px] px-1"
          >
            立即注册
          </button>
        </p>
      </div>
    </div>
  );
};
