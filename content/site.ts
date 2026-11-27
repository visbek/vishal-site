// All the text and links on the site live in this one file.
// Edit the words between the quote marks, save, and the site updates.
// Tip: keep the quote marks and commas exactly as they are.

export const links = {
  email: "mailto:visz6831@gmail.com?subject=Hello%20from%20your%20website",
  linkedin: "https://www.linkedin.com/in/vish686/",
  instagram: "https://www.instagram.com/vishal.boring/",
  sparrwo: "https://sparrwo.com",
  scanner: "https://scanrr.sparrwo.com",
  boringMonkee: "https://boringmonkee.com",
};

// "Writing" only shows in the menu once content/posts has at least one real post.
// The /free-stuff page still works, it is just not in the menu.
export const nav = [
  { label: "Walks", href: "/" },
  { label: "Work", href: "/how-i-work" },
  { label: "Story", href: "/my-story" },
  { label: "Writing", href: "/blog", onlyWithPosts: true },
];

export const site = {
  name: "Vishal Thakur",
  footer: "© 2026 Vishal Thakur · Bengaluru, India",
  backHome: "← Back home",
};

export const contact = {
  heading: "Need help or want to chat?",
  // Shown only in the big contact block on the home page
  sub: "Just drop me an email or a message on LinkedIn.",
  email: "Email me",
  linkedin: "LinkedIn",
  instagram: "Instagram",
};

/* --------------------------------- PHOTOS --------------------------------- */
/* width and height are the real pixel size of the file in public/images.      */
/* ratio is the shape it is cropped to on the page. flex controls how wide it  */
/* sits in a row of photos. caption is optional.                               */

export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  ratio: string;
  position?: string;
  flex?: string;
  caption?: string;
};

/* ------------------------------ FOUNDER WALKS ------------------------------ */
/* This is the homepage.                                                       */

