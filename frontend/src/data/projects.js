/**
 * Shared project data — used by RealSoftwareChapter (the full cinematic
 * showcase) and QuickView (the condensed recruiter-friendly summary), so the
 * two stay in sync instead of drifting apart as projects are added.
 */

export const flagshipProjects = [
  {
    id: 'kaamkarwao',
    title: 'KaamKarwao',
    tagline: 'Gig-Economy Service Marketplace',
    desc: 'A mobile service booking platform connecting seekers with skilled workers via real-time bidding radar, Leaflet location engine, MMKV storage, and 17 admin control modules.',
    tech: ['React Native', 'Expo SDK 54', 'TanStack Query', 'Leaflet', 'MMKV'],
    videoUrl: 'https://github.com/user-attachments/assets/ae363c29-7017-44c1-b0b6-7505cb8d7bcd',
    repo: 'https://github.com/Shawaiz788/KaamKarwao',
    highlights: [
      'Full 17-Module Admin Control Panel',
      'Instant-Mount Leaflet & OpenStreetMap location search',
      'Real-time service provider bidding radar and messaging',
      'Progressive Step Auth with SecureStore session encryption'
    ],
    accent: '#d4a359',
    visual: 'map'
  },
  {
    id: 'music-streaming',
    title: 'Android Music Streaming',
    tagline: 'Native Android Audio App',
    desc: 'Native Android music player built with Java, ExoPlayer/Media3, custom PlayerManager singleton, AudD Shazam audio recognition, and SQLite caching.',
    tech: ['Android Studio', 'Java', 'ExoPlayer', 'AudD API', 'SQLite'],
    repo: 'https://github.com/Shawaiz788/android-music-streaming-starter',
    highlights: [
      'Custom PlayerManager singleton for background audio lifecycle',
      'Real-time song catalog powered by Firebase',
      'Shazam Mode audio recognition with AudD API'
    ],
    accent: '#10b981',
    visual: 'audio'
  },
  {
    id: 'rn-camera',
    title: 'React Native Camera App',
    tagline: 'Custom Camera Platform',
    desc: 'Mobile camera application with VisionCamera v4, curved radial zoom controls (1x to 5x), torch strobe capture, and Expo Media Library integration.',
    tech: ['React Native', 'VisionCamera v4', 'Expo Router', 'Media Library'],
    videoUrl: 'https://github.com/user-attachments/assets/4e0989c6-05b6-4b9f-83ee-a1f6b109d91b',
    repo: 'https://github.com/Shawaiz788/ReactNative-Camera-App',
    highlights: [
      'Curved radial zoom controls (1x → 5x)',
      'Torch strobe capture',
      'VisionCamera v4 low-latency preview'
    ],
    accent: '#38bdf8',
    visual: 'camera'
  },
  {
    id: 'firetv-podcast',
    title: 'FireTV / VegaOS',
    tagline: 'Smart TV Podcast App',
    desc: 'Cross-platform Smart TV podcast streaming application built as a Yarn Workspaces monorepo with D-pad remote focus navigation.',
    tech: ['React Native', 'Expo TV', 'FireTV', 'VegaOS', 'Monorepo'],
    videoUrl: 'https://github.com/user-attachments/assets/54e3b5af-c778-45c0-8ceb-223d5ed6cd1a',
    repo: 'https://github.com/Shawaiz788/Expo-VegaOs-Podcast-FireTV-App',
    highlights: [
      'Yarn Workspaces monorepo — FireTV, Android TV, Web',
      'D-pad remote focus navigation',
      'TV-optimized leanback UI'
    ],
    accent: '#a855f7',
    visual: 'tv'
  }
];

export const otherProjects = [
  {
    id: 'neem-bert-hakeem',
    title: 'Neem-Bert-Hakeem',
    category: 'AI / NLP',
    tagline: 'AI Healthcare Consultation',
    desc: 'Fine-tuned BERT transformer models for medical question-answering, symptom evaluation, and personalized herbal advice.',
    tech: ['Python', 'BERT / Transformers', 'Flask', 'NLP'],
    repo: 'https://github.com/Shawaiz788/Neem-Bert-Hakeem',
    highlights: ['Fine-tuned BERT for medical QA', 'Symptom evaluation NLP pipeline']
  },
  {
    id: 'friendsly',
    title: 'FriendsLy',
    category: 'Full-Stack',
    tagline: 'Privacy-First Social Matcher',
    desc: 'Social discovery platform enabling users to match over shared interests without continuous GPS tracking.',
    tech: ['React', 'TypeScript', 'Vite', 'Supabase'],
    repo: 'https://github.com/Shawaiz788/FriendsLy',
    highlights: ['Privacy-first proximity matching', 'Social Aura broadcasting moods']
  },
  {
    id: 'codeack',
    title: 'CodeAck',
    category: 'Full-Stack',
    tagline: 'Competitive Coding Platform',
    desc: 'Full-stack practice platform with problem directory, live code evaluation, and PostgreSQL backend.',
    tech: ['Next.js', 'NestJS', 'PostgreSQL', 'Supabase'],
    repo: 'https://github.com/AhmedNasir7/Codeack-SDA_Project.git'
  },
  {
    id: 'sudoku',
    title: 'Sudoku Game',
    category: 'x86 Assembly',
    tagline: 'Playable DOS Emulator',
    desc: 'Low-level Sudoku solver & game compiled from x86 Assembly, playable directly in browser via JS-DOS emulator.',
    tech: ['x86 Assembly', 'DOS', 'JS-DOS'],
    playable: true,
    downloadLink: '/suduko.asm',
    downloadLabel: 'Download .asm'
  },
  {
    id: 'bingo',
    title: 'Bingo Game',
    category: 'C++',
    tagline: 'Systems & Playable Web App',
    desc: 'Two-player Bingo game derived from C++ console codebase with local state, score tracking, and turn validation.',
    tech: ['C++', 'React'],
    playable: true,
    downloadLink: '/BINGO.cpp',
    downloadLabel: 'Download .cpp'
  },
  {
    id: 'bank-cpp',
    title: 'Banking System',
    category: 'C++',
    tagline: 'OOP Systems Design',
    desc: 'Object-oriented banking system with accounts, card management, transaction processing, and persistent file state.',
    tech: ['C++', 'OOP', 'File Persistence'],
    downloadLink: '/bank.cpp',
    downloadLabel: 'Download bank.cpp'
  },
  {
    id: 'fitness-cpp',
    title: 'Fitness Tracker',
    category: 'C++',
    tagline: 'Console App',
    desc: 'Console fitness application with profile management, workout guidance, progress calculations, and file storage.',
    tech: ['C++', 'OOP', 'File Persistence'],
    downloadLink: '/fitness.cpp',
    downloadLabel: 'Download fitness.cpp'
  }
];
