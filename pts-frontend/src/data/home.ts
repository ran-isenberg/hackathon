import {ImageSourcePropType} from 'react-native';

// Placeholder content for the fake Fire TV home screen.
// Titles/colors are fictional; no real posters are used.
export interface Poster {
  id: string;
  title: string;
  image: ImageSourcePropType;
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
  title: 'Road to re:Invent',
  badge: 'Season TWO',
  sub: 'Watch PURPLE Team WIN',
  cta: 'Learn more',
  color: '#6B4A1E',
};

export const posters: Poster[] = [
  {id: 'p1', title: 'CINDERFALL', image: require('../assets/poster1.jpg')},
  {
    id: 'p2',
    title: 'TURBO LAP: THE MOVIE',
    image: require('../assets/poster2.jpg'),
  },
  {id: 'p3', title: 'DARK HOUND', image: require('../assets/poster3.jpg')},
  {id: 'p4', title: 'THE WARD', image: require('../assets/poster4.jpg')},
  {id: 'p5', title: 'ALL HIS CREDIT', image: require('../assets/poster5.jpg')},
  {id: 'p6', title: 'HIGHWAY 9', image: require('../assets/poster6.jpg')},
];

export const apps: AppTile[] = [
  {id: 'netflix', name: 'NETFLIX', bg: '#141414', fg: '#E50914'},
  {id: 'prime', name: 'prime vedio', bg: '#1A98FF', fg: '#FFFFFF'},
  {id: 'a3', name: 'UTube', bg: '#F1F1F1', fg: '#CC0000'},
  {id: 'a4', name: 'Dizzy+', bg: '#0B2A4A', fg: '#FFFFFF'},
  {id: 'a5', name: 'tubo', bg: '#3A1C71', fg: '#FFFFFF'},
  {id: 'a6', name: 'pear tv', bg: '#0A0A0A', fg: '#FFFFFF'},
  {id: 'a7', name: 'Parakeet+', bg: '#1E5BFF', fg: '#FFFFFF'},
  {id: 'a8', name: 'hullo', bg: '#0A0A0A', fg: '#1CE783'},
  {id: 'a9', name: 'STARS', bg: '#0A0A0A', fg: '#FFFFFF'},
];