export const walks = {
  metaTitle: "Founder Walks · Indiranagar, Bengaluru | Vishal Thakur",
  metaDescription:
    "Your business has customers and revenue, but something won't budge. Walk through Indiranagar with a four-time founder for an hour and find out what it is.",

  // TODO: paste my Google Form link here
  applyUrl: "https://forms.gle/REPLACE_ME",
  applyButton: "Tell me what's stuck",

  hero: {
    tag: "FOUNDER WALKS · INDIRANAGAR, BENGALURU",
    titleStart: "The honest hour your team ",
    titleEm: "can't",
    titleEnd: " give you.",
    sub: "Your business has customers and revenue, but something won't budge. Walk through Indiranagar with a four-time founder for an hour and find out what it is. The coffee's on me. The plan, in writing, is yours to keep.",
    note: "Two minutes to apply. You pay nothing until I've said yes.",
    photo: {
      src: "/images/hero-smile.jpg",
      alt: "Vishal Thakur, smiling",
      width: 1050,
      height: 1400,
      ratio: "4/5",
      position: "center 30%",
    } as Photo,
    photoCaption: "Vishal Thakur · Bengaluru",
  },

  statsLabel: "The record",
  stats: [
    { value: "4× founder", label: "8+ years building, selling and growing businesses" },
    { value: "Close to $100K", label: "in revenue by year three of my agency, Boring Monkee" },
    { value: "$4–5M", label: "in sales pipeline generated for clients over three years" },
    { value: "3 clients", label: "won from a single video for Sparrwo, my newest AI startup" },
  ],

  problem: {
    label: "The problem",
    tag: "THE PROBLEM",
    title: "Everyone around you has a reason to be polite.",
    paragraphs: [
      "Your team works for you. Your investors have money in you. Your friends like you. So when you ask what's wrong with the business, you get the answer that's easiest to say.",
      "Meanwhile the revenue is real and the growth isn't what you planned. Every channel works a little. None of them works well. And every playbook you read sounds right for somebody else's company.",
    ],
    pull: "I've sat where you're sitting, more than once. I'll tell you what I see.",
  },

  who: {
    label: "Who you would walk with",
    tag: "WHO YOU'D BE WALKING WITH",
    title: "Who you'd be walking with.",
    paragraphs: [
      "I'm Vishal Thakur. I've started four companies, and I've spent more than eight years in sales, go-to-market, growth and marketing, first in jobs, then in my own businesses.",
      "Some of it didn't work. I've lost clients I wanted to keep. It's all on my story page, wins and losses.",
    ],
    video: {
      src: "/images/sparrwo-reel.mp4",
      poster: "/images/sparrwo-reel-poster.jpg",
      caption: "3 clients won from a single video for Sparrwo, my newest AI startup.",
    },
    quotes: [
      {
        text: "“He is thoughtful, creative, easy to work with, and always focused on delivering value. I would confidently recommend Vishal to any business looking to build a stronger brand and grow through effective marketing.”",
        by: "Ankit Sharma, Founder & CEO, Shoal AI (previously Trustopay) · LinkedIn recommendation, July 2026",
        size: "large",
      },
      {
        text: "“I remember a time during pandemic where most of our team members were on sick leave and Vishal took it entirely on himself to complete all pending actions of the team, to avoid any lag in deliverables.”",
        by: "Tanvir Singh, AI Product Marketing Manager, Oliv.ai · managed Vishal directly · LinkedIn recommendation, February 2022",
        size: "small",
      },
    ],
    clientsTag: "BUSINESSES I'VE WORKED WITH",
    clients: [
      "reliablerobots.ca",
      "build3.org",
      "franchisetoworld.com",
      "eco365.co.in",
      "renewcred.com",
      "drbest.in",
      "goodlives.in",
      "letsziti.com",
    ],
    storyLink: "Read my full story, including what didn't work →",
  },

  behind: {
    label: "Behind the scenes",
    tag: "BEHIND THE SCENES",
    title: "The work behind the record.",
    intro: "Eight years of building, selling and starting over. A few frames from the work.",
    photos: [
      {
        src: "/images/founders-lawn.jpg",
        alt: "A group of founders posing on a lawn",
        width: 1400,
        height: 936,
        ratio: "4/3",
        flex: "2 1 360px",
        caption: "All the founders, relaxing after pitching day.",
      },
      {
        src: "/images/first-days-poster.jpg",
        alt: "Vishal at a desk with a laptop and a Boring Monkee poster",
        width: 647,
        height: 1400,
        ratio: "3/4",
        flex: "1 1 200px",
        caption: "The first days of Boring Monkee, from my village in Punjab.",
      },
      {
        src: "/images/pitching-goa.jpg",
        alt: "Pitching to investors in Goa",
        width: 1400,
        height: 1400,
        ratio: "1/1",
        flex: "1 1 200px",
        caption: "Pitching to investors in Goa.",
      },
      {
        src: "/images/expo.jpg",
        alt: "Talking with people at an expo booth",
        width: 768,
        height: 1024,
        ratio: "1/1",
        flex: "1 1 200px",
        caption: "The expo where Reliance and Mirage Cinemas came in.",
      },
    ] as Photo[],
  },

  how: {
    label: "How it works",
    tag: "THE ROUTE",
    title: "Why we walk.",
    intro: "I do this on foot because I think people talk differently when they aren't sitting across a table. There's no deck to present and nobody to impress.",
    steps: [
      {
        title: "You tell me what's stuck",
        text: "Three questions, a couple of minutes. I read them before I say yes, and if I'm the wrong person, I'll tell you straight.",
      },
      {
        title: "We meet for coffee",
        text: "A public cafe in Indiranagar. I'm buying. No laptops.",
      },
      {
        title: "We walk",
        text: "About an hour on one problem. Sometimes the one you came with isn't the real one. We'll find out, and I'll push back on what you assume.",
      },
      {
        title: "You get it in writing",
        text: "Within 48 hours, a short plan lands in your inbox.",
      },
    ],
  },

  plan: {
    label: "What you get in writing",
    tag: "WHAT YOU TAKE HOME",
    title: "What you get in writing.",
    intro: "Two to four pages, written for your business and nobody else's. I keep what I saw apart from what I'm guessing, so you know what to check before you act.",
    items: [
      "Where your business stands, and the real problem",
      "What I noticed",
      "Three to five priorities, in order",
      "A 30-day plan, week by week",
      "The numbers to watch",
    ],
    pull: "By the end of the week, you'll know what to do first.",
  },

  price: {
    label: "Price and limits",
    tag: "THE PRICE",
    title: "What it costs, and what it can't do.",
    rows: [
      { item: "The walk", detail: "about an hour" },
      { item: "The coffee", detail: "on me" },
      { item: "The written plan", detail: "within 48 hours" },
    ],
    totalLabel: "ONE WALK",
    amount: "₹8,999",
    refund: "If the walk doesn't happen, you get a full refund.",
    paragraphs: [
      "I charge because free advice gets a polite nod and a forgotten week. Once you've paid, you turn up with a real problem, and I turn up having read about it.",
      "What I can't do is promise growth. Nobody honest can. I can help you see the problem clearly, decide what to fix first, and leave you with a 30-day plan.",
    ],
  },

  forWho: {
    label: "Who it is for",
    tag: "WHO IT'S FOR",
    title: "Who it's for.",
    paragraphs: [
      "Founders who already have customers and revenue, want to grow, and will act on what they hear.",
      "If you're still at the idea stage, looking for investors, or hoping someone else will do the work, this isn't the right hour for you.",
    ],
  },
};

