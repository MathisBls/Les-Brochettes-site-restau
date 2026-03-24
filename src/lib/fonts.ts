import localFont from 'next/font/local'

export const playfair = localFont({
  src: [
    {
      path: '../fonts/PlayfairDisplay-Variable.ttf',
      style: 'normal',
    },
    {
      path: '../fonts/PlayfairDisplay-Italic-Variable.ttf',
      style: 'italic',
    },
  ],
  variable: '--font-playfair',
  display: 'swap',
  preload: true,
})

export const dmSans = localFont({
  src: [
    {
      path: '../fonts/DMSans-Variable.ttf',
      style: 'normal',
    },
    {
      path: '../fonts/DMSans-Italic-Variable.ttf',
      style: 'italic',
    },
  ],
  variable: '--font-dm-sans',
  display: 'swap',
  preload: true,
})
