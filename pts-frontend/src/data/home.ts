// Placeholder content for the fake Fire TV home screen.
// Titles/colors are fictional; no real posters are used.
export interface Poster {
  id: string;
  title: string;
  color: string;
}

export interface AppTile {
  id: string;
  name: string;
  bg: string;
  fg: string;
}

export const navItems = [
  {id: 'menu', glyph: '☰', label: 'Menu'},
  {id: 'search', glyph: '⌕', label: 'Search'},
  {id: 'home', glyph: '⌂', label: 'Home'},
  {id: 'movies', glyph: '▣', label: 'Movies'},
  {id: 'tv', glyph: '▶', label: 'TV'},
  {id: 'sports', glyph: '◎', label: 'Sports'},
  {id: 'news', glyph: '▤', label: 'News'},
  {id: 'live', glyph: '◫', label: 'Live TV'},
];

export const hero = {
  title: 'WASTELAND',
  badge: 'SEASON TWO',
  sub: 'WATCH NOW',
  cta: 'Learn more',
  color: '#6B4A1E',
};

export const posters: Poster[] = [
  {id: 'p1', title: 'EMBER', color: '#7A3B22'},
  {id: 'p2', title: 'GRAND PRIX', color: '#3C5A8A'},
  {id: 'p3', title: 'DARK PACK', color: '#3E4A3A'},
  {id: 'p4', title: 'THE CLINIC', color: '#2F4F6F'},
  {id: 'p5', title: 'ALL HER FAULT', color: '#8A6B5B'},
  {id: 'p6', title: 'HIGHWAY', color: '#5A4A2A'},
];

export const apps: AppTile[] = [
  {id: 'netflix', name: 'NETFLIX', bg: '#141414', fg: '#E50914'},
  {id: 'a2', name: 'prime video', bg: '#1A98FF', fg: '#FFFFFF'},
  {id: 'a3', name: 'YouTube', bg: '#F1F1F1', fg: '#CC0000'},
  {id: 'a4', name: 'Disney+', bg: '#0B2A4A', fg: '#FFFFFF'},
  {id: 'a5', name: 'tubi', bg: '#3A1C71', fg: '#FFFFFF'},
  {id: 'a6', name: 'tv', bg: '#0A0A0A', fg: '#FFFFFF'},
  {id: 'a7', name: 'Paramount+', bg: '#1E5BFF', fg: '#FFFFFF'},
  {id: 'a8', name: 'hulu', bg: '#0A0A0A', fg: '#1CE783'},
  {id: 'a9', name: 'STARZ', bg: '#0A0A0A', fg: '#FFFFFF'},
];