/* ------------------------- SHARED: APPLY BAND, NEWSLETTER, FOOTER ------------------------- */

export const applyBand = {
  label: "Apply",
  title: "Tell me what's stuck.",
  sub: "Answer three questions. It takes about two minutes. You'll hear back from me, not a form.",
  note: "You pay nothing until I've said yes. If the walk doesn't happen, you get a full refund.",
};

export const newsletter = {
  label: "Newsletter",
  title: "What 8 years of growing businesses taught me.",
  sub: "The real numbers, the playbooks and the mistakes, from my agency, my startups and my clients' growth. No theory, no fluff.",
  placeholder: "you@company.com",
  inputLabel: "Email address",
  button: "Subscribe",
  // Short messages shown under the form after someone presses Subscribe
  success: "You're subscribed. Check your inbox.",
  invalid: "Please enter a valid email address.",
  notReady: "The newsletter isn't set up yet. Please try again soon.",
  busy: "Too many tries. Please wait a minute and try again.",
  error: "Something went wrong. Please try again.",
};

export const footer = {
  copyright: "© 2026 Vishal Thakur · Bengaluru, India",
  storyLink: "My story",
  homeLink: "Home",
  linkedin: "LinkedIn",
  instagram: "Instagram",
  email: "Email",
};

/* -------------------------------- MY STORY -------------------------------- */

export type StorySection = {
  label: string;
  tag: string;
  title: string;
  paragraphs: (string | { before: string; link: { text: string; href: string }; after: string })[];
  pull?: string;
  failures?: { name: string; text: string }[];
  afterList?: string;
  galleries?: { maxWidth: number; photos: Photo[] }[];
  last?: boolean;
};

