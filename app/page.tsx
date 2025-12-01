'use client';

import { useState } from 'react';
import { Input, Button } from 'antd';
import { HiArrowRight, HiCheckCircle } from 'react-icons/hi';
import dynamic from 'next/dynamic';

const Iridescence = dynamic(
  () => import('@/src/components/common/Iridescence'),
  { ssr: false }
);

export default function LoginPage() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendOTP = async () => {
    if (phoneNumber.length < 10) return;

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setStep('otp');
    }, 1500);
  };

  const handleVerifyOTP = async () => {
    if (otp.length !== 6) return;

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      window.location.href = '/dashboard';
    }, 1500);
  };

  const handleResendOTP = () => {
    setOtp('');
  };

  return (
    <div className="min-h-screen flex" dir="rtl">
      {/* Right Side - Login Form */}
      <div className="w-full lg:w-2/5 flex items-center justify-center p-8 lg:p-16 bg-[#f8fafc]">
        <div className="w-full max-w-md">
          <div className="mb-10">
            <h1 className="text-3xl font-bold text-[#1e293b] mb-3">
              ورود به سامانه
            </h1>
            <p className="text-[#64748b] text-base">
              {step === 'phone'
                ? 'شماره موبایل خود را وارد کنید'
                : `کد ارسال شده به ${phoneNumber} را وارد کنید`}
            </p>
          </div>

          {step === 'phone' ? (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-[#1e293b] mb-2">
                  شماره موبایل
                </label>
                <Input
                  size="large"
                  placeholder="09123456789"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  maxLength={11}
                  className="text-left"
                  style={{
                    direction: 'ltr',
                    fontSize: '14px',
                    padding: '12px 16px',
                    borderRadius: '12px',
                  }}
                  onPressEnter={handleSendOTP}
                />
              </div>

              <Button
                type="primary"
                size="large"
                block
                loading={isLoading}
                onClick={handleSendOTP}
                disabled={phoneNumber.length < 10}
                className="h-12 text-base font-medium rounded-xl"
                icon={<HiArrowRight className="w-5 h-5" />}
              >
                دریافت کد تایید
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-[#1e293b] mb-2">
                  کد تایید
                </label>
                <Input
                  size="large"
                  placeholder="------"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  maxLength={6}
                  className="text-center tracking-widest text-xl font-bold"
                  style={{
                    fontSize: '20px',
                    padding: '12px 16px',
                    borderRadius: '12px',
                    letterSpacing: '0.3em',
                  }}
                  onPressEnter={handleVerifyOTP}
                />
              </div>

              <Button
                type="primary"
                size="large"
                block
                loading={isLoading}
                onClick={handleVerifyOTP}
                disabled={otp.length !== 6}
                className="h-12 text-base font-medium rounded-xl"
                icon={<HiCheckCircle className="w-5 h-5" />}
              >
                تایید و ورود
              </Button>

              <div className="flex items-center justify-between text-sm">
                <Button
                  type="link"
                  onClick={handleResendOTP}
                  className="!text-[#0b2d87] !hover:text-[#0a2670] !font-medium !p-0 !h-auto"
                >
                  ارسال مجدد کد
                </Button>
                <Button
                  type="link"
                  onClick={() => {
                    setStep('phone');
                    setOtp('');
                  }}
                  className="!text-[#64748b] !hover:text-[#1e293b] !p-0 !h-auto"
                >
                  تغییر شماره
                </Button>
              </div>
            </div>
          )}

          <div className="mt-10 pt-6 border-t border-[#64748b]/10">
            <p className="text-xs text-center text-[#64748b] leading-relaxed">
              با ورود به سامانه، شما{' '}
              <span className="text-[#0b2d87] cursor-pointer hover:underline">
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
          color={[0, 0.4, 0.8]}
          mouseReact={false}
          amplitude={0.1}
          speed={1}
        />
      </div>
    </div>
  );
}
