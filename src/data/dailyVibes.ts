export const dailyVibes: string[] = [
  "Today's vibe: Radiant like a supernova. Nothing can dim your shine today. ✨",
  "Today's vibe: Calm as the dark side of the moon. Peace is your superpower. 🌙",
  "Today's vibe: Electrifying like a shooting star. Make a wish and chase it! 💫",
  "Today's vibe: Bold like a ringed planet. Own your space, stardust. 🪐",
  "Today's vibe: Gentle like stardust falling. Small steps, big magic. 🌟",
  "Today's vibe: Curious like a wandering comet. Explore something new today! ☄️",
  "Today's vibe: Grounded like Earth, dreaming like Neptune. Balance is key. 🌍",
  "Today's vibe: Sparkly like a fresh galaxy. Your energy is magnetic today! 🌌",
  "Today's vibe: Bold as a black hole. Pull in what you want, let nothing escape. 🕳️",
  "Today's vibe: Floating like a satellite. Observe, absorb, and enjoy the view. 🛰️",
  "Today's vibe: Glowing like a nebula. Your creativity is birthing new stars. 🌸",
  "Today's vibe: Drifting like cosmic dust. Sometimes the universe says 'just be.' ✨",
  "Today's vibe: Electric like the Northern Lights. Your energy colors the sky. 🌈",
  "Today's vibe: Fierce like a solar flare. Don't hold back that passion! ☀️",
  "Today's vibe: Serene as a distant galaxy. Beautiful, mysterious, and perfectly you. 🔭",
];

export function getDailyVibe(date: Date = new Date()): string {
  const dayOfYear = Math.floor(
    (date.getTime() - new Date(date.getFullYear(), 0, 0).getTime()) / 86400000
  );
  return dailyVibes[dayOfYear % dailyVibes.length];
}
