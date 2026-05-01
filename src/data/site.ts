export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  tag: string;
  price: string;
  subtitle: string;
  description: string;
  imageSrc: string;
  videoSrc?: string;
  benefitTitle: string;
  whatIsThis: string;
  howItHelps: string[];
  process: { title: string; body: string }[];
  examples: { title: string; imageSrc: string }[];
  faq: { question: string; answer: string }[];
  seoTitle: string;
  seoDescription: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  problem: string;
  solution: string;
  execution: string[];
  results: { label: string; value: string }[];
  gallery: { title: string; imageSrc: string }[];
  seoTitle: string;
  seoDescription: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  imageSrc: string;
  seoTitle: string;
  seoDescription: string;
  sections: {
    heading: string;
    paragraphs: string[];
    subheading?: string;
    bullets?: string[];
  }[];
};

export const services: Service[] = [
  {
    slug: 'ugc-video-ads',
    title: 'UGC Video Ads',
    shortTitle: 'UGC Ads',
    tag: 'D2C',
    price: 'From $1,200+',
    subtitle: 'Performance-led UGC video ads for D2C brands that need stronger hooks, better watch time, and more conversions.',
    description: 'Conversion-focused short-form video ads engineered for retention and clicks.',
    imageSrc: '/images/service-1.svg',
    videoSrc: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    benefitTitle: 'UGC creative that feels native and sells harder.',
    whatIsThis: 'Our UGC video ads service helps D2C brands and founder-led products develop native-feeling ad creative that still looks premium. We shape hooks, scripts, pacing, visual direction, and edit variations so your team can test more ideas without sacrificing brand quality.',
    howItHelps: [
      'Improves hook rate and thumb-stop power on paid social.',
      'Gives your media buying team more creative angles to test.',
      'Creates a repeatable ad system for offers, founders, and product stories.',
    ],
    process: [
      { title: 'Strategy', body: 'We align on product promise, audience pain points, and winning offer angles.' },
      { title: 'Scripting', body: 'We turn the strategy into hooks, voiceover lines, scenes, and edit structure.' },
      { title: 'Production', body: 'We assemble creator-style or hybrid assets with premium pacing and polish.' },
      { title: 'Iteration', body: 'We package variants and optimize the strongest concepts into repeatable creative.' },
    ],
    examples: [
      { title: 'Hook-first concept', imageSrc: '/images/work-1.svg' },
      { title: 'Offer-led edit', imageSrc: '/images/work-7.svg' },
    ],
    faq: [
      { question: 'Is this only for paid ads?', answer: 'No. These assets also work for landing pages, product launches, founder content, and organic short-form channels.' },
      { question: 'Do you help with scripts?', answer: 'Yes. Scripting and creative direction are built into the service so the final output is not just well-edited, but strategically stronger.' },
      { question: 'Who is this best for?', answer: 'It is ideal for D2C brands, creator-led products, and founders who need more testable performance creative.' },
    ],
    seoTitle: 'UGC Video Ads for D2C Brands | Samas Digital',
    seoDescription: 'Premium UGC video ads for D2C brands, creators, and founders. Improve hook rate, click-through rate, and conversion with strategic ad creative.',
  },
  {
    slug: 'ai-product-photography',
    title: 'AI Product Photography',
    shortTitle: 'AI Product Photography',
    tag: 'Creator',
    price: 'From $900+',
    subtitle: 'High-end AI product photography for brands that want premium visuals without expensive shoot logistics.',
    description: 'Premium product visuals generated at scale for faster launches and cleaner PDPs.',
    imageSrc: '/images/service-2.svg',
    benefitTitle: 'Launch faster with premium product visuals.',
    whatIsThis: 'This service creates polished, campaign-ready product imagery using AI-assisted workflows and art direction. We focus on brand consistency, clarity, and conversion-friendly visuals that feel intentional rather than generic.',
    howItHelps: [
      'Reduces turnaround time for new campaigns and product launches.',
      'Improves the visual quality of PDPs, ads, and social posts.',
      'Gives founders and creators scalable creative without repeated photo shoot costs.',
    ],
    process: [
      { title: 'Visual direction', body: 'We define style references, color moods, and layout principles tied to your brand.' },
      { title: 'Asset creation', body: 'We generate and refine product scenes, close-ups, and contextual compositions.' },
      { title: 'Retouching', body: 'We clean and unify the images so the final set feels premium and campaign-ready.' },
      { title: 'Delivery', body: 'We package multiple crops and placements for ads, product pages, and social content.' },
    ],
    examples: [
      { title: 'Hero product frame', imageSrc: '/images/work-2.svg' },
      { title: 'Lifestyle composition', imageSrc: '/images/blog-2.svg' },
    ],
    faq: [
      { question: 'Can this replace a full photo shoot?', answer: 'For many product launches and fast-turn creative needs, yes. It is especially useful when speed, quantity, and consistency matter.' },
      { question: 'Will it match our brand style?', answer: 'That is the goal. We build around your positioning, references, and product category so the imagery feels intentional.' },
      { question: 'Where can we use the visuals?', answer: 'On landing pages, PDPs, paid social, emails, launch decks, and creator marketing assets.' },
    ],
    seoTitle: 'AI Product Photography Service | Samas Digital',
    seoDescription: 'AI product photography for D2C brands, creators, and founders. Premium visual assets for product launches, landing pages, and paid social.',
  },
  {
    slug: 'pitch-deck-design',
    title: 'Pitch Deck Design',
    shortTitle: 'Pitch Deck Design',
    tag: 'Founder',
    price: 'From $1,500+',
    subtitle: 'Investor-ready pitch deck design for founders who need a clearer story, sharper slides, and better visual credibility.',
    description: 'Investor-ready story decks with sharp typography and data-driven layouts.',
    imageSrc: '/images/service-3.svg',
    benefitTitle: 'Sharper story, stronger investor perception.',
    whatIsThis: 'We turn founder notes, messy slide drafts, or raw data into a coherent investor-facing deck. The service combines narrative structuring with presentation design so the deck feels both strategic and premium.',
    howItHelps: [
      'Clarifies your narrative and makes the deck easier to follow.',
      'Improves perceived quality and professionalism in investor meetings.',
      'Helps founders present traction, opportunity, and product value more clearly.',
    ],
    process: [
      { title: 'Narrative mapping', body: 'We shape the deck around problem, solution, market, traction, and the investment ask.' },
      { title: 'Slide architecture', body: 'We simplify structure, hierarchy, and information density.' },
      { title: 'Visual design', body: 'We create premium, consistent slides with stronger layout and typography.' },
      { title: 'Polish', body: 'We refine the deck for presentation flow and send a final investor-ready file.' },
    ],
    examples: [
      { title: 'Fundraising opener', imageSrc: '/images/work-4.svg' },
      { title: 'Traction story slides', imageSrc: '/images/service-3.svg' },
    ],
    faq: [
      { question: 'Can you work from a rough draft?', answer: 'Yes. Many projects start from notes, outdated slides, or fragmented materials.' },
      { question: 'Do you help with copy?', answer: 'Yes. We improve the narrative and tighten the wording as part of the process.' },
      { question: 'Who is this for?', answer: 'Early-stage and growth-stage founders who need premium investor-facing communication.' },
    ],
    seoTitle: 'Pitch Deck Design for Founders | Samas Digital',
    seoDescription: 'Pitch deck design for founders. Investor-ready decks with clearer narrative, premium layouts, and stronger visual credibility.',
  },
  {
    slug: 'product-video-production',
    title: 'Product Video Production',
    shortTitle: 'Product Video Production',
    tag: 'D2C',
    price: 'From $2,400+',
    subtitle: 'Product video production for brands that want clearer demos, stronger storytelling, and more conversion-ready motion assets.',
    description: 'High-impact product videos that explain value in seconds and move people to action.',
    imageSrc: '/images/service-4.svg',
    videoSrc: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    benefitTitle: 'Product videos that explain and convert.',
    whatIsThis: 'This service is for launch videos, product explainers, feature demos, and campaign motion assets. We blend product storytelling with a premium visual system so the final videos look polished and still perform.',
    howItHelps: [
      'Shows product value clearly in a short amount of time.',
      'Creates stronger launch assets for paid traffic and landing pages.',
      'Gives your brand richer motion content across channels.',
    ],
    process: [
      { title: 'Storyboard', body: 'We plan the narrative, visual rhythm, and primary conversion message.' },
      { title: 'Asset production', body: 'We produce scenes, motion frames, and supporting visuals around the product.' },
      { title: 'Editing', body: 'We assemble a premium edit that balances clarity, pace, and visual appeal.' },
      { title: 'Output', body: 'We deliver formatted versions for paid media, site embeds, and launch campaigns.' },
    ],
    examples: [
      { title: 'Feature demo opener', imageSrc: '/images/service-4.svg' },
      { title: 'Launch cutdown', imageSrc: '/images/work-6.svg' },
    ],
    faq: [
      { question: 'Can this be used on landing pages?', answer: 'Yes. Product videos are ideal for hero sections, feature explainers, and campaign support.' },
      { question: 'Do you make ad versions too?', answer: 'Yes. We can adapt the main concept into shorter cutdowns for paid social and retargeting.' },
      { question: 'What brands is this best for?', answer: 'D2C brands, SaaS products, and founder-led launches that need premium motion assets.' },
    ],
    seoTitle: 'Product Video Production Service | Samas Digital',
    seoDescription: 'Product video production for D2C brands, founders, and creators. Premium explainer, launch, and campaign videos built to convert.',
  },
  {
    slug: 'youtube-thumbnail-design',
    title: 'YouTube Thumbnail Design',
    shortTitle: 'YouTube Thumbnails',
    tag: 'Creator',
    price: 'From $180+',
    subtitle: 'YouTube thumbnail design focused on click-through rate, stronger hierarchy, and creator-first visual hooks.',
    description: 'Thumbnails optimized for CTR with bold composition and brand-consistent styling.',
    imageSrc: '/images/service-5.svg',
    benefitTitle: 'Higher CTR starts with better thumbnail design.',
    whatIsThis: 'We design thumbnails that are bolder, cleaner, and more intentional than generic template edits. The goal is to improve click-through without breaking your brand or making every video feel the same.',
    howItHelps: [
      'Improves CTR and makes content more competitive in feeds.',
      'Creates a recognizable visual style for creator-led channels.',
      'Supports launches, educational content, and product-led videos.',
    ],
    process: [
      { title: 'Content angle review', body: 'We identify the strongest promise, curiosity angle, or emotional trigger.' },
      { title: 'Layout concepts', body: 'We explore typography, focal framing, and visual hierarchy.' },
      { title: 'Design refinement', body: 'We sharpen readability and contrast for strong small-screen performance.' },
      { title: 'Variant delivery', body: 'We send final thumbnails and optional alternates for testing.' },
    ],
    examples: [
      { title: 'Educational thumbnail set', imageSrc: '/images/work-5.svg' },
      { title: 'Founder-led channel style', imageSrc: '/images/service-5.svg' },
    ],
    faq: [
      { question: 'Can you match our channel style?', answer: 'Yes. We can work within an existing visual system or help establish a stronger one.' },
      { question: 'Do you design for testing?', answer: 'Yes. We can create variants that explore different emotional and curiosity-driven angles.' },
      { question: 'Is this only for YouTube?', answer: 'No. The same visual thinking can support thumbnails for other video-first platforms too.' },
    ],
    seoTitle: 'YouTube Thumbnail Design for Creators | Samas Digital',
    seoDescription: 'YouTube thumbnail design for creators, founders, and brands. Improve click-through rate with bold, premium thumbnail creative.',
  },
  {
    slug: 'content-repurposing',
    title: 'Content Repurposing',
    shortTitle: 'Content Repurposing',
    tag: 'Founder',
    price: 'From $650+',
    subtitle: 'Content repurposing systems for founders and creator-led brands that want more output from every recording, launch, or idea.',
    description: 'Turn one idea into a full content system: hooks, cutdowns, and platform variations.',
    imageSrc: '/images/service-6.svg',
    benefitTitle: 'One asset can become a whole content system.',
    whatIsThis: 'This service turns long-form recordings, founder videos, launches, webinars, or source content into multiple short-form assets and supporting creative. It helps teams stay visible without constantly creating from scratch.',
    howItHelps: [
      'Increases output without increasing production overhead.',
      'Keeps your message consistent across channels.',
      'Gives founders and lean teams a more sustainable content engine.',
    ],
    process: [
      { title: 'Source review', body: 'We identify the strongest moments, hooks, and content angles inside your source material.' },
      { title: 'Content mapping', body: 'We map cutdowns, quotes, clips, and platform-specific derivatives.' },
      { title: 'Production', body: 'We edit, package, and polish the outputs into a premium content set.' },
      { title: 'Systemization', body: 'We organize delivery so your team can reuse and scale the workflow.' },
    ],
    examples: [
      { title: 'Founder content batch', imageSrc: '/images/work-8.svg' },
      { title: 'Launch asset system', imageSrc: '/images/service-6.svg' },
    ],
    faq: [
      { question: 'What can you repurpose?', answer: 'Webinars, podcasts, founder videos, interviews, launch recordings, and most long-form content assets.' },
      { question: 'Who is this best for?', answer: 'Founders, creator-led brands, agencies, and lean teams that need more output without more chaos.' },
      { question: 'Do you create platform-ready edits?', answer: 'Yes. We tailor outputs for reels, shorts, paid social, landing pages, and supporting media.' },
    ],
    seoTitle: 'Content Repurposing Service for Founders | Samas Digital',
    seoDescription: 'Content repurposing for founders, D2C brands, and creators. Turn one source asset into a premium content system across channels.',
  },
];

