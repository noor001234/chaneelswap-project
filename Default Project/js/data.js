/* ============================================================
   data.js — Plain JS catalog & content data consumed by React
   (No framework dependency; safe to edit without a build step)
   ============================================================ */

window.chaneeelswapData = (function () {
  const niches = [
    "All", "Entertainment", "Gaming", "Food", "Movies", "Lifestyle",
    "Fashion", "Tech", "Education", "Music", "Animals", "Other"
  ];
  const languages = ["All", "EN", "HI", "AR", "ES", "FR", "PT", "RU"];
  const countries = ["All", "United States", "India", "United Kingdom", "Canada", "Germany", "Brazil", "UAE"];
  const monetizations = ["All", "Monetized", "Non-monetized"];

  const channels = [
    {
      id: "nova-frames", name: "Nova Frames", niche: "Entertainment", language: "EN",
      country: "United States", subscribers: 498000, price: 530, monthlyRevenue: 100,
      monetized: true, instant: true, verified: true, recommended: true, ageYears: 6,
      videos: 412, views: 48200000, palette: ["#1e3cff", "#6b21a8", "#0b1035"],
      motif: "rings", handle: "@novaframes"
    },
    {
      id: "kitchen-with-layla", name: "Kitchen with Layla", niche: "Food", language: "AR",
      country: "UAE", subscribers: 188000, price: 1200, monthlyRevenue: 0,
      monetized: false, instant: false, verified: true, recommended: false, ageYears: 4,
      videos: 265, views: 19400000, palette: ["#f97316", "#dc2626", "#431407"],
      motif: "waves", handle: "@kitchenwithlayla"
    },
    {
      id: "cine-pulse", name: "Cine Pulse", niche: "Movies", language: "HI",
      country: "India", subscribers: 570000, price: 279, monthlyRevenue: 0,
      monetized: false, instant: false, verified: false, recommended: false, ageYears: 5,
      videos: 890, views: 71300000, palette: ["#0f172a", "#334155", "#7c3aed"],
      motif: "grid", handle: "@cinepulse"
    },
    {
      id: "fact-forge", name: "Fact Forge", niche: "Entertainment", language: "HI",
      country: "India", subscribers: 188000, price: 450, monthlyRevenue: 100,
      monetized: true, instant: true, verified: true, recommended: true, ageYears: 3,
      videos: 330, views: 22600000, palette: ["#2563eb", "#06b6d4", "#0c1a3a"],
      motif: "rings", handle: "@factforge"
    },
    {
      id: "pixel-raid", name: "Pixel Raid", niche: "Gaming", language: "EN",
      country: "United Kingdom", subscribers: 188000, price: 449, monthlyRevenue: 0,
      monetized: true, instant: true, verified: true, recommended: false, ageYears: 4,
      videos: 540, views: 31100000, palette: ["#7c3aed", "#db2777", "#1e1035"],
      motif: "grid", handle: "@pixelraid"
    },
    {
      id: "sakura-animates", name: "Sakura Animates", niche: "Gaming", language: "EN",
      country: "Canada", subscribers: 1210, price: 139, monthlyRevenue: 0,
      monetized: true, instant: false, verified: true, recommended: false, ageYears: 3,
      videos: 78, views: 420000, palette: ["#ec4899", "#8b5cf6", "#31103b"],
      motif: "waves", handle: "@sakuraanimates"
    },
    {
      id: "zephyr-plays", name: "Zephyr Plays", niche: "Gaming", language: "EN",
      country: "United States", subscribers: 1080, price: 149, monthlyRevenue: 0,
      monetized: true, instant: false, verified: false, recommended: false, ageYears: 2,
      videos: 94, views: 610000, palette: ["#0ea5e9", "#2563eb", "#082f49"],
      motif: "rings", handle: "@zephyrplays"
    },
    {
      id: "coffee-and-chapters", name: "A Story with Coffee", niche: "Lifestyle", language: "EN",
      country: "United Kingdom", subscribers: 1870, price: 190, monthlyRevenue: 0,
      monetized: true, instant: false, verified: true, recommended: false, ageYears: 4,
      videos: 142, views: 980000, palette: ["#b45309", "#f59e0b", "#291505"],
      motif: "waves", handle: "@storywithcoffee"
    },
    {
      id: "atelier-dz", name: "Atelier DZ", niche: "Fashion", language: "FR",
      country: "Germany", subscribers: 1080, price: 190, monthlyRevenue: 0,
      monetized: true, instant: false, verified: false, recommended: false, ageYears: 3,
      videos: 118, views: 740000, palette: ["#be123c", "#f43f5e", "#310a18"],
      motif: "grid", handle: "@atelierdz"
    },
    {
      id: "courtroom-alert", name: "The Courtroom Alert", niche: "Other", language: "EN",
      country: "United States", subscribers: 1030, price: 200, monthlyRevenue: 0,
      monetized: true, instant: false, verified: true, recommended: false, ageYears: 3,
      videos: 210, views: 1320000, palette: ["#1e293b", "#475569", "#0b1220"],
      motif: "grid", handle: "@courtroomalert"
    },
    {
      id: "wild-cubs", name: "Wild Cubs", niche: "Animals", language: "EN",
      country: "Canada", subscribers: 1370, price: 179, monthlyRevenue: 0,
      monetized: true, instant: false, verified: false, recommended: false, ageYears: 5,
      videos: 164, views: 1120000, palette: ["#15803d", "#84cc16", "#0b2412"],
      motif: "rings", handle: "@wildcubs"
    },
    {
      id: "xeno-vision", name: "XenoVision", niche: "Tech", language: "EN",
      country: "United States", subscribers: 1090, price: 250, monthlyRevenue: 0,
      monetized: true, instant: false, verified: true, recommended: false, ageYears: 2,
      videos: 86, views: 690000, palette: ["#4f46e5", "#06b6d4", "#0b1035"],
      motif: "grid", handle: "@xenovision"
    },
    {
      id: "anya-stories", name: "Anya Stories", niche: "Lifestyle", language: "RU",
      country: "Germany", subscribers: 4060, price: 190, monthlyRevenue: 0,
      monetized: false, instant: false, verified: true, recommended: false, ageYears: 4,
      videos: 203, views: 1840000, palette: ["#9333ea", "#ec4899", "#230b36"],
      motif: "waves", handle: "@anyastories"
    },
    {
      id: "pieces-of-heart", name: "Pieces of My Heart", niche: "Music", language: "ES",
      country: "Brazil", subscribers: 1170, price: 190, monthlyRevenue: 0,
      monetized: true, instant: false, verified: false, recommended: false, ageYears: 3,
      videos: 129, views: 820000, palette: ["#e11d48", "#fb923c", "#3a0b18"],
      motif: "rings", handle: "@piecesofheart"
    },
    {
      id: "daily-with-omar", name: "Daily with Omar", niche: "Lifestyle", language: "EN",
      country: "UAE", subscribers: 1310, price: 190, monthlyRevenue: 0,
      monetized: false, instant: false, verified: true, recommended: false, ageYears: 2,
      videos: 97, views: 510000, palette: ["#0d9488", "#22c55e", "#062b26"],
      motif: "waves", handle: "@dailywithomar"
    },
    {
      id: "dhahab-tales", name: "Dhahab Tales", niche: "Education", language: "AR",
      country: "UAE", subscribers: 1170, price: 190, monthlyRevenue: 0,
      monetized: true, instant: false, verified: false, recommended: false, ageYears: 4,
      videos: 310, views: 1650000, palette: ["#ca8a04", "#f59e0b", "#2e1c04"],
      motif: "grid", handle: "@dhahabtales"
    }
  ];

  const categories = [
    { label: "1,000 Subscribers", desc: "Entry level channels past the monetization threshold. A fast, low cost start.", icon: "sparkles", filter: { minSubs: 1000, maxSubs: 9999 } },
    { label: "10,000 Subscribers", desc: "Growing channels with a real audience and momentum.", icon: "trending", filter: { minSubs: 10000, maxSubs: 99999 } },
    { label: "100K Subscribers", desc: "Established channels with strong reach and brand deals.", icon: "flame", filter: { minSubs: 100000, maxSubs: 999999 } },
    { label: "1M+ Subscribers", desc: "Premium creator channels with massive audience and authority.", icon: "crown", filter: { minSubs: 1000000 } },
    { label: "Pre-Monetized Channels", desc: "Already in the YouTube Partner Program. Earn from day one.", icon: "dollar", filter: { monetized: "Monetized" } },
    { label: "Aged Channels", desc: "Old channels with years of upload history and an audience you can wake up.", icon: "clock", filter: { minAge: 4 } }
  ];

  const steps = [
    {
      icon: "mouse",
      title: "Choose a YouTube channel,",
      highlight: 'click "Buy"',
      tail: " and fill out your details."
    },
    {
      icon: "handshake",
      title: "Pay securely",
      highlight: "after the seller accepts. Funds are held in chaneeelswap escrow — zero risk.",
      tail: ""
    },
    {
      icon: "check",
      title: "Accept",
      highlight: "the channel invitation via Google Brand Account",
      tail: " and start using it immediately."
    }
  ];

  const faqs = [
    {
      q: "Is it safe to buy a YouTube channel?",
      a: "Yes, when the transfer runs through Google's official Brand Account system and payment is protected by escrow. You never share your Google password; the seller invites you as a manager/owner and funds are released only after you confirm full access."
    },
    {
      q: "Is it legal to buy a YouTube channel?",
      a: "Buying and selling a YouTube channel as a business asset is generally permitted when ownership is transferred properly through Google Brand Accounts and the channel follows YouTube's Terms of Service. We recommend reviewing current platform policies for your region."
    },
    {
      q: "How much does a YouTube channel cost?",
      a: "Prices on chaneeelswap start around $50 for starter channels and reach $50,000+ for established, revenue-generating brands. Price depends on subscribers, niche, monetization status, monthly revenue, and audience quality."
    },
    {
      q: "What is the difference between buying a channel and a YouTube account?",
      a: "A channel is the public brand people subscribe to; an account is the Google login behind it. On chaneeelswap you buy the channel via Brand Account transfer — never a username and password — so you keep full control of your own Google account."
    },
    {
      q: "Where is the best place to buy a YouTube channel or account?",
      a: "Use a specialized marketplace with identity-verified sellers, due diligence checks, fixed prices, escrow protection, and a real track record of completed transfers."
    },
    {
      q: "How do I verify a channel's condition before buying?",
      a: "Every Verified listing includes a due diligence report covering analytics, traffic sources, copyright/strikes history, and monetization status. You can also request an expert review before paying."
    },
    {
      q: "Can a seller recover access after the sale?",
      a: "Once the Google Brand Account ownership transfer completes and all managers are removed, the previous owner has no access. Escrow protects your payment until that handover is confirmed."
    },
    {
      q: "Does chaneeelswap offer a guarantee?",
      a: "Yes. Funds stay in escrow until you confirm ownership. If the channel does not match its listing or the seller disappears mid-deal, your money is refunded. For help with any deal, write to support@chaneelswap.com."
    }
  ];

  const reviews = [
    { name: "Marcus T.", meta: "Bought Gaming channel · 2 weeks ago", text: "The transfer took less than two hours. Escrow held the payment until I was added as owner, and the agent stayed in the deal chat the whole time." },
    { name: "Sofia R.", meta: "Bought Food channel · 1 month ago", text: "Analytics matched the listing exactly. I appreciated the due diligence report — it flagged a small copyright issue before I paid." },
    { name: "Daniel K.", meta: "Bought Tech channel · 3 weeks ago", text: "Fixed prices mean no bidding wars. Found a monetized channel in my niche, closed it in a day, and started uploading right away." },
    { name: "Amina H.", meta: "Bought Lifestyle channel · 2 months ago", text: "Support answered every question within minutes. The Brand Account transfer was clean and my own Google email stayed completely separate." },
    { name: "Lucas M.", meta: "Bought Entertainment channel · 1 month ago", text: "Third deal here. Verified listings and real transaction history make this the only marketplace I trust for channel acquisitions." },
    { name: "Priya S.", meta: "Sold Education channel · 3 weeks ago", text: "Smooth sale from listing to payout. The escrow system protects both sides, and I got paid as soon as the buyer confirmed ownership." }
  ];

  const comparison = [
    { feature: "YouTube specialization", ours: "YouTube only", theirs: "All social media / digital assets", oursCheck: true, theirsCheck: false },
    { feature: "Escrow protection", ours: "Built-in", theirs: "Varies", oursCheck: true, theirsCheck: false },
    { feature: "Verified sellers", ours: "Identity verified", theirs: "Mostly self-listed", oursCheck: true, theirsCheck: false },
    { feature: "No auction format", ours: "Fixed-price", theirs: "Fixed or auctions", oursCheck: true, theirsCheck: false },
    { feature: "Fast transfer", ours: "Usually <2 hrs", theirs: "Varies, up to weeks", oursCheck: true, theirsCheck: false },
    { feature: "Channel-specific filters", ours: "Built for YouTube", theirs: "Generic", oursCheck: true, theirsCheck: false },
    { feature: "Real transaction data", ours: "10,000+ deals", theirs: "Not shared or partial", oursCheck: true, theirsCheck: false }
  ];

  const seoBlocks = [
    {
      title: "About chaneeelswap",
      body: "chaneeelswap is a dedicated marketplace where creators, founders and investors buy and sell YouTube channels with confidence. Every listing shows the essentials up front — niche, subscribers, language, monetization status, upload history and fixed price — so you can compare channels without endless back-and-forth. No auctions, no bidding wars, no surprise offers: what you see is what you pay."
    },
    {
      title: "Real Ownership, Not Shared Passwords",
      body: "A channel is more than a login. On chaneeelswap, ownership is handed over to your own Google account through a Brand Account transfer. You never share your password and you never depend on somebody else's credentials, so security, recovery settings and long-term control stay in your hands from day one."
    },
    {
      title: "Escrow-Protected Transfers",
      body: "Your payment is held in escrow until you confirm the channel is fully yours. Our transfer team coordinates the invitation, checks listing details against live analytics, and stays with both sides until the handover is complete. If a seller disappears mid-deal or the channel does not match its description, your funds stay protected."
    },
    {
      title: "Support That Stays With You",
      body: "Buying or selling a channel is a big decision, so our team is here for every step — from choosing the right listing and reviewing analytics to completing the Brand Account transfer. Questions about a channel, an escrow payment, or selling your own asset? Email support@chaneelswap.com and a real person will help you out."
    }
  ];

  return {
    niches, languages, countries, monetizations,
    channels, categories, steps, faqs, reviews, comparison, seoBlocks
  };
})();