export const myStory = {
  metaTitle: "My story",
  metaDescription:
    "Four companies, a very low stretch, a mud house in Rajasthan and three months at −10°C in Leh. This is how I ended up walking founders through Indiranagar.",

  hero: {
    tag: "MY STORY",
    titleStart: "The long way ",
    titleEm: "round.",
    sub: "Four companies, a very low stretch, a mud house in Rajasthan and three months at −10°C in Leh. This is how I ended up walking founders through Indiranagar.",
    photo: {
      src: "/images/puppy-hold.jpg",
      alt: "Vishal holding a puppy in a mountain village",
      width: 958,
      height: 1280,
      ratio: "4/5",
      position: "center 30%",
    } as Photo,
    wide: {
      src: "/images/trek-dog.jpg",
      alt: "Vishal crouching with a white dog on a rocky mountain ridge",
      width: 1400,
      height: 1051,
      ratio: "16/9",
      position: "center 78%",
    } as Photo,
  },

  sections: [
    {
      label: "First jobs",
      tag: "2017 · FIRST JOBS",
      title: "I started in marketing and learned to sell.",
      paragraphs: [
        "I studied computer science, then went into marketing in 2017. Over the next five years I worked at INTEGER Innovation, Xcelance Web Solutions, JungleWorks and Cyntra, on content, growth and campaigns.",
        "At Cyntra I was Head of Growth and GTM. With a team of two, we built more than $500K in sales pipeline from enterprise clients, through events, outbound and account-based marketing. I worked on deals involving Reliance and Mirage Cinemas.",
      ],
      galleries: [
        {
          maxWidth: 360,
          photos: [
            {
              src: "/images/expo.jpg",
              alt: "Talking with people at a Cyntra stand at an expo",
              width: 768,
              height: 1024,
              ratio: "1/1",
              flex: "1 1 100%",
              caption: "The expo where Reliance and Mirage Cinemas came in.",
            },
          ],
        },
      ],
    },
    {
      label: "Healthshala",
      tag: "2019 · HEALTHSHALA",
      title: "I started with a nutrition certificate and a lot to prove.",
      paragraphs: [
        "I started Healthshala in 2019, my first real business, and got certified as a nutrition expert in 2020. I grew the blog to 17,000 visits a month, from the US and India.",
        "Then we started training people online, for fat loss and weight gain. I ran the marketing behind the scenes and did the training out front, both at once. It went on like that for a while.",
        "Then I realised I was close to depression. I got out of the business in 2021 and went travelling alone.",
      ],
    },
    {
      label: "Travel",
      tag: "HIMACHAL, SPITI, LADAKH",
      title: "I left, alone, on purpose.",
      paragraphs: [
        "I travelled solo through Himachal and Jammu & Kashmir: Manali, Spiti, Leh. I took the bus from Manali to Spiti on one of the hardest roads I've seen.",
        "No team, no clients, no dashboard. Just a bag, a lot of mountains and strangers who became friends.",
      ],
      galleries: [
        {
          maxWidth: 760,
          photos: [
            {
              src: "/images/spiti-river.jpg",
              alt: "Vishal in a cap and sunglasses looking over a river valley under storm clouds",
              width: 1166,
              height: 1400,
              ratio: "3/4",
              flex: "2 1 360px",
            },
            {
              src: "/images/trip-group.jpg",
              alt: "A group of travellers posing in the mountains",
              width: 1400,
              height: 1050,
              ratio: "4/3",
              flex: "2 1 360px",
            },
            {
              src: "/images/trip-sunset.jpg",
              alt: "Vishal at sunset on a hillside",
              width: 960,
              height: 1280,
              ratio: "3/4",
              flex: "1 1 200px",
            },
            {
              src: "/images/trip-autumn.jpg",
              alt: "Vishal on a path lined with autumn trees",
              width: 933,
              height: 1400,
              ratio: "3/4",
              flex: "1 1 200px",
            },
          ],
        },
      ],
    },
    {
      label: "Paragliding",
      tag: "BIR",
      title: "I jumped off a mountain in Bir.",
      paragraphs: [
        "I went paragliding in Bir. Tandem, strapped to a stranger, a selfie stick in my hand and a valley underneath.",
        "I'd spent a long stretch afraid of what I'd built. Leaving the ground was a good way to stop.",
      ],
      galleries: [
        {
          maxWidth: 760,
          photos: [
            {
              src: "/images/paraglide-1.jpg",
              alt: "Vishal paragliding in tandem, waving, above forested hills",
              width: 977,
              height: 738,
              ratio: "4/3",
              flex: "2 1 360px",
            },
            {
              src: "/images/paraglide-2.jpg",
              alt: "Vishal paragliding in tandem over green hills",
              width: 977,
              height: 738,
              ratio: "4/3",
              flex: "1 1 240px",
            },
            {
              src: "/images/paraglide-3.jpg",
              alt: "Vishal paragliding above a valley town",
              width: 976,
              height: 738,
              ratio: "4/3",
              flex: "1 1 240px",
            },
          ],
        },
      ],
    },
    {
      label: "Hostels",
      tag: "HOSTELS AND FRONT DESKS",
      title: "I worked hostels and met half the world.",
      paragraphs: [
        "I volunteered at hostels, did front-office work, washed the dishes and hosted travellers from all over the world.",
        "That's how I started building a network, one conversation at a time, with people who had nothing to gain from being nice to me.",
      ],
      galleries: [
        {
          maxWidth: 760,
          photos: [
            {
              src: "/images/hostel-dishes.jpg",
              alt: "Vishal washing a plate in a hostel kitchen",
              width: 1400,
              height: 787,
              ratio: "16/9",
              flex: "2 1 360px",
            },
            {
              src: "/images/hostel-selfie.jpg",
              alt: "A big group selfie with fellow travellers",
              width: 1080,
              height: 828,
              ratio: "4/3",
              flex: "1 1 240px",
            },
          ],
        },
      ],
    },
    {
      label: "Leh",
      tag: "LEH, LADAKH",
      title: "Three months in Leh at −10°C.",
      paragraphs: [
        "In Leh, a US company hired me. I stayed three months, in −10°C, working from a town at the top of the world.",
        "I saw snow for the first time in my life there.",
        "Leh taught me how humble you should be, whatever your background. In those months I spoke to hundreds of people from North America, Europe and everywhere else, and it changed my perspective.",
      ],
      galleries: [
        {
          maxWidth: 640,
          photos: [
            {
              src: "/images/leh-snow.jpg",
              alt: "Vishal looking up as snow falls, prayer flags behind him",
              width: 738,
              height: 1306,
              ratio: "3/4",
              flex: "1 1 180px",
            },
            {
              src: "/images/leh-night.jpg",
              alt: "A traveller dancing in a warm wooden cafe at night",
              width: 738,
              height: 1306,
              ratio: "3/4",
              flex: "1 1 180px",
            },
            {
              src: "/images/leh-street.jpg",
              alt: "Vishal standing in a mountain town street under prayer flags",
              width: 960,
              height: 1280,
              ratio: "3/4",
              flex: "1 1 180px",
            },
          ],
        },
      ],
    },
    {
      label: "Animals",
      tag: "PEEPAL FARM",
      title: "Rescuing animals, and a vegan stretch.",
      paragraphs: [
        "I volunteered with Peepal Farm, helping rescue animals. I was vegan for two years. In 2022 I tried kombucha for the first time.",
        "Peepal Farm taught me how to love animals and care for them.",
        "I also sold for them on the streets of Dharamshala: about ₹7K in a single day.",
        "Somewhere in all this walking and volunteering, I started reading about sustainability and climate change.",
      ],
      galleries: [
        {
          maxWidth: 640,
          photos: [
            {
              src: "/images/peepal-stall.jpg",
              alt: "Vishal at a Peepal Farm stall with kombucha and peanut butter",
              width: 1284,
              height: 1400,
              ratio: "3/4",
              flex: "1 1 200px",
            },
          ],
        },
      ],
    },
    {
      label: "Mud house",
      tag: "JAIPUR, RAJASTHAN",
      title: "A house of earth, built in 15 days.",
      paragraphs: [
        {
          before: "I volunteered at ",
          link: { text: "Vinyasa Earth", href: "https://www.vinyasa.earth/" },
          after:
            ", where we built an earthbag dome house in 15 days. Good people, our own hands, and a lot of time close to nature. It's one of the best things I've done.",
        },
        "It taught me sustainable living, and how to build a community.",
      ],
      galleries: [
        {
          maxWidth: 640,
          photos: [
            {
              src: "/images/mud-house-1.jpg",
              alt: "Digging clay by hand for the earthbag house",
              width: 720,
              height: 1280,
              ratio: "3/4",
              flex: "1 1 180px",
            },
            {
              src: "/images/mud-house-2.jpg",
              alt: "The earthbag dome walls taking shape",
              width: 787,
              height: 1400,
              ratio: "3/4",
              flex: "1 1 180px",
            },
            {
              src: "/images/mud-house-3.jpg",
              alt: "The volunteer team sitting on top of the finished walls",
              width: 823,
              height: 1400,
              ratio: "3/4",
              flex: "1 1 180px",
            },
          ],
        },
      ],
    },
    {
      label: "Jivit",
      tag: "GOA · JIVIT",
      title: "The one that didn't work.",
      paragraphs: [
        "Leh, Peepal Farm and the mud house, put together, made me want to start up again and do something big. On the road I'd also started reading about sustainability and climate change. That became Jivit, an eco floor cleaner I started in Goa.",
        "We sold to businesses in Goa and Gurgaon. In total, about ₹45K in sales.",
        "We were accepted into an investor incubation programme, and I was close to getting funded. It didn't come through, and one of the reasons was a conflict with my co-founder. I closed it.",
      ],
      pull: "Next time, I'd pick a co-founder whose skills complement mine.",
      galleries: [
        {
          maxWidth: 760,
          photos: [
            {
              src: "/images/pitching-goa.jpg",
              alt: "Pitching to investors in a thatched-roof space in Goa",
              width: 1400,
              height: 1400,
              ratio: "4/3",
              flex: "1 1 340px",
              caption: "Pitching to investors in Goa.",
            },
            {
              src: "/images/founders-lawn.jpg",
              alt: "A group of founders posing on a lawn",
              width: 1400,
              height: 936,
              ratio: "4/3",
              flex: "1 1 340px",
              caption: "All the founders, relaxing after pitching day.",
            },
          ],
        },
      ],
    },
    {
      label: "What did not work",
      tag: "THE FAILURES",
      title: "What didn't work.",
      paragraphs: [],
      failures: [
        {
          name: "Healthshala",
          text: "A health blog that grew to 17K visits a month, then online training. I ran the marketing and the training myself, got close to depression and stopped it in 2021.",
        },
        {
          name: "Jivit",
          text: "An eco floor cleaner sold to businesses in Goa and Gurgaon, about ₹45K in total sales. Funding didn't come, and a conflict with my co-founder finished it.",
        },
        {
          name: "Scrap AI",
          text: "An MVP for AI-enabled waste traceability and compliance, built in Goa in 2023. We ran it for three months and shut it down when we ran out of money and resources.",
        },
      ],
      afterList:
        "Looking back, each time I ran out of something I hadn't planned for: my own energy, a working partnership, or money.",
    },
    {
      label: "Boring Monkee",
      tag: "BORING MONKEE",
      title: "From a Slack message to my first client.",
      paragraphs: [
        "My first client at Boring Monkee came from Slack. In nine months we grew that founder's revenue from $500 to $24K a month, with organic and paid media, at 3x ROAS.",
        "Since then the agency has grown from just me to nine full-time people, reached close to $100K in revenue by year three, and built $4–5M in sales pipeline for clients.",
        "Before the agency, in 2021, I worked with a small team through Inside IIM on a two-month South India SEO strategy for Domex, a Hindustan Unilever brand.",
        "Now I'm building Sparrwo, where one video won three clients.",
      ],
      galleries: [
        {
          maxWidth: 760,
          photos: [
            {
              src: "/images/first-days-poster.jpg",
              alt: "Vishal at a desk with a laptop and a Boring Monkee poster",
              width: 647,
              height: 1400,
              ratio: "4/3",
              position: "center 65%",
              flex: "2 1 360px",
              caption: "The first days of Boring Monkee, from my village in Punjab.",
            },
            {
              src: "/images/night-work.jpg",
              alt: "Working late at a table full of laptops",
              width: 787,
              height: 1400,
              ratio: "3/4",
              flex: "1 1 200px",
            },
          ],
        },
        {
          maxWidth: 760,
          photos: [
            {
              src: "/images/team-selfie.jpg",
              alt: "A team selfie with peace signs",
              width: 1400,
              height: 1050,
              ratio: "4/3",
              flex: "1 1 360px",
            },
          ],
        },
      ],
    },
    {
      label: "Why I walk",
      tag: "TODAY",
      title: "I like walking, so I made it my job.",
      paragraphs: [
        "Founder Walks is one hour, one problem, one cafe in Indiranagar. I've been where you are, more than once, and I'll tell you what I see.",
      ],
      galleries: [
        {
          maxWidth: 300,
          photos: [
            {
              src: "/images/today-standing.jpg",
              alt: "Vishal standing in front of a street-art wall",
              width: 1050,
              height: 1400,
              ratio: "3/4",
              flex: "1 1 260px",
            },
          ],
        },
      ],
      last: true,
    },
  ] as StorySection[],
};

