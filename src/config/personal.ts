/**
 * ═══════════════════════════════════════════════════════════════════════════
 * PERSONAL BIRTHDAY CONFIGURATION
 * Edit this file to customize the entire experience.
 * ═══════════════════════════════════════════════════════════════════════════
 */

export type Memory = {
  id: string
  /** Display date on the timeline, e.g. "June 2024" */
  date: string
  caption: string
  /**
   * Put photos in /public/photos/ then set e.g. "/photos/us-1.jpg"
   * Leave empty to show an elegant placeholder (never a fake couple photo).
   */
  image: string
}

export type FlipCard = {
  id: string
  icon: 'smile' | 'heart' | 'star' | 'wish' | 'secret'
  title: string
  message: string
}

/** Public files live under the site base (for example /birthday/ on GitHub Pages). */
function photo(file: string) {
  return `${import.meta.env.BASE_URL}photos/${file}`
}

export const personal = {
  senderName: 'Gezahegn',
  /** First name used in greetings */
  receiverName: 'Mihiret',
  /** Nickname — shown as a soft line in the hero */
  receiverNickname: 'Mercy',
  receiverFullName: 'Mihiret Dejene',

  photos: {
    mercy: photo('mercy-portrait.jpg'),
    mercySmile: photo('mercy-hoodie.jpg'),
    us: photo('us-close.jpg'),
  },

  /** ISO date YYYY-MM-DD. Leave empty to skip the countdown. */
  birthdayDate: '' as string,

  birthdayMessage:
    'Make a wish, Mihiret. May this year be as kind to you as you are to the world.',

  loveLetter: `My dearest Mihiret,

Mercy.

There are names I say out loud, and names I keep in the quiet of my chest. Yours live in both places. Mihiret. Mercy. The woman who turned ordinary days into something I want to protect.

If I could give this birthday a shape, it would not be cake or lights or even this little world I built for you. It would be the feeling of arriving somewhere safe. That is what you are to me. A place my heart recognizes.

I love the way you exist in the world — your softness, your strength, and the light you do not even notice you are carrying. I love your smile because it finds me even when I am tired. I love your heart because it is honest, and rare, and mine to cherish, never to take for granted.

I do not have enough paper for every quiet thank you. Thank you for choosing me. Thank you for being someone I still look at with wonder. Thank you for the future we are walking toward, even on the days we take it slowly.

On this birthday I wish you peace that stays, joy that surprises you, success that feels like your own, and a love — my love — that never becomes small.

You are my favorite person in every language I know.

Yours, in this life and in every gentle tomorrow,`,

  memories: [
    {
      id: 'm1',
      date: 'I. This smile',
      caption:
        'Mihiret, this is the face I would choose in every lifetime. Soft, bright, and completely you.',
      image: photo('mercy-hoodie.jpg'),
    },
    {
      id: 'm2',
      date: 'II. Close',
      caption:
        'Your head on my shoulder. Gravel under us, the world a little noisy, and still — this is home.',
      image: photo('us-close.jpg'),
    },
    {
      id: 'm3',
      date: 'III. Playful',
      caption:
        'Green fields, a wide sky, and you making that face. Mercy, never stop being this alive.',
      image: photo('us-fields.jpg'),
    },
    {
      id: 'm4',
      date: 'IV. Your joy',
      caption:
        'That laugh. That sweater. That day we were simply happy, and I got to stand next to it.',
      image: photo('us-smile.jpg'),
    },
    {
      id: 'm5',
      date: 'V. Quiet',
      caption:
        'Lying on the grass, looking at the same sky. I did not need a plan. I only needed you here.',
      image: photo('us-grass.jpg'),
    },
    {
      id: 'm6',
      date: 'VI. Mihiret',
      caption:
        'If anyone asked why I built this whole world for your birthday, I would just show them this.',
      image: photo('mercy-portrait.jpg'),
    },
  ] satisfies Memory[],

  cards: [
    {
      id: 'c1',
      icon: 'smile',
      title: 'Your Smile',
      message: 'Your smile has a way of making even my hardest days feel lighter.',
    },
    {
      id: 'c2',
      icon: 'heart',
      title: 'Your Beautiful Heart',
      message:
        'The most beautiful thing about you is not just how you look, but who you are.',
    },
    {
      id: 'c3',
      icon: 'star',
      title: 'My Favorite Person',
      message: 'Out of all the people in this world, you are the one I would choose again.',
    },
    {
      id: 'c4',
      icon: 'wish',
      title: 'My Wish for You',
      message:
        'May this new year of your life bring you happiness, peace, success, and everything your beautiful heart dreams of.',
    },
    {
      id: 'c5',
      icon: 'secret',
      title: 'A Little Secret',
      message: 'Even this website cannot contain everything I want to tell you.',
    },
  ] satisfies FlipCard[],

  secretSurprise:
    'Mercy, Mihiret — if you ever forget how deeply you are loved, come back to this page. I meant every word.',

  /**
   * Optional audio file in /public, e.g. "/music.mp3"
   * Leave empty to use the built-in original ambient score (no autoplay).
   */
  musicSrc: '',
} as const

export type PersonalConfig = typeof personal
