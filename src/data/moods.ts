export interface Mood {
  id: string;
  label: string;
  emoji: string;
  color: string;
  messages: string[];
}

export const moods: Mood[] = [
  {
    id: 'happy',
    label: 'Happy',
    emoji: '😊',
    color: '#fbbf24',
    messages: [
      "The stars are literally sparkling just for you today! Your joy is contagious—spread it like cosmic glitter across the universe. ✨",
      "A happy heart is the most powerful star in the galaxy. Keep shining, you beautiful supernova of positivity!",
      "The universe is smiling with you right now. Every atom in your body is doing a little dance of joy. Keep that energy—it's your superpower!",
      "When you're happy, the whole cosmos lights up a little brighter. You're basically the sun's favorite cousin today.",
      "Joy is your natural state, stardust! Ride that wave and let your happiness ripple across galaxies.",
    ],
  },
  {
    id: 'sad',
    label: 'Sad',
    emoji: '😢',
    color: '#60a5fa',
    messages: [
      "Even the brightest stars have dark spots. It's okay to feel dim today—you're still a star, and tomorrow you'll glow again. 🌟",
      "The universe has plenty of space for your tears. Every single one is valid. Take your time, stardust.",
      "Saturn has rings, and you have feelings—both are beautiful and both take time to form. Be gentle with yourself today.",
      "You're not alone in the dark. There are billions of stars out there, and every single one has felt dim before. You will shine again.",
      "It's okay to orbit slowly right now. Even the moon takes its time. Your feelings matter, and so do you.",
    ],
  },
  {
    id: 'bored',
    label: 'Bored',
    emoji: '😑',
    color: '#a78bfa',
    messages: [
      "Boredom is just the universe's way of saying 'hey, there's an adventure waiting for you!' Go explore something new! 🚀",
      "The cosmos is full of wonders and you're sitting there bored? Go outside and look up! The stars are throwing a party tonight!",
      "Boredom is the empty space before creativity explodes. Fill it with something silly! Draw a star, sing to a plant, do a little dance!",
      "Even comets get bored drifting through space—until they find a new orbit. Time to find your next adventure, stardust!",
      "The universe is literally expanding—maybe you should too! Try something new today. Even the tiniest spark of curiosity counts.",
    ],
  },
  {
    id: 'anxious',
    label: 'Anxious',
    emoji: '😰',
    color: '#f472b6',
    messages: [
      "Take a deep breath. Imagine floating in a calm, quiet nebula. You are safe, you are held by the universe, and this feeling will pass. 🌌",
      "Anxiety is just your inner astronaut feeling turbulence. The flight will smooth out. Breathe in starlight, breathe out static.",
      "You are floating in a vast, peaceful universe. Your worries are tiny compared to your strength. You've survived every single day so far—100% success rate!",
      "The universe doesn't rush. Planets don't panic. Stars don't stress. Take a page from the cosmos: slow down, breathe, trust your orbit.",
      "Even the largest galaxies started as tiny, wobbly clouds of dust. You're allowed to feel overwhelmed—you're also allowed to be okay.",
    ],
  },
  {
    id: 'excited',
    label: 'Excited',
    emoji: '🤩',
    color: '#ec4899',
    messages: [
      "The universe is literally buzzing with your excitement! Channel that energy—you're a shooting star right now! Don't stop, keep glowing! 💫",
      "Excited energy is your rocket fuel! The universe can feel your enthusiasm vibrating through spacetime. Use it wisely, little comet!",
      "You're a supernova of excitement right now! The whole galaxy wants to know what's got you so lit up. Share that energy!",
      "Excitement is the universe saying 'YES, this is it!' Follow that feeling—it's pointing you toward something wonderful.",
      "You're practically vibrating at the frequency of joy! The universe loves your enthusiasm. Keep that spark alive—it's contagious!",
    ],
  },
];
