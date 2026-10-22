export interface GalaxyTheme {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  glow1: string;
  glow2: string;
  glow3: string;
  bgGradient: string;
  swatch: string;
}

export const themes: GalaxyTheme[] = [
  {
    id: 'nebula',
    name: 'Classic Nebula',
    primary: '168, 85, 247',
    secondary: '236, 72, 153',
    glow1: '168, 85, 247',
    glow2: '236, 72, 153',
    glow3: '59, 130, 246',
    bgGradient: 'radial-gradient(ellipse at top, #1c0e50 0%, #0a0420 40%, #060118 100%)',
    swatch: 'linear-gradient(135deg, #a855f7, #ec4899)',
  },
  {
    id: 'aurora',
    name: 'Aurora Borealis',
    primary: '16, 185, 129',
    secondary: '34, 211, 238',
    glow1: '16, 185, 129',
    glow2: '34, 211, 238',
    glow3: '59, 130, 246',
    bgGradient: 'radial-gradient(ellipse at top, #064e3b 0%, #042f2e 40%, #021518 100%)',
    swatch: 'linear-gradient(135deg, #10b981, #22d3ee)',
  },
  {
    id: 'sunset',
    name: 'Cosmic Sunset',
    primary: '251, 146, 60',
    secondary: '236, 72, 153',
    glow1: '251, 146, 60',
    glow2: '236, 72, 153',
    glow3: '239, 68, 68',
    bgGradient: 'radial-gradient(ellipse at top, #7c2d12 0%, #4a0e2e 40%, #1a0610 100%)',
    swatch: 'linear-gradient(135deg, #fb923c, #ec4899)',
  },
  {
    id: 'ice',
    name: 'Ice Galaxy',
    primary: '96, 165, 250',
    secondary: '167, 139, 250',
    glow1: '96, 165, 250',
    glow2: '167, 139, 250',
    glow3: '34, 211, 238',
    bgGradient: 'radial-gradient(ellipse at top, #1e3a5f 0%, #0c1b34 40%, #040814 100%)',
    swatch: 'linear-gradient(135deg, #60a5fa, #a78bfa)',
  },
  {
    id: 'rose',
    name: 'Rose Quartz',
    primary: '244, 114, 182',
    secondary: '251, 113, 133',
    glow1: '244, 114, 182',
    glow2: '251, 113, 133',
    glow3: '168, 85, 247',
    bgGradient: 'radial-gradient(ellipse at top, #5b1a3a 0%, #2e0a1c 40%, #14040d 100%)',
    swatch: 'linear-gradient(135deg, #f472b6, #fb7185)',
  },
  {
    id: 'emerald',
    name: 'Emerald Cosmos',
    primary: '52, 211, 153',
    secondary: '168, 85, 247',
    glow1: '52, 211, 153',
    glow2: '168, 85, 247',
    glow3: '59, 130, 246',
    bgGradient: 'radial-gradient(ellipse at top, #064e3b 0%, #1a0b3e 40%, #060118 100%)',
    swatch: 'linear-gradient(135deg, #34d399, #a855f7)',
  },
];
