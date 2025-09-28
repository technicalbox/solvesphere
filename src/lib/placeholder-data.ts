export type Problem = {
    id: string;
    title: string;
    description: string;
    author: {
      name: string;
      avatarUrl: string;
    };
    tags: string[];
    priority: 'Urgent' | 'Normal' | 'Long-Term';
    upvotes: number;
    commentsCount: number;
    createdAt: string;
    isTrending: boolean;
  };
  
  export const problems: Problem[] = [
    {
      id: '1',
      title: 'Urban Heat Island Effect in Downtown',
      description: 'Our city center becomes unbearably hot during summer months, much hotter than surrounding rural areas. This affects public health, energy consumption for cooling, and overall quality of life. We need innovative solutions to mitigate this effect. Ideas around green roofs, cool pavements, urban forestry, and water features are welcome. We are also looking for data scientists to help model the impact of proposed solutions.',
      author: {
        name: 'EcoWarrior22',
        avatarUrl: 'https://i.pravatar.cc/150?u=ecowarrior22',
      },
      tags: ['environment', 'urban-planning', 'sustainability', 'climate-change'],
      priority: 'Urgent',
      upvotes: 128,
      commentsCount: 34,
      createdAt: '3 days ago',
      isTrending: true,
    },
    {
      id: '2',
      title: 'Lack of Accessible Playgrounds for Children with Disabilities',
      description: 'There are very few playgrounds in our community that are designed to be inclusive for children with physical or sensory disabilities. This social exclusion is detrimental to their development. We are looking for proposals for inclusive playground designs, fundraising ideas, and volunteers to help with construction and advocacy.',
      author: {
        name: 'InclusivePlay',
        avatarUrl: 'https://i.pravatar.cc/150?u=inclusiveplay',
      },
      tags: ['community', 'accessibility', 'children', 'social-good'],
      priority: 'Normal',
      upvotes: 95,
      commentsCount: 12,
      createdAt: '1 week ago',
      isTrending: true,
    },
    {
      id: '3',
      title: 'Improving Local Recycling Program Efficiency',
      description: 'Contamination rates in our curbside recycling bins are high, leading to a lot of recyclable material ending up in landfills. How can we better educate the public on proper recycling habits? We are looking for ideas for a public awareness campaign, a mobile app to identify recyclable items, or gamification strategies to encourage correct sorting.',
      author: {
        name: 'GreenCircle',
        avatarUrl: 'https://i.pravatar.cc/150?u=greencircle',
      },
      tags: ['recycling', 'education', 'technology', 'sustainability'],
      priority: 'Long-Term',
      upvotes: 72,
      commentsCount: 21,
      createdAt: '2 weeks ago',
      isTrending: false,
    },
    {
      id: '4',
      title: 'Connecting Elderly Residents with Tech Volunteers',
      description: 'Many senior citizens in our neighborhood struggle with using modern technology for essential tasks like online banking, telehealth appointments, or simply connecting with family. We need to create a system to match them with tech-savvy volunteers who can provide patient, one-on-one assistance.',
      author: {
        name: 'TechConnect',
        avatarUrl: 'https://i.pravatar.cc/150?u=techconnect',
      },
      tags: ['seniors', 'volunteering', 'digital-divide', 'community'],
      priority: 'Normal',
      upvotes: 150,
      commentsCount: 45,
      createdAt: '1 day ago',
      isTrending: true,
    },
     {
      id: '5',
      title: 'Food Waste Reduction Initiative',
      description: 'A significant amount of edible food is wasted by local restaurants and grocery stores. We need a system to collect this surplus food and distribute it to those in need, reducing waste and fighting hunger simultaneously. Seeking logistics experts, app developers, and community organizers.',
      author: {
        name: 'FoodSaver',
        avatarUrl: 'https://i.pravatar.cc/150?u=foodsaver',
      },
      tags: ['food-waste', 'sustainability', 'community', 'hunger'],
      priority: 'Urgent',
      upvotes: 210,
      commentsCount: 55,
      createdAt: '2 days ago',
      isTrending: false,
    },
    {
      id: '6',
      title: 'Public Art Project to Revitalize Main Street',
      description: 'Main Street has several blank walls that could be turned into vibrant murals, reflecting our community\'s history and culture. This project aims to beautify our town center, attract visitors, and provide a platform for local artists. We need artists, project managers, and fundraisers.',
      author: {
        name: 'ArtAlive',
        avatarUrl: 'https://i.pravatar.cc/150?u=artalive',
      },
      tags: ['art', 'community', 'revitalization', 'culture'],
      priority: 'Long-Term',
      upvotes: 68,
      commentsCount: 18,
      createdAt: '3 weeks ago',
      isTrending: false,
    }
  ];
  