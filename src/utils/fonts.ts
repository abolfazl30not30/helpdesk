import localFont from 'next/font/local';

export const robotoCondensed = localFont({
  src: [
    { 
      path: '../fonts/roboto-condensed/RobotoCondensed-VariableFont_wght.ttf', 
      style: 'normal' 
    },
    { 
      path: '../fonts/roboto-condensed/RobotoCondensed-Italic-VariableFont_wght.ttf', 
      style: 'italic' 
    },
  ],
  weight: '100 900',
  variable: '--font-roboto-condensed',
  display: 'swap',
  fallback: ['Arial', 'sans-serif'],
  adjustFontFallback: false,
});

export const iranSans = localFont({
  src: [
    {
      path: '../fonts/IRANSans(FaNum)_Light.ttf',
      weight: '300',
      style: 'normal',
    },
    {
      path: '../fonts/IRANSans(FaNum).ttf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../fonts/IRANSans(FaNum)_Medium.ttf',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../fonts/IRANSans(FaNum)_Bold.ttf',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-iransans',
  display: 'swap',
  fallback: ['Arial', 'Helvetica', 'sans-serif'],
  adjustFontFallback: false,
});