export const caseStudies: CaseStudy[] = [
  {
    slug: 'd2c-launch',
    title: 'D2C Launch Sprint',
    subtitle: 'How a product launch moved from disconnected creative to a cohesive premium campaign system.',
    imageSrc: '/images/case-1.svg',
    problem: 'The brand had strong product quality but weak launch creative. Assets felt inconsistent across ads, landing pages, and launch communications, which made the offer harder to trust.',
    solution: 'We built a launch sprint around premium visual consistency, conversion-focused messaging, and a tighter creative system for ads and product storytelling.',
    execution: [
      'Created a launch visual system with shared image treatment and message hierarchy.',
      'Produced ad-ready creative variations for performance testing.',
      'Designed supporting assets for landing pages and campaign content.',
    ],
    results: [
      { label: 'ROAS', value: '+38%' },
      { label: 'CPA', value: '-24%' },
      { label: 'CTR', value: '2.1x' },
    ],
    gallery: [
      { title: 'Launch visual system', imageSrc: '/images/work-6.svg' },
      { title: 'Paid social cutdown', imageSrc: '/images/work-1.svg' },
      { title: 'Campaign support creative', imageSrc: '/images/service-2.svg' },
    ],
    seoTitle: 'D2C Launch Case Study | Samas Digital',
    seoDescription: 'See how Samas Digital helped a D2C launch improve ROAS, lower CPA, and create a more premium campaign system.',
  },
  {
    slug: 'ugc-system',
    title: 'UGC Content System',
    subtitle: 'A repeatable UGC workflow that gave a brand more testable creative without losing quality.',
    imageSrc: '/images/case-2.svg',
    problem: 'The team needed more ad volume but its creative process was too inconsistent and too dependent on one-off executions.',
    solution: 'We designed a reusable UGC system with stronger hooks, more structured edits, and a more premium content framework.',
    execution: [
      'Built a content framework for multiple hooks and offer angles.',
      'Produced reusable UGC formats with clearer pacing and proof points.',
      'Standardized delivery so the brand could test more without creative drift.',
    ],
    results: [
      { label: 'Revenue', value: '+62%' },
      { label: 'Hook Rate', value: '+29%' },
      { label: 'CAC', value: '-17%' },
    ],
    gallery: [
      { title: 'UGC concept set', imageSrc: '/images/work-3.svg' },
      { title: 'Ad variation system', imageSrc: '/images/service-1.svg' },
      { title: 'Performance creative batch', imageSrc: '/images/work-7.svg' },
    ],
    seoTitle: 'UGC System Case Study | Samas Digital',
    seoDescription: 'Learn how a reusable UGC content system helped improve revenue, hook rate, and CAC for a growth-focused brand.',
  },
  {
    slug: 'product-growth',
    title: 'Product Growth Creative System',
    subtitle: 'Using premium product visuals and launch assets to create a stronger growth engine.',
    imageSrc: '/images/case-1.svg',
    problem: 'The company had multiple channels but no unified visual system, making the product harder to position clearly across campaigns.',
    solution: 'We paired product-focused visuals with launch-ready motion assets and campaign support content to unify the brand presentation.',
    execution: [
      'Created premium product visuals for multiple campaign moments.',
      'Developed launch videos and performance cutdowns for conversion-focused use.',
      'Built a reusable creative toolkit the internal team could keep shipping with.',
    ],
    results: [
      { label: 'Conversion Rate', value: '+21%' },
      { label: 'Email CTR', value: '+34%' },
      { label: 'Landing Time', value: '+18%' },
    ],
    gallery: [
      { title: 'Product hero visual', imageSrc: '/images/service-4.svg' },
      { title: 'Launch support system', imageSrc: '/images/about-1.svg' },
      { title: 'Cross-channel creative', imageSrc: '/images/blog-1.svg' },
    ],
    seoTitle: 'Product Growth Case Study | Samas Digital',
    seoDescription: 'A case study showing how premium product creative improved conversion, engagement, and growth consistency.',
  },
];

