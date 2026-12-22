/*
  ─────────────────────────────────────────────────────────────
  EVERYTHING YOU EDIT LIVES IN THIS FILE.
  Change the text between the quotes, save, refresh. See PORTFOLIO_SETUP.md.

  • Leave a value "" to hide it. Leave a list [] to hide that section.
  • Wrap words in **double stars** to make them bold (bio only).
  • mode: "preview" shows placeholders for unfinished work.
    mode: "production" hides anything without real media. Switch before publishing.
    (Add ?mode=production to the URL to check the live version.)

  Video fields: id, title, thumbnail, video, duration, views (or likes if views aren't known), link (Instagram URL)
  UGC demos also use: cover (logo laid over the video's first frame), coverBg (colour of the see-through tint),
                      coverText (a typed name if you have no logo file), brand, format, projectType ("spec" | "commissioned"), status ("draft" | "published")
  ─────────────────────────────────────────────────────────────
*/
window.SITE = {
  mode: "production",

  firstName: "Leo",
  lastName: "Xu",
  title: "UGC Creator",
  location: "Sydney",
  availability: "",                    // e.g. "Booking February". "" hides it.

  email: "leoxucontent@gmail.com",
  emailSubject: "UGC Collaboration Enquiry — Leo Xu",
  instagram: "leobigshoes",
  tiktok: "",

  /* ── Hero ── */
  hero: {
    photo: "assets/images/hero.webp",               // full-screen background, desktop (wide crop)
    photoMobile: "assets/images/hero-mobile.webp",  // same photo, tall crop for phones
    photoAlt: "Leo Xu racing the bike leg of Ironman 70.3 Melbourne",
    introPhoto: "assets/images/portrait.webp",     // photo beside the bio, under the hero (4:5)
    introPhotoAlt: "Leo Xu at his UNSW graduation, holding his Computer Science degree",
    line1: "UGC Creator | Sydney, Australia",
    line2: "Making content people actually stop for",
    // Each item is a paragraph. **double stars** = bold.
    bio: [
      "Hey, I'm Leo! A **UGC creator based in Sydney, Australia**, **UNSW Computer Science graduate** and recent **IRONMAN 70.3 Melbourne finisher**.",
      "My passion for content creation started when I **created and solely managed** my university club's Instagram, **@unswbadminton**, generating **1.2M+ organic views**. I've since launched my personal account, @leobigshoes, to share my own stories and creative ideas.",
      "I combine **relatable humour, storytelling** and a genuine passion for **tech, lifestyle and fitness** to create content people actually want to watch."
    ],
    highlights: [                      // keep to 4. Numbers must be real.
      { value: "1.2M", label: "organic views" },
      { value: "200k", label: "views on one reel" },
      { value: "3+", label: "years creating content" },
      { value: "70.3", label: "Ironman finisher" }
    ]
  },

  /* ── Real results. Public Instagram counts; update asOf when you refresh them. ── */
  results: {
    heading: "Real numbers.",
    intro: "",
    asOf: "",                          // optional note under the reels, e.g. "Instagram views, Dec 2026"
    groups: [
      {
        name: "UNSW Badminton Club",
        handle: "unswbadminton",
        stat: "Creator & sole manager of the account",
        videos: [
          { id: "unsw-reels-go-viral", title: "Of course we go viral", views: "200k", duration: "0:24",
            thumbnail: "assets/thumbnails/unsw-reels-go-viral.webp", video: "assets/videos/unsw-reels-go-viral.mp4",
            link: "https://www.instagram.com/reel/C6qnhMqvRDf/" },
          { id: "unsw-shuttle-magnet", title: "Shuttle magnet", views: "168k", duration: "0:06",
            thumbnail: "assets/thumbnails/unsw-shuttle-magnet.webp", video: "assets/videos/unsw-shuttle-magnet.mp4",
            link: "https://www.instagram.com/reel/DR35yApkeAR/" },
          { id: "unsw-badminton-over-school", title: "Badminton > school", views: "149k", duration: "0:13",
            thumbnail: "assets/thumbnails/unsw-badminton-over-school.webp", video: "assets/videos/unsw-badminton-over-school.mp4",
            link: "https://www.instagram.com/reel/DR0nW96kkQc/" },
          { id: "unsw-always-forget", title: "Forgot the blankets", views: "116k", duration: "0:16",
            thumbnail: "assets/thumbnails/unsw-always-forget.webp", video: "assets/videos/unsw-always-forget.mp4",
            link: "https://www.instagram.com/reel/DPLv2kEiThi/" }
        ]
      },
      {
        name: "My page",
        handle: "leobigshoes",
        stat: "Personal vlogs",
        videos: [
          { id: "ironman-follow-along", title: "Ironman training", format: "Vlog · personal story", duration: "1:04",
            thumbnail: "assets/thumbnails/ironman-follow-along.webp", video: "assets/videos/ironman-follow-along.mp4",
            link: "https://www.instagram.com/reel/DZoVUlrMxt_/" },
          { id: "ironman-back-in-may", title: "Back in May", format: "Trend edit · fitness", duration: "0:11",
            thumbnail: "assets/thumbnails/ironman-back-in-may.webp", video: "assets/videos/ironman-back-in-may.mp4",
            link: "https://www.instagram.com/reel/Da9LJYjTDCG/" },
          { id: "ironman-primary-school", title: "Who am I", format: "Storytelling · voiceover", duration: "0:56",
            thumbnail: "assets/thumbnails/ironman-primary-school.webp", video: "assets/videos/ironman-primary-school.mp4",
            link: "https://www.instagram.com/reel/Da7Ck1ysuE0/" },
          { id: "leo-same-storyline", title: "Same storyline", format: "Relatable commentary", duration: "1:36",
            thumbnail: "assets/thumbnails/leo-same-storyline.webp", video: "assets/videos/leo-same-storyline.mp4",
            link: "https://www.instagram.com/p/DhJ-_vdsr4a/" }
        ]
      }
    ]
  },

  /* ── UGC demos (spec concepts until finished) ── */
  work: {
    heading: "UGC demos",
    intro: "",
    specNote: "Spec work. Not affiliated with these brands.",
    videos: [
      { id: "garmin",  brand: "Garmin",   format: "Testimonial",        duration: "0:43", projectType: "spec", status: "published",
        cover: "assets/logos/garmin.svg",   coverBg: "#0E0E0E", thumbnail: "assets/thumbnails/garmin.webp",  video: "assets/videos/garmin.mp4" },
      { id: "quizlet", brand: "Quizlet",  format: "Comedy skit",        duration: "0:24", projectType: "spec", status: "published",
        cover: "assets/logos/quizlet.svg",  coverBg: "#0E0E0E", thumbnail: "assets/thumbnails/quizlet.webp", video: "assets/videos/quizlet.mp4" },
      { id: "openart", brand: "OpenArt",  format: "Direct response",    duration: "0:50", projectType: "spec", status: "published",
        cover: "assets/logos/openart.webp", coverBg: "#0E0E0E", thumbnail: "assets/thumbnails/openart.webp", video: "assets/videos/openart.mp4" },
      { id: "krea",    brand: "Krea AI",  format: "Software demo",      duration: "1:02", projectType: "spec", status: "published",
        cover: "assets/logos/krea.svg",     coverBg: "#0E0E0E", thumbnail: "assets/thumbnails/krea.webp",    video: "assets/videos/krea.mp4" },
      { id: "beacon",  brand: "Beacon",   format: "Hook-led montage",   duration: "0:41", projectType: "spec", status: "published",
        coverText: "Beacon",                coverBg: "#0E0E0E", thumbnail: "assets/thumbnails/beacon.webp",  video: "assets/videos/beacon.mp4" }
    ]
  },

  /* ── Why me? (paragraphs; **double stars** = bold) ── */
  why: {
    heading: "Why me?",
    paragraphs: [
      "I'm a **Computer Science grad**, so I actually understand the apps, AI tools and tech I'm talking about, and I can explain them like I'm recommending something to a friend.",
      "I built **@unswbadminton** into an account pulling **1.2M+ organic views**. Years of testing hooks, trends and edits taught me what makes people **stop scrolling and keep watching**.",
      "But I'm also just a **real, relatable person**. Whether it's a skit, a product demo or a story from my Ironman training, it never feels like an ad.",
      "That's the sweet spot for UGC: content people **genuinely want to watch**, made to match your brand's tone."
    ],
    button: "Let's work together",
    // Candid photos scattered either side (first half left, second half right). Frames from your own videos work well.
    photos: [
      { src: "assets/images/why-street.webp", alt: "Leo toasting a drink on a Hong Kong street" },
      { src: "assets/images/why-mahjong.webp", alt: "Leo smiling behind a mahjong table" },
      { src: "assets/images/why-kid.webp", alt: "Leo as a kid pulling a funny face" },
      { src: "assets/images/why-finish.webp", alt: "Leo with his medal after finishing Ironman 70.3 Melbourne" },
      { src: "assets/images/why-mtr.webp", alt: "Leo filming on a Hong Kong MTR platform" },
      { src: "assets/images/why-hike.webp", alt: "Leo hiking above a glacier lake near Aoraki / Mount Cook" }
    ]
  },

  /* ── Services ── */
  services: {
    heading: "What I make.",
    videosTitle: "Short-form videos",
    videosIntro: "I offer short-form video content such as:",
    list: ["UGC ads", "Product demos & unboxings", "Comedy & POV skits", "Testimonials & reviews", "App & AI walkthroughs", "Voiceovers"],
    videosOutro: "My focus is on engaging, scroll-stopping content that highlights your product naturally.",
    deliveryTitle: "Delivery times",
    delivery: "Delivery is within 3–5 business days, and I also offer extras like raw footage, additional hooks and Spark Ads if you need them.",
    deliveryConfirmed: true            // set false to hide the delivery column on the live site
  },

  /* ── Proof you add later. Empty lists stay hidden. ── */
  partners: [],        // [{ name: "Brand", logo: "assets/images/logos/brand.svg", url: "" }]
  testimonials: [],    // [{ quote: "…", name: "Jane Doe", role: "Marketing Lead, Brand" }]

  contact: {
    heading: "Let's work together.",
    // {email} is replaced with your email as a link.
    paragraphs: [
      "I make UGC that feels like content, not an ad.",
      "Need raw footage? A fully edited ad? Extra hooks to test? Let's talk.",
      "Send me an email at {email} and let's get moving."
    ],
    button: "Send a message",
    sticker: "assets/images/sticker-ski.webp",   // cut-out photo with a white outline
    stickerAlt: "Leo Xu taking a selfie on the ski slopes in a helmet and goggles"
  },

  /* ── Scrolling ticker above the footer ── */
  ticker: ["Tech", "AI tools", "Apps & software", "Fitness", "Lifestyle", "Education", "Wearables", "Consumer products"],

  siteUrl: "https://kirion2k.github.io/ugc-portfolio/"
};
