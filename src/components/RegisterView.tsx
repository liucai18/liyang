import React, { useState } from 'react';
import { Icon, SocialAuthButtons } from './Common';

interface RegisterViewProps {
  onBack: () => void;
  onRegisterEmail: (payload: {
    name: string;
    email: string;
    password: string;
    agreed: boolean;
  }) => Promise<void>;
  onQuickRegister: (provider: 'google' | 'facebook') => Promise<void>;
  onShowToast: (msg: string) => void;
}

export const RegisterView: React.FC<RegisterViewProps> = ({
  onBack,
  onRegisterEmail,
  onQuickRegister,
  onShowToast,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      onShowToast('请填写您的昵称');
      return;
    }
    if (!trimmedEmail || !trimmedEmail.includes('@') || !trimmedEmail.includes('.')) {
      onShowToast('请输入有效的邮箱地址');
      return;
    }
    if (password.length < 6) {
      onShowToast('请设置至少 6 位字符的密码');
      return;
    }
    if (!agreed) {
      onShowToast('请先阅读并同意服务协议与隐私政策');
      return;
    }

    try {
      setIsSubmitting(true);
      await onRegisterEmail({
        name: trimmedName,
        email: trimmedEmail,
        password,
        agreed,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleQuick = async (provider: 'google' | 'facebook') => {
    try {
      setIsSubmitting(true);
      await onQuickRegister(provider);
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
            aria-label="返回登录"
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-surface-container-lowest shadow-[0_4px_12px_rgba(45,37,32,0.06)] border border-outline-variant/20 flex items-center justify-center text-on-surface hover:bg-surface-container-low active:scale-95 transition-all cursor-pointer"
          >
            <Icon name="arrow_back" className="text-[20px]" />
          </button>
        </div>

        {/* Title & Subtitle */}
        <header className="mt-7">
          <h1 className="text-[28px] leading-[36px] font-bold tracking-tight text-on-surface">
            加入 暖爪领养
          </h1>
          <p className="mt-2 text-[14px] text-on-surface-variant leading-relaxed">
            创建一个账号，开始您的领养之旅。
          </p>
        </header>

        {/* Registration Form */}
        <form onSubmit={handleSubmit} className="mt-7 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="register-name"
              className="text-[13px] font-semibold text-on-surface"
            >
              您的昵称
            </label>
            <div className="flex items-center gap-3 h-[50px] px-4 rounded-2xl bg-surface-container-lowest border border-outline-variant/25 shadow-[0_4px_14px_rgba(45,37,32,0.04)] focus-within:ring-2 focus-within:ring-accent-action/50 focus-within:border-accent-action transition-all">
              <Icon
                name="person"
                className="text-[20px] text-on-surface-variant/75 shrink-0"
              />
              <input
                id="register-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="如何称呼您？"
                autoComplete="nickname"
                className="w-full bg-transparent text-[14px] text-on-surface placeholder:text-outline/75 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="register-email"
              className="text-[13px] font-semibold text-on-surface"
            >
              邮箱地址
            </label>
            <div className="flex items-center gap-3 h-[50px] px-4 rounded-2xl bg-surface-container-lowest border border-outline-variant/25 shadow-[0_4px_14px_rgba(45,37,32,0.04)] focus-within:ring-2 focus-within:ring-accent-action/50 focus-within:border-accent-action transition-all">
              <Icon
                name="mail"
                className="text-[20px] text-on-surface-variant/75 shrink-0"
              />
              <input
                id="register-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@mail.com"
                autoComplete="email"
                className="w-full bg-transparent text-[14px] text-on-surface placeholder:text-outline/75 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="register-password"
              className="text-[13px] font-semibold text-on-surface"
            >
              设置密码
            </label>
            <div className="flex items-center gap-3 h-[50px] px-4 rounded-2xl bg-surface-container-lowest border border-outline-variant/25 shadow-[0_4px_14px_rgba(45,37,32,0.04)] focus-within:ring-2 focus-within:ring-accent-action/50 focus-within:border-accent-action transition-all">
              <Icon
                name="lock"
                className="text-[20px] text-on-surface-variant/75 shrink-0"
              />
              <input
                id="register-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="至少6位字符"
                autoComplete="new-password"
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

          {/* Terms Checkbox */}
          <label className="mt-1 flex items-start gap-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded accent-accent-action cursor-pointer shrink-0"
            />
            <span className="text-[12px] text-on-surface-variant leading-relaxed">
              我同意
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  onShowToast('服务协议：严格审核领养资质，领养代替购买');
                }}
                className="text-accent-action font-semibold hover:underline mx-1 cursor-pointer"
              >
                服务协议
              </button>
              与
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  onShowToast('隐私政策：您的联系方式仅用于救助站领养回访');
                }}
                className="text-accent-action font-semibold hover:underline mx-1 cursor-pointer"
              >
                隐私政策
              </button>
              ，并承诺爱护每一只领养的生命。
            </span>
          </label>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 w-full h-[52px] rounded-2xl bg-accent-action text-on-primary text-[15px] font-semibold shadow-[var(--shadow-accent)] hover:opacity-95 active:scale-[0.98] transition-all cursor-pointer disabled:opacity-60"
          >
            {isSubmitting ? '注册中...' : '注册并开始探索'}
          </button>
        </form>

        {/* Divider */}
        <div className="mt-7 flex items-center gap-3">
          <div className="flex-1 h-px bg-outline-variant/35" />
          <span className="text-[12px] text-on-surface-variant/80 whitespace-nowrap">
            快速注册
          </span>
          <div className="flex-1 h-px bg-outline-variant/35" />
        </div>

        {/* Quick Register Buttons */}
        <div className="mt-5">
          <SocialAuthButtons
            disabled={isSubmitting}
            onSelect={(provider) => void handleQuick(provider)}
          />
        </div>
      </div>
    </div>
  );
};