export const blogPosts: BlogPost[] = [
  {
    slug: 'ugc-ads-guide',
    title: 'The UGC Ads Guide for D2C Brands',
    excerpt: 'A practical guide to building UGC-style ads that feel native, look premium, and convert better.',
    imageSrc: '/images/blog-1.svg',
    seoTitle: 'UGC Ads Guide for D2C Brands | Samas Digital',
    seoDescription: 'Learn how D2C brands can create stronger UGC ads with better hooks, structure, and premium creative direction.',
    sections: [
      {
        heading: 'What makes a strong UGC ad',
        paragraphs: [
          'The best UGC ads for D2C brands do not just look authentic. They create fast clarity, build trust quickly, and move the viewer toward the offer without wasting attention.',
          'A premium UGC ad combines native energy with a clearer visual system so the result still feels professional and conversion-ready.',
        ],
        bullets: [
          'Stronger hook in the first two seconds',
          'Clear value statement early in the edit',
          'Proof, demonstration, or specificity before the CTA',
        ],
      },
      {
        heading: 'Why founders and creators struggle with UGC',
        paragraphs: [
          'Many teams either overproduce the content until it loses native energy, or under-direct it until the result feels generic. The strongest ads sit in the middle.',
        ],
        subheading: 'Common mistakes',
        bullets: [
          'Weak hook lines',
          'No clear offer or problem framing',
          'Visual inconsistency across variations',
        ],
      },
      {
        heading: 'A better workflow for repeatable ad creative',
        paragraphs: [
          'Build reusable angles, repeatable scripting structures, and a shared editing language. That gives D2C brands a system, not just a one-off ad.',
        ],
      },
    ],
  },
  {
    slug: 'ai-product-photography',
    title: 'How AI Product Photography Speeds Up Launches',
    excerpt: 'Why AI-assisted product visuals are becoming essential for launch speed, campaign variety, and visual consistency.',
    imageSrc: '/images/blog-2.svg',
    seoTitle: 'AI Product Photography for Launches | Samas Digital',
    seoDescription: 'Discover how AI product photography helps D2C brands and founders launch faster with more premium visual assets.',
    sections: [
      {
        heading: 'Why launch teams need faster visual production',
        paragraphs: [
          'Campaigns move too quickly for every creative need to depend on a full production cycle. AI product photography helps teams create more visual options while keeping the final output premium.',
        ],
      },
      {
        heading: 'Where AI visuals help most',
        paragraphs: [
          'Launch pages, paid social, email campaigns, creator kits, and product storytelling all benefit when the visuals are easier to scale.',
        ],
        bullets: [
          'Hero frames for launch pages',
          'Alternative visual directions for paid ads',
          'Support imagery for email and creator content',
        ],
      },
      {
        heading: 'How to keep the output premium',
        paragraphs: [
          'The difference between low-quality AI images and premium brand visuals comes down to art direction, consistency, and refinement. The workflow matters more than the tool.',
        ],
      },
    ],
  },
  {
    slug: 'content-repurposing-strategy',
    title: 'A Content Repurposing Strategy for Founders',
    excerpt: 'Turn one founder recording into a full content engine across social, ads, landing pages, and more.',
    imageSrc: '/images/blog-3.svg',
    seoTitle: 'Content Repurposing Strategy for Founders | Samas Digital',
    seoDescription: 'A content repurposing strategy for founders and lean teams that need more output from every recording or launch asset.',
    sections: [
      {
        heading: 'Why repurposing beats constant creation',
        paragraphs: [
          'Most founders do not need more ideas. They need a stronger way to extract more value from what they already create. Repurposing solves that.',
        ],
      },
      {
        heading: 'What one source asset can become',
        paragraphs: [
          'A webinar, founder talk, customer interview, or product launch can become shorts, social clips, landing page media, quote cards, hooks, and ad concepts.',
        ],
        bullets: [
          'Short-form clips',
          'Hook libraries',
          'Email and landing page support content',
        ],
      },
      {
        heading: 'Build a repeatable system',
        paragraphs: [
          'The best repurposing strategy is not random clipping. It is a system with clear categories, reusable formats, and consistent visual treatment.',
        ],
      },
    ],
  },
];

export const siteMeta = {
  name: 'Samas Digital',
  baseDescription:
    'Premium AI content agency for D2C brands, creators, and founders. UGC video ads, AI product photography, pitch decks, product videos, thumbnails, and content systems.',
};

