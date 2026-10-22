export interface Challenge {
  text: string;
  emoji: string;
}

export const challenges: Challenge[] = [
  { text: "Speak in an alien language for the next 30 seconds. No human words allowed!", emoji: "👽" },
  { text: "Do 5 star jumps while shouting 'I AM THE UNIVERSE!' at the top of your lungs.", emoji: "⭐" },
  { text: "Text someone a random space fact right now. No context. Just the fact.", emoji: "📱" },
  { text: "Balance on one foot for 15 seconds while pretending you're on the moon.", emoji: "🌙" },
  { text: "Draw a planet on a piece of paper in under 10 seconds. Show it to someone.", emoji: "🎨" },
  { text: "Give yourself a high five in the mirror and say 'You're a star!' with conviction.", emoji: "✋" },
  { text: "Make up a constellation using objects in your room. Name it something ridiculous.", emoji: "✨" },
  { text: "Write a 2-line poem about the moon. Right now. Don't think, just write!", emoji: "🌕" },
  { text: "Do your best astronaut impression: pretend gravity just doubled. Walk around!", emoji: "🚀" },
  { text: "Come up with a name for an imaginary planet and describe its climate in one sentence.", emoji: "🪐" },
  { text: "Write a one-star review of gravity. Be brutal.", emoji: "⭐" },
  { text: "If your pet (or imaginary pet) could talk, what would they say right now? Say it out loud!", emoji: "🐱" },
  { text: "Send a friend a meme. If you can't, imagine the perfect meme and describe it in detail.", emoji: "😂" },
  { text: "Close your eyes and pretend you're floating in space for 10 seconds. What do you see?", emoji: "🌌" },
  { text: "Invent a new ice cream flavor inspired by the galaxy. Name it and describe its toppings.", emoji: "🍦" },
];

export const sillyQuestions: string[] = [
  "If you could replace the moon with any object, what would it be and why?",
  "Do you think aliens have their own version of 'Netflix and chill'?",
  "If you had a personal theme song that played every time you entered a room, what would it be?",
  "Would you rather be able to breathe in space or walk on the sun without burning?",
  "If planets had personalities, which one would be the drama queen?",
  "You can only eat one food for the rest of your life, but it gives you a superpower. What food and what power?",
  "If you could be any celestial body (star, planet, comet, black hole), what would you be?",
  "Do you think the universe has a group chat? What's it called?",
  "If you could name a newly discovered galaxy, what would you call it?",
  "Would you rather time-travel to the Big Bang or the end of the universe? Why?",
  "If your mood were a weather pattern on a gas giant, what would today's forecast be?",
  "Would you rather fight one galaxy-sized chicken or a hundred chicken-sized galaxies?",
  "If you could teleport anywhere in the universe right now, where would you go?",
  "Do stars gossip about each other across light-years?",
  "What would your autobiography be titled if you were a comet?",
  "If you could collect one thing from space (like a souvenir), what would it be?",
  "What do you think happens at the center of a black hole? Make something up!",
  "If you were a planet, what would your rings be made of?",
  "What sound do you think a shooting star would make if it had a voice?",
  "Would you rather have a pet constellation or a pet moon? Describe them.",
];

export const miniGames = [
  {
    name: "Cosmic Coin Flip",
    emoji: "🪙",
    description: "Flip the cosmic coin and guess the outcome!",
  },
  {
    name: "Lucky Star Picker",
    emoji: "⭐",
    description: "Pick a star and see if it's your lucky one!",
  },
  {
    name: "Galaxy Rock Paper Scissors",
    emoji: "🎮",
    description: "Rock, paper, or scissors? Beat the universe!",
  },
];
