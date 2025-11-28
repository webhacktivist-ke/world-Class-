import { Destination, BlogPost, SiteConfig } from './types';

export const INITIAL_CONFIG: SiteConfig = {
  siteName: "World Class",
  accentColor: "#d4af37", // Gold
  contactEmail: "concierge@worldclass.com"
};

export const INITIAL_DESTINATIONS: Destination[] = [
  {
    id: '1',
    title: 'Santorini Sunset',
    region: 'Greece',
    price: 4500,
    image: 'https://picsum.photos/id/400/800/600',
    description: 'Experience the world-famous sunsets of Oia from your private infinity pool.',
    features: ['Private Villa', 'Yacht Tour', 'Wine Tasting']
  },
  {
    id: '2',
    title: 'Kyoto Retreat',
    region: 'Japan',
    price: 3200,
    image: 'https://picsum.photos/id/401/800/600',
    description: 'Immerse yourself in ancient traditions, tea ceremonies, and cherry blossoms.',
    features: ['Ryokan Stay', 'Geisha Dinner', 'Temple Tours']
  },
  {
    id: '3',
    title: 'Maldives Escape',
    region: 'Maldives',
    price: 6800,
    image: 'https://picsum.photos/id/402/800/600',
    description: 'The ultimate barefoot luxury experience in an overwater bungalow.',
    features: ['All Inclusive', 'Seaplane Transfer', 'Spa Package']
  },
  {
    id: '4',
    title: 'Amalfi Coast',
    region: 'Italy',
    price: 5100,
    image: 'https://picsum.photos/id/403/800/600',
    description: 'Drive the scenic coastline and enjoy the finest Italian cuisine.',
    features: ['Convertible Rental', 'Cooking Class', 'Private Boat']
  }
];

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'Top 10 Hidden Gems in Europe',
    excerpt: 'Discover the secret spots that mostly locals know about.',
    author: 'Elena R.',
    date: 'Oct 12, 2023',
    image: 'https://picsum.photos/id/404/800/600',
    category: 'Guides'
  },
  {
    id: '2',
    title: 'Packing for Luxury: Essentials',
    excerpt: 'How to travel light without compromising on style.',
    author: 'James B.',
    date: 'Nov 05, 2023',
    image: 'https://picsum.photos/id/405/800/600',
    category: 'Tips'
  }
];
