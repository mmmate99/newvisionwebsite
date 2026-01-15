export interface BlogPost {
  id: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  readTime: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  content: {
    intro: string;
    sections: {
      heading: string;
      text: string;
      image?: string;
      videoUrl?: string;
    }[];
  };
  tags: string[];
}

export const blogPosts: BlogPost[] = [
  {
    id: 'dev-update-combat-system',
    date: 'JAN 10, 2026',
    title: 'Dev Update: Combat System Redesign',
    excerpt: 'We\'ve been hard at work refining the combat mechanics to make every encounter feel more dynamic and responsive...',
    image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=1200',
    readTime: '5 min read',
    author: {
      name: 'Alex Morgan',
      role: 'Creative Director',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200',
    },
    content: {
      intro: 'Hey everyone! We\'re back with another development update for Eithria, and this month has been packed with exciting progress. We\'ve been laying the groundwork for key gameplay systems and refining our combat mechanics. Let\'s dive into the details!',
      sections: [
        {
          heading: 'Core Combat Prototyping',
          text: 'This month, we began prototyping several new combat features, including combo systems, parrying mechanics, and special abilities. While these systems are still in their early stages, they are already functional and playable, allowing us to start testing our core gameplay loops and identifying what\'s working and what\'s not.',
          image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200',
        },
        {
          heading: 'Dynamic Enemy AI',
          text: 'Currently, enemies feature adaptive AI that responds to player behavior. They can detect your combat style and adjust their tactics accordingly. If you\'re aggressive, they become more defensive. If you use stealth, they become more alert and patrol more carefully.',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        },
        {
          heading: 'Weapon Variety and Feel',
          text: 'We\'ve implemented multiple weapon types, each with unique movesets and special abilities. Swords offer balanced combat, axes provide heavy damage with slower attacks, and daggers allow for quick, agile strikes. Each weapon type completely changes how you approach combat encounters.',
          image: 'https://images.unsplash.com/photo-1595433707802-6b2626ef1c91?q=80&w=1200',
        },
        {
          heading: 'What\'s Next',
          text: 'Exciting milestones are on the horizon! We aim to start uploading playtests to Steam and testing the game directly from there. Additionally, a brand-new teaser trailer is in the works, giving you a fresh look at the world we\'re building!',
        },
      ],
    },
    tags: ['Combat', 'Gameplay', 'AI', 'Weapons'],
  },
  {
    id: 'expanding-world-gameplay',
    date: 'DEC 28, 2025',
    title: 'Forging Ahead: Expanding the World and Refining Gameplay',
    excerpt: 'Discover the new regions we\'re adding to Wesimare and the stories they hold...',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1200',
    readTime: '8 min read',
    author: {
      name: 'Emma Wilson',
      role: 'Lead Writer',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200',
    },
    content: {
      intro: 'The world of Wesimare is growing! This month we\'ve been expanding the game world with new regions, each with its own unique atmosphere, challenges, and secrets to discover.',
      sections: [
        {
          heading: 'The Shadowfen Marshes',
          text: 'A dark, mysterious wetland filled with dangerous creatures and ancient ruins. Players will need to navigate carefully through poisonous mists and treacherous waters. Hidden within are fragments of an ancient civilization that hold clues to Wesimare\'s past.',
          image: 'https://images.unsplash.com/photo-1511447333015-45b65e60f6d5?q=80&w=1200',
        },
        {
          heading: 'The Crystal Peaks',
          text: 'Towering mountains made of luminescent crystal formations. These peaks are home to mystical beings and provide breathtaking vistas. The harsh environment and altitude challenges will test players\' survival skills and resource management.',
          image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1200',
        },
        {
          heading: 'Environmental Storytelling',
          text: 'Each location tells its own story through environmental details, NPC interactions, and discoverable lore items. We want players to feel like archaeologists uncovering the history of a living, breathing world.',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        },
        {
          heading: 'Player Feedback Integration',
          text: 'We\'ve been listening closely to early playtester feedback and incorporating suggestions into our world design. The community has been instrumental in helping us refine quest structures and improve navigation systems.',
        },
      ],
    },
    tags: ['World Design', 'Environment', 'Exploration', 'Lore'],
  },
  {
    id: 'magic-system-deep-dive',
    date: 'DEC 15, 2025',
    title: 'Magic System Deep Dive',
    excerpt: 'An in-depth look at how the arcane arts work in Eithria and the philosophy behind our magic design...',
    image: 'https://images.unsplash.com/photo-1579373903781-fd5c0c30c4cd?q=80&w=1200',
    readTime: '10 min read',
    author: {
      name: 'Sarah Chen',
      role: 'Lead Programmer',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200',
    },
    content: {
      intro: 'Magic in Eithria isn\'t just about throwing fireballs. Our magic system is designed to be strategic, versatile, and deeply integrated with the game\'s lore and world-building.',
      sections: [
        {
          heading: 'The Three Schools of Magic',
          text: 'Elemental Magic harnesses the raw forces of nature. Shadow Magic draws power from darkness and the void. Light Magic channels divine energy and healing abilities. Each school offers unique spells and playstyles, and players can mix and match to create hybrid builds.',
          image: 'https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?q=80&w=1200',
        },
        {
          heading: 'Spell Crafting System',
          text: 'Players can customize spells by combining different magical components. Want a freezing fireball? Mix ice and fire essences. Prefer a healing ward that damages enemies? Combine light and shadow magic. The possibilities are nearly endless.',
          image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=1200',
        },
        {
          heading: 'Mana Management',
          text: 'Rather than a simple mana bar, our system uses spell charges and cooldowns. This creates more tactical decision-making during combat. Do you use your powerful spell now or save it for a tougher enemy?',
        },
        {
          heading: 'Visual Effects',
          text: 'Each spell has been painstakingly crafted with unique visual effects. We want magic to feel impactful and satisfying to use. Watch as elemental forces bend to your will!',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        },
      ],
    },
    tags: ['Magic', 'Gameplay', 'System Design', 'Customization'],
  },
  {
    id: 'character-design-philosophy',
    date: 'NOV 30, 2025',
    title: 'Character Design Philosophy',
    excerpt: 'Meet the team behind the characters of Eithria and learn about our design process...',
    image: 'https://images.unsplash.com/photo-1614732414444-096e5f1122d5?q=80&w=1200',
    readTime: '6 min read',
    author: {
      name: 'Marcus Rivera',
      role: 'Art Director',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200',
    },
    content: {
      intro: 'Creating memorable characters is one of the most important aspects of game development. Today we\'re pulling back the curtain on our character design process.',
      sections: [
        {
          heading: 'Concept to Reality',
          text: 'Every character starts with dozens of concept sketches. We explore different silhouettes, color palettes, and personality traits before settling on a final design. Each character needs to be instantly recognizable and convey their role in the story at a glance.',
          image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200',
        },
        {
          heading: 'Cultural Influences',
          text: 'Eithria draws inspiration from various mythologies and cultures. We research historical clothing, armor, and accessories to create authentic-feeling designs that still fit our fantasy world. Every detail has meaning and purpose.',
          image: 'https://images.unsplash.com/photo-1609743522653-52354461eb27?q=80&w=1200',
        },
        {
          heading: 'Character Personality',
          text: 'Design isn\'t just about looks - it\'s about personality. The way a character stands, moves, and interacts with the world tells you who they are. Our animation team works closely with writers to ensure characters feel alive and consistent.',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        },
        {
          heading: 'Community Favorites',
          text: 'We\'ve been thrilled to see which characters resonate most with our community. Your feedback helps us understand what\'s working and what we can improve. Keep the comments coming!',
        },
      ],
    },
    tags: ['Art', 'Character Design', 'Concept Art', 'Process'],
  },
];

export const getBlogPostById = (id: string): BlogPost | undefined => {
  return blogPosts.find(post => post.id === id);
};

export const getRelatedPosts = (currentPostId: string, limit: number = 3): BlogPost[] => {
  return blogPosts
    .filter(post => post.id !== currentPostId)
    .slice(0, limit);
};