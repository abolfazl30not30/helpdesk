'use client';

import { useState } from 'react';
import { Input, Button } from 'antd';
import { HiArrowRight, HiCheckCircle } from 'react-icons/hi';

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
      window.location.href = '/';
    }, 1500);
  };

  const handleResendOTP = () => {
    setOtp('');
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center p-4" dir="rtl">
      <div className="w-full max-w-6xl h-[600px] bg-white rounded-3xl shadow-2xl overflow-hidden flex">
        <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-[#0b2d87] to-[#0a2670] rounded-r-3xl overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#E7EEFF] rounded-full animate-float-slow blur-3xl"></div>
            <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#E7EEFF] rounded-full animate-float-medium blur-3xl"></div>
            <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-white rounded-full animate-float-fast blur-2xl"></div>
          </div>

          <div className="relative z-10 flex flex-col items-center justify-center w-full p-12 text-white">
            <div className="mb-8">
              <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center mb-6 animate-pulse-slow">
                <HiCheckCircle className="w-14 h-14 text-white" />
              </div>
            </div>

            <h2 className="text-2xl font-bold text-center mb-4">
              به سامانه راهنمای هوشمند خوش آمدید
            </h2>
            <p className="text-base text-center text-white/80 max-w-md leading-relaxed">
              دستیار هوشمند شما برای دسترسی سریع به اطلاعات و خدمات سازمان پتروشیمی مارون
            </p>
          </div>
        </div>

        <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-16">
          <div className="w-full max-w-md">
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-[#1e293b] mb-3">
                {step === 'phone' ? 'ورود به سامانه' : 'تایید کد'}
              </h1>
              <p className="text-[#64748b]">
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

            <div className="mt-8 pt-6 border-t border-[#64748b]/10">
              <p className="text-xs text-center text-[#64748b] leading-relaxed">
                با ورود به سامانه، شما{' '}
                <span className="text-[#0b2d87]">قوانین و مقررات</span> استفاده از
                سیستم را می‌پذیرید
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