/* ---------------------------------- BLOG ---------------------------------- */
/* Posts live in content/posts. See content/posts/README.md.                   */

export const blog = {
  metaTitle: "Writing",
  metaDescription:
    "The real numbers, the playbooks and the mistakes, from my agency, my startups and my clients' growth. No theory, no fluff.",
  title: "Writing",
  back: "← Writing",
};

/* -------------------------------- FREE STUFF ------------------------------- */

export type ToolPart = string | { t: string; href: string };
export type Tool = { parts: ToolPart[]; d: string };

export const freeStuff = {
  eyebrow: "02 / FREE STUFF",
  title: "Free stuff. Take it.",
  intro:
    "Everything I learned from 4 companies, 7–8 jobs, solo trips and volunteering. Free.",
  scanner: {
    label: "Free AI scanner",
    badge: "FREE TOOL",
    title: "Does ChatGPT know your business?",
    text: "Check for free with the Sparrwo AI scanner. See how you show up on ChatGPT, Gemini, Claude and Perplexity.",
    cta: "Scan my site free →",
    href: links.scanner,
  },
  guidesHeading: "Free guides",
  guidesLabel: "Free guides",
  // The guides are not written yet, so the section is hidden (showGuides: false).
  // When the PDFs are ready, add a link to each guide and set showGuides to true.
  showGuides: false,
  comingSoon: "Coming soon",
  guides: [
    {
      kind: "FREE PDF",
      title: "Take the road less travelled",
      text: "How to start a different path in life, without regrets at 60.",
    },
    {
      kind: "FREE PDF",
      title: "Leave your job and start on your own",
      text: "From someone who left jobs and got fired 3–4 times, and was fine.",
    },
    {
      kind: "FREE PDF",
      title: "Start your own startup",
      text: "I’ve failed and succeeded as a founder. If I can do it, you can too.",
    },
    {
      kind: "FREE GUIDE",
      title: "How to travel solo",
      text: "Plan, go, and come back a different person.",
    },
    {
      kind: "FREE GUIDE",
      title: "Learn more in 1 year than 12 years of school",
      text: "Money, travel, thinking for yourself. The stuff school skipped.",
    },
    {
      kind: "FREE GUIDE",
      title: "Build confidence by volunteering",
      text: "Work for free, learn fast, and get braver.",
    },
  ],
  toolsHeading: "Tools I pay for",
  toolsSub: "What I actually use to run 2 businesses.",
  toolsFilterLabel: "Filter tools",
  tools: {
    Build: [
      {
        parts: [{ t: "Claude Pro", href: "https://claude.ai" }],
        d: "Claude Code. I build, design and research with it.",
      },
      {
        parts: [{ t: "ChatGPT", href: "https://chatgpt.com" }],
        d: "Testing new ideas, building quick SaaS and sites, research.",
      },
      {
        parts: [{ t: "Gemini", href: "https://gemini.google.com" }],
        d: "AI videos.",
      },
      {
        parts: [{ t: "AI APIs", href: "https://claude.com/platform/api" }],
        d: "Claude, Gemini, ChatGPT and Perplexity APIs inside my products.",
      },
      {
        parts: [{ t: "Vercel", href: "https://vercel.com" }],
        d: "Hosting my apps and sites.",
      },
      {
        parts: [{ t: "Supabase", href: "https://supabase.com" }],
        d: "Database for my apps.",
      },
      {
        parts: [{ t: "Railway", href: "https://railway.com" }],
        d: "Hosting backends.",
      },
      {
        parts: [{ t: "Serper API", href: "https://serper.dev" }],
        d: "Google search data for my tools.",
      },
      {
        parts: [
          { t: "Webflow", href: "https://webflow.com" },
          " + ",
          { t: "WordPress", href: "https://wordpress.org" },
        ],
        d: "Client and company websites.",
      },
      {
        parts: [
          { t: "Hostinger", href: "https://www.hostinger.com" },
          " + ",
          { t: "Namecheap", href: "https://www.namecheap.com" },
        ],
        d: "Hosting and domains.",
      },
    ],
    Work: [
      {
        parts: [{ t: "Google Workspace", href: "https://workspace.google.com" }],
        d: "Email, docs and sheets.",
      },
      {
        parts: [{ t: "Notion", href: "https://www.notion.com" }],
        d: "Notes and planning.",
      },
      {
        parts: [{ t: "Zoho", href: "https://www.zoho.com" }],
        d: "Company accounts.",
      },
      {
        parts: [{ t: "Canva", href: "https://www.canva.com" }],
        d: "Quick designs.",
      },
      {
        parts: [{ t: "Wispr Flow", href: "https://wisprflow.ai" }],
        d: "Talk instead of type.",
      },
      {
        parts: [{ t: "GoFullPage", href: "https://gofullpage.com" }],
        d: "Full-page screenshots.",
      },
    ],
    Sales: [
      {
        parts: [{ t: "Sparrwo", href: links.sparrwo }],
        d: "My own AI visibility tool.",
      },
      {
        parts: [{ t: "Apollo.io", href: "https://www.apollo.io" }],
        d: "Finding leads.",
      },
      {
        parts: [{ t: "SignalHire", href: "https://www.signalhire.com" }],
        d: "Finding contact details.",
      },
      {
        parts: [{ t: "Instantly", href: "https://instantly.ai" }],
        d: "Cold email.",
      },
    ],
    Gear: [
      {
        parts: [{ t: "MacBook", href: "https://www.apple.com/mac/" }],
        d: "Best if you work online.",
      },
      {
        parts: [
          { t: "iPhone", href: "https://www.apple.com/iphone/" },
          " + ",
          { t: "Samsung", href: "https://www.samsung.com/in/" },
        ],
        d: "Phones for shooting and work.",
      },
      {
        // Kreo link removed (the address was a guess). Re-add once the real site is confirmed.
        parts: ["Kreo"],
        d: "Lights and gear for videos.",
      },
      {
        parts: [
          { t: "DJI", href: "https://www.dji.com" },
          ", ",
          { t: "Boya", href: "https://www.boyamic.com" },
          ", Kreo mics", // Kreo link removed, see note above
        ],
        d: "Clean audio for videos.",
      },
    ],
    Money: [
      {
        parts: [{ t: "Zerodha", href: "https://zerodha.com" }],
        d: "Investing.",
      },
      {
        parts: [{ t: "Smallcase", href: "https://www.smallcase.com" }],
        d: "Ready-made stock baskets.",
      },
      {
        parts: [{ t: "INDmoney", href: "https://www.indmoney.com" }],
        d: "Tracking money in one place.",
      },
      {
        parts: [{ t: "CRED", href: "https://cred.club" }],
        d: "Paying credit card bills.",
      },
    ],
  } satisfies Record<string, Tool[]>,
};

