/* ============================================================
   NỘI DUNG PORTFOLIO: chỉ cần sửa file này là web đổi theo.
   - Sửa chữ nằm trong dấu "..." rồi lưu lại.
   - Thêm ảnh: bỏ ảnh vào thư mục img, rồi thêm một dòng giống các dòng có sẵn.
   - folders là các folder hiện ra khi bấm vào strap PORTFOLIO, đúng thứ tự trên màn hình.
     skin là màu bìa: "black", "bone" (trắng giấy), "silver" (kim loại) hoặc "wine" (đỏ rượu).
     photo là ảnh trồi lên khỏi folder khi di chuột vào.
   ============================================================ */
const CONTENT = {
  signature: "Linh Vu",
  heading: ["Creative", "portfolio 26"],
  city: "hanoi",
  roles: ["Brand", "Content", "Media"],
  available: "available for freelance",   /* dòng nhỏ dưới Brand Content Media */
  hint: ["[ click the charms ]", "[ tap the charms ]"],   /* gợi ý ở trang chủ: máy tính, điện thoại */
  email: "emlinh.work@gmail.com",
  phone: "+84 858 616 919",
  threads: { handle: "@cas.ieltsbuddy", url: "https://www.threads.net/@cas.ieltsbuddy" },
  tiktok: { handle: "@caoidiboi", url: "https://www.tiktok.com/@caoidiboi" },

  folders: [
    { id: "education",   name: "education",   skin: "bone",   photo: "img/neu.jpg" },
    { id: "experience",  name: "experience",  skin: "black",  photo: "img/luce-sheet-masked.jpg" },
    { id: "tiktok",      name: "tiktok",      skin: "wine",   photo: "img/video-vocab.jpg" },
    { id: "top-video",   name: "top video",   skin: "silver", photo: "img/video-apply.jpg" },
    { id: "threads",     name: "threads",     skin: "silver", photo: "img/post-vocab.jpg" },
    { id: "skills",      name: "skills",      skin: "wine",   photo: "img/scripts.jpg" },
    { id: "photography", name: "photography", skin: "black",  photo: "img/photo-street.jpg" },
    { id: "design",      name: "design",      skin: "bone",   photo: "img/design-swish.jpg" }
  ],

  /* ba món treo trên móc: mark là chữ trên món đó, name và note là chú thích hiện bên phải khi di chuột.
     Hình ba món lấy từ ảnh trong thư mục key nên đổi mark ở đây không đổi hình. */
  charms: {
    contact: { mark: "CONTACT",   name: "contact",   note: "let's work together. email, phone, threads, tiktok" },
    work:    { mark: "PORTFOLIO", name: "portfolio", note: "eight folders of work, numbers and pictures" },
    about:   { mark: "ABOUT ME",  name: "about me",  note: "who i am outside of the files" }
  },

  about: {
    title: "Hello there, I'm Linh",
    photo: "img/portrait.jpg",
    text: [
      "I'm a creative based in Hanoi. I'm passionate about building meaningful brands, shaping creative strategies, and bringing impactful ideas to life through visual storytelling.",
      "I believe that staying curious and observant outside of work is essential to keeping my creative energy flowing."
    ]
  },

  education: {
    title: "Education",
    photo: "img/neu.jpg", photoCredit: "Photo: Youth NEU Media",
    big: [["3.91", "GPA out of 4.0"], ["8.0", "IELTS"]],
    items: [
      { name: "National Economics University", lines: ["I am currently pursuing a Bachelor's degree in Public Relations at National Economics University, where I maintain a 3.91/4.0 GPA."] },
      { name: "Language proficiency", lines: ["Vietnamese: Native", "English: Proficient - IELTS 8.0", "French: Elementary - DELF A1"] },
      { name: "Certifications", lines: ["Effective Listening (2024)", "Project Management Communication, Stakeholders & Leadership (2025)"] }
    ]
  },

  experience: {
    title: "LUCE Media Agency",
    role: "Marketing Intern", time: "Nov 2026 - Present",
    big: [["10", "social posts written per week"], ["90%", "of client feedback positive"], ["4+", "brands served"]],
    items: [
      ["Social content", "Write 10 social posts every week."],
      ["Reels scripts", "Write scripts for client reels, from content pillars to video ideas."],
      ["Media production", "Take part in the media production stage."]
    ],
    proofs: [
      ["Content pillars", ["img/luce-sheet-masked.jpg", "Content pillars sheet from a LUCE client project, client name hidden"]],
      ["Sample script", ["img/luce-script-masked.jpg", "Sample video script from a LUCE client project, client name hidden"]]
    ]
  },

  tiktok_page: {
    title: "TikTok",
    time: "Aug 2026 - Present",
    big: [["602.5K", "post views in 7 days"], ["137.1K", "total likes"], ["2,833", "followers"]],
    text: "Build a diverse content strategy covering lifestyle, self-development, and travel vlogs. Directly execute sponsored campaigns for L'Oréal, Matemade, DOL English, etc. Turned organic content into high-performing brand collaborations and viral reach.",
    period: "Dec 8 - Dec 14, 2026",
    metrics: [["Post views", "602.5K", "+1,886.9%"], ["Profile views", "21.5K", "+5,377.6%"], ["Likes", "75.1K", "+3,093.7%"], ["Comments", "284", "+358.1%"], ["Shares", "6.9K", "+6,138.7%"]],
    /* lượt xem từng ngày (nghìn), đọc gần đúng từ biểu đồ TikTok Analytics */
    days: [["Dec 8", 2], ["Dec 9", 68], ["Dec 10", 191], ["Dec 11", 183], ["Dec 12", 93], ["Dec 13", 45], ["Dec 14", 25]],
    gallery: [["img/video-apply.jpg", "402.2K views"], ["img/video-vocab.jpg", "82.6K views"], ["img/video-reading.jpg", "43.6K views"], ["img/video-listening.jpg", "40.9K views"], ["img/video-uniqlo.jpg", "25.3K views"], ["img/video-gemini.jpg", "20K views"]],
    steps: [
      ["Briefing & research", "Researched recent trends and brand guidelines to identify high-converting concepts and hooks."],
      ["Scripting & visual planning", "Wrote compelling video scripts, designed strong hooks, and engaging short-form narratives."],
      ["Production & editing", "Filmed videos and edited dynamic visuals using CapCut, creating polished thumbnail designs."],
      ["Brand execution", "Managed sponsored content for major brands (L'Oréal, DOL English, etc.) to maximize reach and conversion."]
    ],
    proof: ["img/script-table.jpg", "Video script template"]
  },

  top_video: {
    title: "My most viewed video",
    number: "402.2K", unit: "views on TikTok",
    photo: "img/video-apply.jpg",
    quote: ["“cứ apply đi”", "“chắc gì đã đỗ mà lo”"],
    /* số view, đơn vị nghìn */
    compare: [["Cứ apply đi", 402.2], ["IELTS yapping: tips vocab", 82.6], ["IELTS yapping: 8.5 reading", 43.6], ["IELTS yapping: 9.0 listening", 40.9], ["Sorry I can't love ya 3000", 25.3], ["Google Gemini hacks", 20]]
  },

  threads_page: {
    title: "Threads",
    time: "Jun 2025 - Present",
    big: [["5,000+", "followers"], ["1M", "views"], ["7M VND", "revenue within 4 months"]],
    text: "Built a personal service model reaching 5,000+ followers and 1 million views on Threads. Specialized in educational content, experiences, and self-development orientation. Established a personal service generating 7 million VND in revenue within 4 months.",
    period: "A 7-day snapshot",
    metrics: [["Views", "84,324", "+247.8%"], ["Viewers", "33,101", "+240.3%"], ["Net followers", "+126", "+2.4%"]],
    gallery: [["img/post-task1.jpg", "1.1K likes"], ["img/post-time.jpg", "726 likes"], ["img/post-vocab.jpg", "471 likes"]],
    steps: [
      ["Pain point identification", "Students lacked practical strategies and suffered from IELTS learning burnout."],
      ["Content strategy & pillars", "Established key content pillars focusing on practical tips, and authentic study motivation."],
      ["Execution", "Wrote and published Threads posts for each pillar, turning practical IELTS tips and real study experience into short, engaging content."],
      ["Performance optimization", "Analyzed post metrics and engagement data to revise content strategy, optimizing upcoming month's plan."]
    ],
    proof: ["img/scripts.jpg", "Script files"]
  },

  skills: {
    title: "My skill",
    items: [
      ["Content creation", "Develop multi-channel strategy and scriptwriting weekly, producing 4-6 social posts/week to drive deep audience engagement."],
      ["Media production", "Write scripts and produce 2-3 short-form videos/week, converting brand concepts into visual assets with 100K+ views for major brands."],
      ["Brand strategy", "Craft brand identities and channel strategies, growing personal presence on TikTok/Threads to 8K+ followers with 137K+ TikTok likes."]
    ],
    tools: [["Canva", "img/canva.jpg"], ["Lightroom", "img/lightroom.jpg"], ["CapCut", "img/capcut.jpg"], ["ChatGPT", "img/chatgpt.jpg"]],
    platforms: [["TikTok", "img/tiktok.jpg"], ["Threads", "img/threads.jpg"], ["Instagram", "img/instagram.jpg"]]
  },

  photography: {
    title: "Photography",
    text: "Exploring visual storytelling through candid snapshots and streetlife frames. I love discovering unique compositions and preserving the subtle beauty of daily life.",
    photos: [["img/photo-street.jpg", "Street life"], ["img/photo-cactus.jpg", "Cactus"], ["img/photo-bench.jpg", "On the bench"]]
  },

  design: {
    title: "Graphic design",
    text: "Crafting modern visual identities, layout designs, and aesthetic graphics rooted in strong conceptual storytelling. I also take on freelance design commissions.",
    photos: [["img/design-shotcallers.jpg", "Shotcallers"], ["img/design-james.jpg", "James Chao"], ["img/design-swish.jpg", "Swish"]]
  },

  contact: {
    title: "Let's work together",
    text: "Looking for compelling content and creative strategy? Drop me a message and I'll bring your vision to life."
  }
};
