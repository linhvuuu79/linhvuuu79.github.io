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
  heading: ["Branding &", "content media"],   /* góc trên bên trái, trang nào cũng có */
  city: "hanoi",
  roles: ["Portfolio ’26"],   /* chữ lớn bên phải trang chủ */
  available: "currently open to work",   /* dòng nhỏ dưới Portfolio ’26 */
  hint: ["[ click the charms ]", "[ tap the charms ]"],   /* gợi ý ở trang chủ: máy tính, điện thoại */
  email: "emlinh.work@gmail.com",
  linkedin: { handle: "linh-vu79", url: "https://www.linkedin.com/in/linh-vu79" },
  threads: { handle: "@cas.ieltsbuddy", url: "https://www.threads.net/@cas.ieltsbuddy" },
  tiktok: { handle: "@caoidiboi", url: "https://www.tiktok.com/@caoidiboi" },

  /* tên có hai từ thì mặt folder tự xuống hai dòng */
  folders: [
    { id: "education",      name: "education",      skin: "bone",   photo: "img/neu.jpg" },
    { id: "experience",     name: "experience",     skin: "black",  photo: "img/luce-sheet-masked.jpg" },
    { id: "social-media",   name: "social media",   skin: "wine",   photo: "img/video-vocab.jpg" },
    { id: "skills",         name: "skills",         skin: "silver", photo: "img/scripts.jpg" },
    { id: "creative-hobby", name: "creative hobby", skin: "bone",   photo: "img/photo-street.jpg" }
  ],

  /* ba món treo trên móc: mark là chữ trên món đó, name và note là chú thích hiện bên phải khi di chuột; \n là xuống dòng.
     Hình ba món lấy từ ảnh trong thư mục key nên đổi mark ở đây không đổi hình. */
  charms: {
    contact: { mark: "CONTACT",   name: "my contact",   note: "got a wild idea?\ni'm one message away" },
    work:    { mark: "PORTFOLIO", name: "my portfolio", note: "proof that i don't just scroll\nall day" },
    about:   { mark: "ABOUT ME",  name: "about me",  note: "the human behind the keychain" }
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
    school: { name: "National Economics University", text: "I am currently pursuing a Bachelor's degree in Public Relations at National Economics University, where I maintain a 3.91/4.0 GPA." },
    languages: [["Vietnamese", "Native"], ["English", "Proficient - IELTS 8.0"], ["French", "Elementary - DELF A1"]],
    certifications: [["Effective Listening", "2024"], ["Project Management Communication, Stakeholders & Leadership", "2025"]]
  },

  experience: {
    title: "LUCE Media Agency",
    role: "Marketing Intern", time: "Nov 2026 - Present",
    big: [["10", "social posts written per week"], ["90%", "of client feedback positive"], ["4+", "brands served"]],
    items: [
      ["Social content", "Write 10 social posts every week at LUCE."],
      ["Reels scripts", "Write scripts for client reels, from content pillars to video ideas."],
      ["Media production", "Take part in the media production stage."]
    ],
    proofs: [
      ["Content pillars", ["img/luce-sheet-masked.jpg", "Content pillars sheet from a LUCE client project, client name hidden"]],
      ["Sample script", ["img/luce-script-masked.jpg", "Sample video script from a LUCE client project, client name hidden"]]
    ]
  },

  /* social media: video nổi bật nhất, rồi TikTok, rồi Threads */
  social: {
    title: "Social media",
    top_video: {
      name: "top video", title: "My most viewed video",
      number: "402.2K", unit: "views on TikTok",
      photo: "img/video-apply.jpg",
      quote: ["“cứ apply đi”", "“chắc gì đã đỗ mà lo”"]
    },
    tiktok: {
      name: "tiktok", title: "TikTok", time: "Aug 2026 - Present",
      big: [["602.5K", "post views in 7 days"], ["137.1K", "total likes"], ["2,833", "followers"]],
      text: "A diverse content strategy covering lifestyle, self-development and travel vlogs, with sponsored campaigns for L'Oréal, Matemade, DOL English, etc.",
      period: "Dec 8 - Dec 14, 2026",
      metrics: [["Post views", "602.5K", "+1,886.9%"], ["Profile views", "21.5K", "+5,377.6%"], ["Likes", "75.1K", "+3,093.7%"], ["Comments", "284", "+358.1%"], ["Shares", "6.9K", "+6,138.7%"]],
      /* lượt xem từng ngày (nghìn), đọc gần đúng từ biểu đồ TikTok Analytics */
      days: [["Dec 8", 2], ["Dec 9", 68], ["Dec 10", 191], ["Dec 11", 183], ["Dec 12", 93], ["Dec 13", 45], ["Dec 14", 25]],
      gallery: [["img/video-vocab.jpg", "82.6K views"], ["img/video-reading.jpg", "43.6K views"], ["img/video-listening.jpg", "40.9K views"], ["img/video-uniqlo.jpg", "25.3K views"], ["img/video-gemini.jpg", "20K views"]]
    },
    threads: {
      name: "threads", title: "Threads", time: "Jun 2025 - Present",
      big: [["5,000+", "followers"], ["1M", "views"], ["7M VND", "revenue within 4 months"]],
      text: "Educational content, experiences and self-development, built into a personal service that earned 7 million VND within 4 months.",
      gallery: [["img/post-task1.jpg", "1.1K likes"], ["img/post-time.jpg", "726 likes"], ["img/post-vocab.jpg", "471 likes"]]
    }
  },

  skills: {
    title: "Skills",
    big: [["2-3", "short-form videos per week"], ["100K+", "views on brand videos"], ["8K+", "followers on TikTok and Threads"]],
    items: [
      ["Content creation", "Develop multi-channel strategy and scriptwriting weekly, producing 4-6 social posts/week for my own TikTok and Threads channels to drive deep audience engagement."],
      ["Media production", "Write scripts and produce short-form videos, converting brand concepts into visual assets for major brands."],
      ["Brand strategy", "Craft brand identities and channel strategies, growing personal presence on TikTok/Threads with 137K+ TikTok likes."]
    ],
    tools: [["Canva", "img/canva.jpg"], ["Lightroom", "img/lightroom.jpg"], ["CapCut", "img/capcut.jpg"], ["ChatGPT", "img/chatgpt.jpg"]],
    platforms: [["TikTok", "img/tiktok.jpg"], ["Threads", "img/threads.jpg"], ["Instagram", "img/instagram.jpg"]],
    /* cách làm chung cho TikTok và Threads */
    steps: [
      ["Research", "Study trends, brand guidelines and what the audience struggles with, to find strong concepts and hooks."],
      ["Strategy & scripting", "Set the content pillars, then write scripts, hooks and short-form narratives."],
      ["Production", "Film, edit in CapCut, design thumbnails, and write Threads posts for each pillar."],
      ["Launch & optimize", "Run brand content, read the post metrics, then adjust the upcoming month's plan."]
    ],
    proofs: [["img/script-table.jpg", "Video script template"], ["img/scripts.jpg", "Script files"]]
  },

  hobby: {
    title: "Creative hobby",
    photography: {
      name: "photography", title: "Photography",
      text: "Exploring visual storytelling through candid snapshots and streetlife frames. I love discovering unique compositions and preserving the subtle beauty of daily life.",
      photos: [["img/photo-street.jpg", "Street life"], ["img/photo-cactus.jpg", "Cactus"], ["img/photo-bench.jpg", "On the bench"]]
    },
    design: {
      name: "graphic design", title: "Graphic design",
      text: "Crafting modern visual identities, layout designs, and aesthetic graphics rooted in strong conceptual storytelling. I also take on freelance design commissions.",
      photos: [["img/design-shotcallers.jpg", "Shotcallers"], ["img/design-james.jpg", "James Chao"], ["img/design-swish.jpg", "Swish"]]
    }
  },

  contact: {
    title: "Let's work together",
    text: "Looking for compelling content and creative strategy? Drop me a message and I'll bring your vision to life."
  }
};