/* -------------------------------- HOW I WORK ------------------------------- */

export const howIWork = {
  eyebrow: "03 / HOW I WORK",
  title: "How I work.",
  intro:
    "Written for me first. They change as I change. Tap a card to see why I follow it.",
  quote: "“I took the one less traveled by, and that has made all the difference.”",
  quoteBy: "Robert Frost, The Road Not Taken",
  quoteLabel: "Favourite lines",
  rulesLabel: "My rules",
  hintClosed: "Tap to see why →",
  hintOpen: "Tap to flip back",
  rules: [
    {
      cat: "LIFE",
      rule: "Ask questions. Always.",
      why: "Even if I look dumb. That is how I finally understood maths and physics, and I still remember them.",
    },
    {
      cat: "LIFE",
      rule: "Live by my rules, not theirs.",
      why: "Not my parents, not society, not anyone. It is my life, so I make the calls.",
    },
    {
      cat: "WORK",
      rule: "Take the risk.",
      why: "We get one life. I don’t want to say “kaash maine ye kar liya hota” at 60.",
    },
    {
      cat: "WORK",
      rule: "Success is a byproduct.",
      why: "I do what makes me happy. Success will come. If not, no problem.",
    },
    {
      cat: "LIFE",
      rule: "Don’t try to impress people.",
      why: "Sometimes I still do. I wish I didn’t. I’m working on it.",
    },
    {
      cat: "BELIEFS",
      rule: "Question everything.",
      why: "I’m an atheist. I don’t follow rituals, superstitions or traditions just because everyone does.",
    },
    {
      cat: "BELIEFS",
      rule: "Equality. 100%.",
      why: "Men and women, no exceptions. I believe in democracy and the Constitution of India.",
    },
    {
      cat: "MONEY",
      rule: "Things don’t make me happy.",
      why: "No debt for show-off stuff. Business debt to grow something real is fine.",
    },
  ],
  sideLabel: "What I want and don't want",
  sideSub: "This changes as I change. This is me at 32.",
  switchLabel: "Switch list",
  wantTab: "What I want",
  dontTab: "What I don't want",
  wantTitle: "What I want",
  dontTitle: "What I don’t want",
  want: [
    "To be happy",
    "Enough money to be free (₹10–15 Cr)",
    "To keep travelling",
    "To keep building things",
  ],
  dont: [
    "A fake lifestyle to show off",
    "To buy a house",
    "To live in Delhi NCR, my hometown or a concrete jungle",
    "To send my kids (if I have any) to regular school. I’d homeschool them.",
  ],
  happyLabel: "Things that make me happy",
  happyHeading: "THINGS THAT MAKE ME HAPPY",
  happy: [
    "Travelling",
    "Building things",
    "Taking risks",
    "Long walks",
    "Books (I want to read more)",
    "Good food",
  ],
};

