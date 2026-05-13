import { Shippori_Mincho, Zen_Kaku_Gothic_New, Marcellus, Lora, Homemade_Apple } from 'next/font/google';

export const shipporiMincho = Shippori_Mincho({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

export const zenKakuGothic = Zen_Kaku_Gothic_New({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const marcellus = Marcellus({
  weight: ['400'],
  subsets: ['latin'],
  variable: '--font-en',
  display: 'swap',
});

export const lora = Lora({
  weight: ['400', '700'],
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-lora',
  display: 'swap',
});

export const homemadeApple = Homemade_Apple({
  weight: ['400'],
  subsets: ['latin'],
  variable: '--font-hand',
  display: 'swap',
});
