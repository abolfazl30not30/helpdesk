'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import Image from 'next/image';
import { Button } from 'antd';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';

import { useCreateOtp } from '@/src/hooks/users/useUser';
import { useLoginOtp } from '@/src/hooks/users/useAuth';

const Iridescence = dynamic(
  () => import('@/src/components/common/Iridescence'),
  { ssr: false }
);

const OTP_LENGTH = 5;

const createEmptyOtp = () => Array(OTP_LENGTH).fill('');

export default function LoginPage() {
  const router = useRouter();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState<string[]>(() => createEmptyOtp());
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [countdown, setCountdown] = useState(0);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  const {
    mutateAsync: sendOtpRequest,
    isPending: isCreateOtpPending,
  } = useCreateOtp();
  const {
    mutateAsync: loginOtpRequest,
    isPending: isLoginOtpPending,
  } = useLoginOtp();

  const isLoading = isCreateOtpPending || isLoginOtpPending;

  // Memoize color to prevent Iridescence re-renders
  const iridescenceColor = useMemo<[number, number, number]>(() => [0, 0.4, 0.8], []);

  // Countdown timer effect
  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [countdown]);

  // Format phone number as user types: 0912-345-6789
  const formatPhoneNumber = (value: string) => {
    const digits = value.replace(/\D/g, '');
    if (digits.length <= 4) return digits;
    if (digits.length <= 7) return `${digits.slice(0, 4)}-${digits.slice(4)}`;
    return `${digits.slice(0, 4)}-${digits.slice(4, 7)}-${digits.slice(7, 11)}`;
  };

  const getRawPhoneNumber = (formatted: string) => {
    return formatted.replace(/\D/g, '');
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, '');
    if (raw.length <= 11) {
      setPhoneNumber(formatPhoneNumber(raw));
    }
  };

  const handleSendOTP = async () => {
    const raw = getRawPhoneNumber(phoneNumber);
    if (raw.length < 10) return;

    try {
      await sendOtpRequest({ phonenumber: raw });
      setOtp(createEmptyOtp());
      setStep('otp');
      setCountdown(60);
      setTimeout(() => otpRefs.current[0]?.focus(), 100);
    } catch {
      // Errors are surfaced via the hook's toast handler.
    }
  };

  const handleVerifyOTP = async () => {
    const raw = getRawPhoneNumber(phoneNumber);
    const otpValue = otp.join('');
    if (otpValue.length !== OTP_LENGTH || raw.length < 10) return;

    try {
      await loginOtpRequest({ phonenumber: raw, otp: otpValue });
      router.push('/dashboard');
    } catch {
      // Hook already shows error toast; keep user on OTP step.
    }
  };

  const handleResendOTP = async () => {
    if (countdown > 0) return;
    await handleSendOTP();
  };

  // OTP input handlers
  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < OTP_LENGTH - 1) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
    if (e.key === 'Enter' && otp.join('').length === OTP_LENGTH) {
      handleVerifyOTP();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, OTP_LENGTH);
    if (pastedData) {
      const newOtp = [...otp];
      pastedData.split('').forEach((char, i) => {
        if (i < OTP_LENGTH) newOtp[i] = char;
      });
      setOtp(newOtp);
      // Focus last filled or last input
      const focusIndex = Math.min(pastedData.length, OTP_LENGTH - 1);
      otpRefs.current[focusIndex]?.focus();
    }
  };

  return (
    <div className="h-screen flex overflow-hidden fixed inset-0" dir="rtl">
      {/* Right Side - Login Form */}
      <div className="w-full lg:w-2/5 flex items-center justify-center p-4 sm:p-6 lg:p-12 bg-gradient-to-br from-[#f8fafc] to-[#f1f5f9]">
        {/* Glassmorphism Card */}
        <div 
          className="
            w-full max-w-md p-6 sm:p-8 lg:p-10
            bg-white/70 backdrop-blur-xl
            border border-white/60
            rounded-3xl
            shadow-[0_8px_32px_rgba(0,0,0,0.08),0_2px_8px_rgba(0,0,0,0.04)]
          "
        >
          {/* Title Section - Centered */}
          <div className="mb-8 sm:mb-10 text-center">
            <p className="text-xl sm:text-2xl text-[#1e293b] font-normal">
              به راهنمای هوشمند{' '}
              <span 
                className="font-bold"
                style={{
                  background: 'linear-gradient(135deg, #1e3a8a 0%, #0039b4 50%, #1e40af 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                پتروشیمی مارون
              </span>
            </p>
            <p className="text-xl sm:text-2xl text-[#1e293b] font-normal">
              خوش آمدید.
            </p>
          </div>

          {/* Subtitle */}
          <p className="text-[#64748b] text-sm mb-6 sm:mb-8">
            {step === 'phone' ? (
              'برای ورود، شماره موبایل خود را وارد کنید'
            ) : (
              <>
                کد تایید به{' '}
                <span dir="ltr" className="font-mono text-[#0f172a] text-base">
                  {phoneNumber}
                </span>{' '}
                ارسال شد
              </>
            )}
          </p>

          {step === 'phone' ? (
            <div className="space-y-6">
              {/* Phone Input */}
              <div>
                <input
                  type="tel"
                  placeholder="0912-345-6789"
                  value={phoneNumber}
                  onChange={handlePhoneChange}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendOTP()}
                  className="
                    w-full px-4 py-3 sm:py-3.5 text-left
                    bg-white border border-[#e2e8f0]
                    rounded-xl text-base text-[#1e293b]
                    placeholder:text-[#94a3b8]
                    outline-none
                    transition-all duration-200
                    focus:border-[#0039b4] focus:ring-2 focus:ring-[#0039b4]/10
                    focus:shadow-[0_0_0_4px_rgba(0,57,180,0.08)]
                    hover:border-[#cbd5e1]
                  "
                  style={{ direction: 'ltr' }}
                />
              </div>

              {/* Submit Button */}
              <div>
                <Button
                  type="primary"
                  size="large"
                  block
                  loading={isLoading}
                  onClick={handleSendOTP}
                  disabled={getRawPhoneNumber(phoneNumber).length < 10}
                  className="
                    !h-11 sm:!h-12 !text-base !font-medium !rounded-xl
                    !shadow-[0_4px_14px_rgba(0,57,180,0.25)]
                    hover:!shadow-[0_6px_20px_rgba(0,57,180,0.35)]
                    !transition-all !duration-200
                  "
                >
                  دریافت کد تایید
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-5 sm:space-y-6">
              <div>
                <label className="block text-sm font-normal text-[#475569] mb-3">
                  کد تایید ۵ رقمی
                </label>
                {/* OTP Digit Boxes - Responsive */}
                <div 
                  className="flex gap-1.5 sm:gap-2 justify-center" 
                  dir="ltr"
                  onPaste={handleOtpPaste}
                >
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      ref={(el) => { otpRefs.current[index] = el; }}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(index, e)}
                      className="
                        w-10 h-12 sm:w-12 sm:h-14 
                        text-center text-lg sm:text-xl font-bold
                        bg-white border border-[#e2e8f0]
                        rounded-lg sm:rounded-xl text-[#1e293b]
                        outline-none
                        transition-all duration-200
                        focus:border-[#0039b4] focus:ring-2 focus:ring-[#0039b4]/10
                        focus:shadow-[0_0_0_4px_rgba(0,57,180,0.08)]
                        focus:scale-105
                        hover:border-[#cbd5e1]
                      "
                    />
                  ))}
                </div>
              </div>

              <Button
                type="primary"
                size="large"
                block
                loading={isLoading}
                onClick={handleVerifyOTP}
                disabled={otp.join('').length !== OTP_LENGTH}
                className="
                  !h-11 sm:!h-12 !text-base !font-medium !rounded-xl
                  !shadow-[0_4px_14px_rgba(0,57,180,0.25)]
                  hover:!shadow-[0_6px_20px_rgba(0,57,180,0.35)]
                  !transition-all !duration-200
                "
              >
                تایید و ورود
              </Button>

              {/* Action Links - Centered with more spacing */}
              <div className="flex items-center justify-center gap-4 sm:gap-8 pt-4">
                <button
                  onClick={handleResendOTP}
                  disabled={countdown > 0}
                  className={`
                    text-sm font-medium transition-colors duration-200
                    ${countdown > 0
                      ? 'text-[#94a3b8] cursor-not-allowed'
                      : 'text-[#0039b4] hover:text-[#0a2670] cursor-pointer'
                    }
                  `}
                >
                  {countdown > 0
                    ? `ارسال مجدد (${countdown} ثانیه)`
                    : 'ارسال مجدد کد'
                  }
                </button>
                <span className="text-[#e2e8f0]">|</span>
                <button
                  onClick={() => {
                    setStep('phone');
                    setOtp(createEmptyOtp());
                    setCountdown(0);
                  }}
                  className="
                    text-sm text-[#64748b] hover:text-[#475569]
                    transition-colors duration-200 cursor-pointer
                  "
                >
                  تغییر شماره
                </button>
              </div>
            </div>
          )}

          {/* Terms Footer */}
          <div className="mt-8 sm:mt-10 pt-5 sm:pt-6 border-t border-[#e2e8f0]/60">
            <p className="text-xs text-center text-[#94a3b8] leading-relaxed">
              با ورود به سامانه، شما{' '}
              <span className="text-[#0039b4] cursor-pointer hover:underline font-medium">
                قوانین و مقررات
              </span>{' '}
              استفاده از سیستم را می‌پذیرید
            </p>
          </div>
        </div>
      </div>

      {/* Left Side - Iridescence Animation */}
      <div className="hidden lg:block lg:w-3/5 relative overflow-hidden">
        <Iridescence
          color={iridescenceColor}
          mouseReact={false}
          amplitude={0.1}
          speed={1}
        />
        {/* Centered Logo */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <Image
            src="/logo.svg"
            alt="پتروشیمی مارون"
            width={384}
            height={160}
            className="w-96 h-auto object-contain opacity-70"
            priority
          />
        </div>
      </div>
    </div>
  );
}
