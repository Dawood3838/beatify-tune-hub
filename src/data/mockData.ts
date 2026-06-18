export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  genre: string;
  duration: number;
  coverUrl: string;
  audioUrl: string;
  lyrics?: LyricLine[];
}

export interface LyricLine {
  time: number;
  text: string;
}

export interface Album {
  id: string;
  title: string;
  artist: string;
  coverUrl: string;
  genre: string;
  songs: Song[];
}

export const mockSongs: Song[] = [
  {
    id: "1",
    title: "Midnight Dreams",
    artist: "Luna Sky",
    album: "Nocturnal Waves",
    genre: "Electronic",
    duration: 245,
    coverUrl: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=400&fit=crop",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    lyrics: [
      { time: 0, text: "Under the stars tonight" },
      { time: 5, text: "We dance in the moonlight" },
      { time: 10, text: "Dreams floating away" },
      { time: 15, text: "In this midnight haze" },
      { time: 20, text: "Feel the rhythm in my soul" },
      { time: 25, text: "Let the music take control" },
    ]
  },
  {
    id: "2",
    title: "Electric Pulse",
    artist: "Neon Beats",
    album: "Digital Hearts",
    genre: "Electronic",
    duration: 198,
    coverUrl: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    lyrics: [
      { time: 0, text: "Feel the electric pulse" },
      { time: 4, text: "Running through the night" },
      { time: 8, text: "Neon lights shine so bright" },
      { time: 12, text: "We're alive tonight" },
    ]
  },
  {
    id: "3",
    title: "Summer Breeze",
    artist: "Coastal Vibes",
    album: "Sunset Sessions",
    genre: "Pop",
    duration: 215,
    coverUrl: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    lyrics: [
      { time: 0, text: "Summer breeze in the air" },
      { time: 5, text: "Dancing without a care" },
      { time: 10, text: "Golden rays on my skin" },
      { time: 15, text: "Let the good times begin" },
    ]
  },
  {
    id: "4",
    title: "Urban Nights",
    artist: "Metro Flow",
    album: "City Lights",
    genre: "Hip Hop",
    duration: 223,
    coverUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    lyrics: [
      { time: 0, text: "Walking through the urban maze" },
      { time: 4, text: "City lights in a purple haze" },
      { time: 8, text: "Stories told on every street" },
      { time: 12, text: "Feel the rhythm, feel the beat" },
    ]
  },
  {
    id: "5",
    title: "Acoustic Soul",
    artist: "River Stone",
    album: "Unplugged Sessions",
    genre: "Acoustic",
    duration: 267,
    coverUrl: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&h=400&fit=crop",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    lyrics: [
      { time: 0, text: "Just me and my guitar" },
      { time: 6, text: "Under the evening star" },
      { time: 12, text: "Singing from the heart" },
      { time: 18, text: "This is where we start" },
    ]
  },
  {
    id: "6",
    title: "Jazz at Midnight",
    artist: "The Blue Notes",
    album: "Smooth Evenings",
    genre: "Jazz",
    duration: 298,
    coverUrl: "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=400&h=400&fit=crop",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
    lyrics: [
      { time: 0, text: "Smooth jazz in the air" },
      { time: 7, text: "Saxophone melody so rare" },
      { time: 14, text: "Midnight conversations" },
      { time: 21, text: "Musical sensations" },
    ]
  },
  {
    id: "7",
    title: "Rock Anthem",
    artist: "Thunder Strike",
    album: "Electric Storm",
    genre: "Rock",
    duration: 256,
    coverUrl: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=400&h=400&fit=crop",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
    lyrics: [
      { time: 0, text: "Turn it up, feel the power" },
      { time: 4, text: "This is our finest hour" },
      { time: 8, text: "Rock and roll forever" },
      { time: 12, text: "We're in this together" },
    ]
  },
  {
    id: "8",
    title: "Classical Dawn",
    artist: "Symphony Orchestra",
    album: "Morning Light",
    genre: "Classical",
    duration: 342,
    coverUrl: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&h=400&fit=crop",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
  },
  {
    id: "9",
    title: "Blinding Lights",
    artist: "The Weeknd",
    album: "After Hours",
    genre: "Pop",
    duration: 200,
    coverUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&h=400&fit=crop",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
    lyrics: [
      { time: 0, text: "I've been tryna call" },
      { time: 3, text: "I've been on my own for long enough" },
      { time: 7, text: "Maybe you can show me how to love" },
      { time: 12, text: "I'm running out of time" },
    ]
  },
  {
    id: "10",
    title: "Levitating",
    artist: "Dua Lipa",
    album: "Future Nostalgia",
    genre: "Pop",
    duration: 203,
    coverUrl: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=400&fit=crop",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
    lyrics: [
      { time: 0, text: "If you wanna run away with me" },
      { time: 4, text: "I know a galaxy" },
      { time: 7, text: "And I can take you for a ride" },
      { time: 11, text: "I'm levitating" },
    ]
  },
  {
    id: "11",
    title: "As It Was",
    artist: "Harry Styles",
    album: "Harry's House",
    genre: "Pop",
    duration: 167,
    coverUrl: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400&h=400&fit=crop",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3",
    lyrics: [
      { time: 0, text: "Come on, Harry, we wanna say goodnight to you" },
      { time: 5, text: "In this world, it's just us" },
      { time: 9, text: "You know it's not the same as it was" },
    ]
  },
  {
    id: "12",
    title: "Heat Waves",
    artist: "Glass Animals",
    album: "Dreamland",
    genre: "Alternative",
    duration: 238,
    coverUrl: "https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=400&h=400&fit=crop",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3",
    lyrics: [
      { time: 0, text: "Road shimmer, wiggling the vision" },
      { time: 5, text: "Heat heat waves, I'm swimming in a mirror" },
      { time: 10, text: "Sometimes, all I think about is you" },
    ]
  },
  {
    id: "13",
    title: "Bad Habits",
    artist: "Ed Sheeran",
    album: "=",
    genre: "Pop",
    duration: 231,
    coverUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3",
    lyrics: [
      { time: 0, text: "Every time you come around" },
      { time: 4, text: "You know I can't say no" },
      { time: 8, text: "My bad habits lead to you" },
    ]
  },
  {
    id: "14",
    title: "Anti-Hero",
    artist: "Taylor Swift",
    album: "Midnights",
    genre: "Pop",
    duration: 200,
    coverUrl: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=400&h=400&fit=crop",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3",
    lyrics: [
      { time: 0, text: "I have this thing where I get older" },
      { time: 4, text: "But just never wiser" },
      { time: 8, text: "It's me, hi, I'm the problem, it's me" },
    ]
  },
  {
    id: "15",
    title: "Flowers",
    artist: "Miley Cyrus",
    album: "Endless Summer Vacation",
    genre: "Pop",
    duration: 200,
    coverUrl: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=400&h=400&fit=crop",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3",
    lyrics: [
      { time: 0, text: "We were good, we were gold" },
      { time: 4, text: "Kinda dream that can't be sold" },
      { time: 8, text: "I can buy myself flowers" },
      { time: 12, text: "I can love me better than you can" },
    ]
  },
];

