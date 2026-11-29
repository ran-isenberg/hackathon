import {ImageSourcePropType} from 'react-native';

// Fictional parody series. Descriptions are the "content" the assistant will
// later read to ask questions, so keep them story-like.
export interface Episode {
  id: string;
  title: string;
  desc: string;
  rating: string;
  duration: string;
  date: string;
  image: ImageSourcePropType;
}

export const seriesTitle = 'Downton Abbey';

export const primeNav = [
  'Home',
  'Movies',
  'TV shows',
  'Sports',
  'News',
  'Live TV',
];

export const primeTabs = ['Episodes', 'Related', 'Details', 'Explore & Shop'];

export const episodes: Episode[] = [
  {
    id: 'e1',
    title: '1. Downton Abbey: Original UK Version\nEpisode 1',
    desc: "The lives of the Crawley family and Downton Abbey's servants are changed for ever when the heir to the estate is lost at sea.",
    rating: 'TV-14',
    duration: '1 h 8 min',
    date: 'Jan 8, 2011',
    image: require('../assets/ep1.jpg'),
  },
  {
    id: 'e2',
    title: '2. Downton Abbey: Original UK Version\nEpisode 2',
    desc: 'Everyone is anxious at the arrival of Matthew Crawley, the heir presumptive.',
    rating: 'TV-14',
    duration: '50min',
    date: 'Jan 8, 2011',
    image: require('../assets/ep2.jpg'),
  },
  {
    id: 'e3',
    title: '3. Downton Abbey: Original UK Version\nEpisode 3',
    desc: "Cora's attempts at matchmaking and dashed when Mary is smitten not by intended target.",
    rating: 'TV-14',
    duration: '50min',
    date: 'Jan 15, 2011',
    image: require('../assets/ep3.jpg'),
  },
  {
    id: 'e4',
    title: '4. Downton Abbey: Original UK Version\nEpisode 4',
    desc: 'The Dowager hears a rumor about the cousin and decides to investigate it herself, with tea and a sharp tongue.',
    rating: 'TV-14',
    duration: '50min',
    date: 'Jan 22, 2011',
    image: require('../assets/ep4.jpg'),
  },
  {
    id: 'e5',
    title: '5. Downton Abbey: Original UK Version\nEpisode 5',
    desc: 'A village flower show turns into a rivalry between the abbey and the neighbors. A prize cabbage goes missing.',
    rating: 'TV-14',
    duration: '50min',
    date: 'Jan 29, 2011',
    image: require('../assets/ep5.jpg'),
  },
  {
    id: 'e6',
    title: '6. Downton Abbey: Original UK Version\nEpisode 6',
    desc: 'A letter arrives for the new footman. Downstairs, everyone has a theory about who sent it and why.',
    rating: 'TV-14',
    duration: '50min',
    date: 'Feb 5, 2011',
    image: require('../assets/ep6.jpg'),
  },
  {
    id: 'e7',
    title: '7. Downton Abbey: Original UK Version\nEpisode 7',
    desc: 'The season ends at a grand dinner. The cousin makes an announcement, and the heir finally walks through the door.',
    rating: 'TV-14',
    duration: '1 h 30 min',
    date: 'Feb 12, 2011',
    image: require('../assets/ep7.jpg'),
  },
];
