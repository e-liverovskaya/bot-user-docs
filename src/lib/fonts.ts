import localFont from 'next/font/local'

export const barlow = localFont({
  display: 'swap',
  src: [
    { path: '../assets/fonts/Barlow-Light.woff2', style: 'normal', weight: '300' },
    { path: '../assets/fonts/Barlow-Medium.woff2', style: 'normal', weight: '400' },
    { path: '../assets/fonts/Barlow-SemiBold.woff2', style: 'normal', weight: '600' },
    { path: '../assets/fonts/Barlow-Bold.woff2', style: 'normal', weight: '700' },
  ],
  variable: '--font-barlow',
})