export const mockAlbums: Album[] = [
  {
    id: "alb1",
    title: "Nocturnal Waves",
    artist: "Luna Sky",
    coverUrl: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=400&fit=crop",
    genre: "Electronic",
    songs: [mockSongs[0], mockSongs[1]]
  },
  {
    id: "alb2",
    title: "Sunset Sessions",
    artist: "Coastal Vibes",
    coverUrl: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop",
    genre: "Pop",
    songs: [mockSongs[2]]
  },
  {
    id: "alb3",
    title: "City Lights",
    artist: "Metro Flow",
    coverUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop",
    genre: "Hip Hop",
    songs: [mockSongs[3]]
  },
  {
    id: "alb4",
    title: "Unplugged Sessions",
    artist: "River Stone",
    coverUrl: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&h=400&fit=crop",
    genre: "Acoustic",
    songs: [mockSongs[4]]
  },
  {
    id: "alb5",
    title: "Smooth Evenings",
    artist: "The Blue Notes",
    coverUrl: "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=400&h=400&fit=crop",
    genre: "Jazz",
    songs: [mockSongs[5]]
  },
  {
    id: "alb6",
    title: "Electric Storm",
    artist: "Thunder Strike",
    coverUrl: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=400&h=400&fit=crop",
    genre: "Rock",
    songs: [mockSongs[6]]
  },
];

export const genres = ["All", "Electronic", "Pop", "Hip Hop", "Rock", "Jazz", "Classical", "Acoustic", "Alternative"];
