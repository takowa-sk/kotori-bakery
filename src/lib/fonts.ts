import { Noto_Serif_JP, Noto_Sans_JP, Marcellus, Lora, Homemade_Apple } from 'next/font/google';

// Japanese serif (formerly Shippori Mincho).
// Noto Serif JP includes Japanese glyph ranges via unicode-range descriptors.
export const shipporiMincho = Noto_Serif_JP({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

// Japanese sans (formerly Zen Kaku Gothic New).
export const zenKakuGothic = Noto_Sans_JP({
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
