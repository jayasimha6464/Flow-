export interface ReelLayer {
  id: string;
  username: string;
  caption: string;
  likes: number;
  content: string; // placeholder URL or image path
}

export interface Reel {
  id: string;
  layers: ReelLayer[];
}

export const mockReels: Reel[] = [
  {
    id: 'reel-1',
    layers: [
      {
        id: 'layer-1-1',
        username: 'alex_creates',
        caption: 'Morning coffee ☕ Best way to start the day',
        likes: 1234,
        content: 'https://via.placeholder.com/400x700/FF6B6B/FFFFFF?text=Layer+1',
      },
      {
        id: 'layer-1-2',
        username: 'alex_creates',
        caption: 'Time to code some magic 💻✨',
        likes: 856,
        content: 'https://via.placeholder.com/400x700/4ECDC4/FFFFFF?text=Layer+2',
      },
    ],
  },
  {
    id: 'reel-2',
    layers: [
      {
        id: 'layer-2-1',
        username: 'luna_photos',
        caption: 'Sunset at the beach 🌅',
        likes: 3421,
        content: 'https://via.placeholder.com/400x700/95E1D3/FFFFFF?text=Layer+1',
      },
      {
        id: 'layer-2-2',
        username: 'luna_photos',
        caption: 'Golden hour magic ✨',
        likes: 2156,
        content: 'https://via.placeholder.com/400x700/F38181/FFFFFF?text=Layer+2',
      },
      {
        id: 'layer-2-3',
        username: 'luna_photos',
        caption: 'Night sky adventures 🌙',
        likes: 1678,
        content: 'https://via.placeholder.com/400x700/AA96DA/FFFFFF?text=Layer+3',
      },
    ],
  },
  {
    id: 'reel-3',
    layers: [
      {
        id: 'layer-3-1',
        username: 'tech_enthusiast',
        caption: 'New gadget unboxing 📦',
        likes: 2345,
        content: 'https://via.placeholder.com/400x700/FCBAD3/FFFFFF?text=Layer+1',
      },
    ],
  },
  {
    id: 'reel-4',
    layers: [
      {
        id: 'layer-4-1',
        username: 'fitness_journey',
        caption: 'Morning workout 💪 Push your limits!',
        likes: 1892,
        content: 'https://via.placeholder.com/400x700/A8D8EA/FFFFFF?text=Layer+1',
      },
      {
        id: 'layer-4-2',
        username: 'fitness_journey',
        caption: 'Feeling strong today! 🔥',
        likes: 1567,
        content: 'https://via.placeholder.com/400x700/AA96DA/FFFFFF?text=Layer+2',
      },
    ],
  },
  {
    id: 'reel-5',
    layers: [
      {
        id: 'layer-5-1',
        username: 'food_explorer',
        caption: 'Homemade pasta 🍝 Absolutely delicious',
        likes: 4521,
        content: 'https://via.placeholder.com/400x700/FFD3B6/FFFFFF?text=Layer+1',
      },
      {
        id: 'layer-5-2',
        username: 'food_explorer',
        caption: 'Fresh ingredients make all the difference 🌿',
        likes: 3456,
        content: 'https://via.placeholder.com/400x700/FFAAA5/FFFFFF?text=Layer+2',
      },
      {
        id: 'layer-5-3',
        username: 'food_explorer',
        caption: 'Plating is an art form 🎨',
        likes: 2987,
        content: 'https://via.placeholder.com/400x700/FF8B94/FFFFFF?text=Layer+3',
      },
    ],
  },
  {
    id: 'reel-6',
    layers: [
      {
        id: 'layer-6-1',
        username: 'travel_bug',
        caption: 'Exploring the city streets 🏙️',
        likes: 2134,
        content: 'https://via.placeholder.com/400x700/B5EAD7/FFFFFF?text=Layer+1',
      },
      {
        id: 'layer-6-2',
        username: 'travel_bug',
        caption: 'Hidden gems everywhere! 💎',
        likes: 1876,
        content: 'https://via.placeholder.com/400x700/C7CEEA/FFFFFF?text=Layer+2',
      },
    ],
  },
  {
    id: 'reel-7',
    layers: [
      {
        id: 'layer-7-1',
        username: 'art_studio',
        caption: 'Oil painting session in progress 🎨',
        likes: 1654,
        content: 'https://via.placeholder.com/400x700/FFDDC1/FFFFFF?text=Layer+1',
      },
    ],
  },
  {
    id: 'reel-8',
    layers: [
      {
        id: 'layer-8-1',
        username: 'music_lover',
        caption: 'Studio vibes ✨🎵',
        likes: 2876,
        content: 'https://via.placeholder.com/400x700/E2F0CB/FFFFFF?text=Layer+1',
      },
      {
        id: 'layer-8-2',
        username: 'music_lover',
        caption: 'New track dropping soon 🔥',
        likes: 2145,
        content: 'https://via.placeholder.com/400x700/B4FBB4/FFFFFF?text=Layer+2',
      },
      {
        id: 'layer-8-3',
        username: 'music_lover',
        caption: 'Making magic happen 🎧',
        likes: 1923,
        content: 'https://via.placeholder.com/400x700/FFE5B4/FFFFFF?text=Layer+3',
      },
    ],
  },
  {
    id: 'reel-9',
    layers: [
      {
        id: 'layer-9-1',
        username: 'nature_walks',
        caption: 'Forest hiking adventure 🌲',
        likes: 3214,
        content: 'https://via.placeholder.com/400x700/D4A5A5/FFFFFF?text=Layer+1',
      },
    ],
  },
  {
    id: 'reel-10',
    layers: [
      {
        id: 'layer-10-1',
        username: 'gaming_pro',
        caption: 'Epic gaming session! 🎮',
        likes: 2456,
        content: 'https://via.placeholder.com/400x700/9B9B9B/FFFFFF?text=Layer+1',
      },
      {
        id: 'layer-10-2',
        username: 'gaming_pro',
        caption: 'That was insane! 🔥',
        likes: 1987,
        content: 'https://via.placeholder.com/400x700/6F6F6F/FFFFFF?text=Layer+2',
      },
    ],
  },
];
