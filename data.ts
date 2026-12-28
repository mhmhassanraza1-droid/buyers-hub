import type { BlogPost, Category, Deal, Offer, Store } from "./types";

function offers(prefix: string, items: Array<[Offer["type"], string, string]>): Offer[] {
  return items.map(([type, title, code], index) => ({
    id: `${prefix}-${index + 1}`,
    type,
    title,
    code,
    endsInDays: 120 + (index % 5) * 6,
    views: 420 + index * 37,
    verified: true,
    topDeal: index === 0,
  }));
}

const storeSeeds: Array<Omit<Store, "offers"> & { deals: Array<[Offer["type"], string, string]> }> = [
  { slug: "mytheresa", name: "MyTheresa", category: "fashion", color: "#1c1c1c", accent: "#f4e7c5", blurb: "Luxury fashion with a tightly edited mix of designer clothing, bags, and jewelry.", featured: true, deals: [["code", "Get 10% Off Sitewide", "HUB10"], ["deal", "Sale Items! Get Up To 50% Off", "No Code Required"], ["deal", "Free Shipping On Orders Over $300", "No Code Required"], ["deal", "Bags! Get Up To 30% Off", "No Code Required"], ["code", "Get 5% Off On All Orders", "AUTO5"], ["deal", "Clothing! Get Up To 40% Off", "No Code Required"]] },
  { slug: "retrofete", name: "Retrofete", category: "fashion", color: "#7a1f3d", accent: "#ffd6e4", blurb: "Party-ready dresses and eveningwear with a glamorous, wearable finish.", featured: true, deals: [["code", "15% Off Your First Order", "PARTY15"], ["deal", "Dresses Up To 30% Off", "No Code Required"], ["deal", "Free Shipping Over $150", "No Code Required"], ["code", "Extra 10% Off Sale Styles", "GLOW10"]] },
  { slug: "cult-gaia", name: "Cult Gaia", category: "fashion", color: "#c4a574", accent: "#fff8ee", blurb: "Sculptural accessories and ready-to-wear with a warm, resort feel.", featured: true, deals: [["deal", "New Season Accessories", "No Code Required"], ["code", "10% Off Full-Price Styles", "GAIA10"], ["deal", "Complimentary Shipping", "No Code Required"]] },
  { slug: "jenni-kayne", name: "Jenni Kayne", category: "clothing", color: "#8d7b68", accent: "#f3ece4", blurb: "Soft neutrals, relaxed silhouettes, and everyday pieces that feel put together.", featured: true, deals: [["code", "12% Off Sitewide", "KAYNE12"], ["deal", "Cashmere Event", "No Code Required"], ["deal", "Free Returns", "No Code Required"]] },
  { slug: "michael-kors", name: "Michael Kors", category: "fashion", color: "#111111", accent: "#e8e8e8", blurb: "Handbags, watches, and ready-to-wear with frequent seasonal markdowns.", deals: [["deal", "Up To 60% Off Sale", "No Code Required"], ["code", "Extra 15% Off Sale", "MK15"], ["deal", "Free Shipping", "No Code Required"]] },
  { slug: "lucky-brand", name: "Lucky Brand", category: "clothing", color: "#b4532a", accent: "#ffe8d6", blurb: "Denim, knits, and easy weekend staples for everyday wear.", deals: [["code", "25% Off Your Order", "LUCKY25"], ["deal", "Jeans From $49", "No Code Required"]] },
  { slug: "democracy-clothing", name: "Democracy Clothing", category: "clothing", color: "#2f4a6d", accent: "#d9e6f5", blurb: "Comfort-stretch denim and polished basics built for all-day wear.", deals: [["code", "20% Off Sitewide", "DEMO20"], ["deal", "Buy More, Save More", "No Code Required"]] },
  { slug: "maaji", name: "Maaji", category: "clothing", color: "#0f7a72", accent: "#d4f4ef", blurb: "Colorful swimwear and resort pieces with reversible prints.", deals: [["deal", "Swim Sets Up To 40% Off", "No Code Required"], ["code", "10% Off First Order", "MAAJI10"]] },
  { slug: "andie-swim", name: "Andie Swim", category: "clothing", color: "#1d4e89", accent: "#dcecff", blurb: "Supportive swimwear designed for movement, coverage, and real bodies.", deals: [["code", "15% Off Swim", "ANDIE15"], ["deal", "Free Exchanges", "No Code Required"]] },
  { slug: "frankies-bikinis", name: "Frankies Bikinis", category: "fashion", color: "#e25b7a", accent: "#ffe3ea", blurb: "Playful swim and beachwear with a bright, vacation-ready look.", deals: [["deal", "New Arrivals", "No Code Required"], ["code", "10% Off Sitewide", "BEACH10"]] },
  { slug: "weatherproof", name: "Weatherproof", category: "clothing", color: "#334155", accent: "#e2e8f0", blurb: "Outerwear and cold-weather layers for commuting and weekends.", deals: [["deal", "Jackets Up To 45% Off", "No Code Required"], ["code", "Extra 10% Off", "WARM10"]] },
  { slug: "gk-hair", name: "GK Hair", category: "cosmetics", color: "#111827", accent: "#fde68a", blurb: "Salon haircare for smoothing, repair, and at-home shine.", featured: true, deals: [["code", "20% Off Haircare", "GK20"], ["deal", "Bundle And Save", "No Code Required"], ["deal", "Free Shipping Over $50", "No Code Required"]] },
  { slug: "nira", name: "Nira", category: "cosmetics", color: "#6d28d9", accent: "#ede9fe", blurb: "At-home skincare devices focused on a simple evening routine.", featured: true, deals: [["deal", "Device Bundles On Sale", "No Code Required"], ["code", "$40 Off Starter Kits", "NIRA40"]] },
  { slug: "black-girl-vitamins", name: "Black Girl Vitamins", category: "health-wellness", color: "#9d174d", accent: "#fce7f3", blurb: "Daily vitamins and wellness bundles with straightforward formulas.", deals: [["code", "15% Off Bundles", "BGV15"], ["deal", "Subscribe And Save 20%", "No Code Required"]] },
  { slug: "ag1", name: "AG1", category: "health-wellness", color: "#14532d", accent: "#dcfce7", blurb: "A daily greens drink positioned as an easy nutrition habit.", deals: [["deal", "Starter Kit Offer", "No Code Required"], ["code", "Free Welcome Kit", "AG1KIT"]] },
  { slug: "narwal", name: "Narwal", category: "home-appliances", color: "#0f766e", accent: "#ccfbf1", blurb: "Robot vacuums and mops that handle daily floor care.", featured: true, deals: [["deal", "Robot Vacuums Up To $200 Off", "No Code Required"], ["code", "Extra $30 Off", "NARWAL30"]] },
  { slug: "rlt-home", name: "RLT Home", category: "health-wellness", color: "#b91c1c", accent: "#fee2e2", blurb: "At-home red light panels and recovery tools for a calmer routine.", featured: true, deals: [["code", "$50 Off Panels", "RLT50"], ["deal", "Bundle Savings", "No Code Required"]] },
  { slug: "nexar", name: "Nexar", category: "automotive-electronics", color: "#1e3a8a", accent: "#dbeafe", blurb: "Dash cams that record the drive and help with parking incidents.", featured: true, deals: [["deal", "Beam Cameras On Sale", "No Code Required"], ["code", "15% Off Accessories", "NEXAR15"]] },
  { slug: "waterdrop", name: "Waterdrop", category: "hydration-products", color: "#0369a1", accent: "#e0f2fe", blurb: "Countertop and under-sink filters for better-tasting tap water.", deals: [["code", "12% Off Filters", "DROP12"], ["deal", "Replacement Filter Sale", "No Code Required"]] },
  { slug: "rorra", name: "Rorra", category: "home-appliances", color: "#365314", accent: "#ecfccb", blurb: "Countertop water systems for kitchens that want filtered water without a remodel.", deals: [["deal", "Countertop System Sale", "No Code Required"], ["code", "$40 Off", "RORRA40"]] },
  { slug: "sicotas", name: "Sicotas", category: "home-furniture", color: "#7c2d12", accent: "#ffedd5", blurb: "Storage furniture and desks sized for apartments and home offices.", deals: [["deal", "Furniture Up To 35% Off", "No Code Required"], ["code", "10% Off Orders Over $200", "SICO10"]] },
  { slug: "yitahome", name: "YITAHOME", category: "home-furniture", color: "#3f3f46", accent: "#f4f4f5", blurb: "Affordable sofas, beds, and patio pieces for everyday rooms.", deals: [["deal", "Living Room Event", "No Code Required"], ["code", "15% Off Sitewide", "YITA15"]] },
  { slug: "tosot", name: "TOSOT Direct", category: "home-appliances", color: "#1d4ed8", accent: "#dbeafe", blurb: "Mini-split systems for rooms that never quite match the rest of the house.", deals: [["deal", "Mini Split Seasonal Sale", "No Code Required"], ["code", "Free Shipping", "TOSOTSHIP"]] },
  { slug: "della-home", name: "Della Home", category: "home-appliances", color: "#0e7490", accent: "#cffafe", blurb: "Compact heating and cooling for apartments and add-on rooms.", deals: [["code", "$80 Off Select Units", "DELLA80"], ["deal", "Installation Kit Included", "No Code Required"]] },
  { slug: "xbloom", name: "xBloom", category: "kitchen", color: "#44403c", accent: "#f5f5f4", blurb: "Automated pour-over coffee for a consistent morning cup.", featured: true, deals: [["deal", "Brewer Launch Offer", "No Code Required"], ["code", "10% Off Pods", "BLOOM10"]] },
  { slug: "sodastream", name: "SodaStream", category: "kitchen", color: "#0284c7", accent: "#e0f2fe", blurb: "Sparkling water makers, bottles, and flavor drops.", deals: [["deal", "Machine Bundles", "No Code Required"], ["code", "15% Off Flavors", "FIZZ15"]] },
  { slug: "xtrema", name: "Xtrema Cookware", category: "kitchen", color: "#7f1d1d", accent: "#fee2e2", blurb: "Ceramic cookware for stovetop and oven cooking.", deals: [["code", "20% Off Sets", "XTREMA20"], ["deal", "Free Shipping", "No Code Required"]] },
  { slug: "timekettle", name: "Timekettle", category: "electronics", color: "#312e81", accent: "#e0e7ff", blurb: "Translation earbuds for travel conversations and meetings.", featured: true, deals: [["deal", "Translator Earbuds Sale", "No Code Required"], ["code", "$25 Off", "TALK25"]] },
  { slug: "procolored", name: "Procolored", category: "electronics", color: "#be185d", accent: "#fce7f3", blurb: "Craft printers and supplies for small-batch makers.", featured: true, deals: [["code", "10% Off Printers", "PRINT10"], ["deal", "Ink Bundle Deal", "No Code Required"]] },
  { slug: "xlaserlab", name: "Xlaserlab", category: "electronics", color: "#111827", accent: "#fef3c7", blurb: "Desktop laser tools for engraving and small workshop projects.", deals: [["deal", "Engraver Kits On Sale", "No Code Required"], ["code", "Extra 8% Off", "LASER8"]] },
  { slug: "katvr", name: "KATVR", category: "electronics", color: "#4c1d95", accent: "#ede9fe", blurb: "VR treadmills for walking through games without thumbstick drift.", deals: [["deal", "Treadmill Preorder Offer", "No Code Required"], ["code", "Accessory Credit", "KAT50"]] },
  { slug: "alphard-golf", name: "Alphard Golf", category: "sports-fitness", color: "#166534", accent: "#dcfce7", blurb: "Electric golf caddies for walking a round without carrying the bag.", deals: [["code", "$60 Off Caddies", "GOLF60"], ["deal", "Free Shipping", "No Code Required"]] },
  { slug: "cemotoride", name: "CEMOTORIDE", category: "electric-bikes", color: "#9a3412", accent: "#ffedd5", blurb: "Electric dirt bikes for trail days and neighborhood rides.", deals: [["deal", "Seasonal Bike Markdown", "No Code Required"], ["code", "Gear Bundle", "RIDE15"]] },
  { slug: "pvolve", name: "Pvolve", category: "fitness", color: "#9d174d", accent: "#fce7f3", blurb: "Low-impact training equipment and guided workouts.", deals: [["code", "20% Off Equipment", "PVOLVE20"], ["deal", "Trial Membership", "No Code Required"]] },
  { slug: "johnson-fitness", name: "Johnson Fitness", category: "fitness", color: "#1e40af", accent: "#dbeafe", blurb: "Home gym machines, bikes, and strength equipment.", deals: [["deal", "Cardio Machines On Sale", "No Code Required"], ["code", "Free Delivery", "FITSHIP"]] },
  { slug: "dupray", name: "Dupray", category: "home-appliances", color: "#0f172a", accent: "#e2e8f0", blurb: "Steam cleaners for kitchens, bathrooms, and sealed floors.", deals: [["deal", "Neat Steam Cleaner Sale", "No Code Required"], ["code", "15% Off Accessories", "STEAM15"]] },
  { slug: "your-elegant-bar", name: "Your Elegant Bar", category: "home-decor", color: "#78350f", accent: "#fef3c7", blurb: "Bar carts, glassware, and hosting pieces for a finished home bar.", featured: true, deals: [["code", "12% Off Sitewide", "BAR12"], ["deal", "Glassware Sets", "No Code Required"]] },
  { slug: "shine-of-diamond", name: "Shine of Diamond", category: "jewelery", color: "#1e293b", accent: "#f8fafc", blurb: "Everyday jewelry with a polished look and approachable pricing.", deals: [["deal", "Rings Up To 30% Off", "No Code Required"], ["code", "Extra 10% Off", "SHINE10"]] },
  { slug: "seatgeek", name: "SeatGeek", category: "ticketing-services", color: "#ea580c", accent: "#ffedd5", blurb: "Concert, sports, and theater tickets with seat maps and deal scores.", deals: [["deal", "Event Deals This Week", "No Code Required"], ["code", "App Offer", "SEATAPP"]] },
  { slug: "express", name: "Express", category: "fashion", color: "#111111", accent: "#f5f5f5", blurb: "Workwear, denim, and going-out pieces with frequent promotions.", deals: [["deal", "Up To 50% Off", "No Code Required"], ["code", "Extra 20% Off Sale", "EXP20"]] },
  { slug: "snowgoose", name: "Snowgoose", category: "sports-outdoors", color: "#1e3a5f", accent: "#e0f2fe", blurb: "Cold-weather layers and outdoor gear for winter weekends.", deals: [["code", "15% Off Outerwear", "SNOW15"], ["deal", "End Of Season Sale", "No Code Required"]] },
  { slug: "grand-patio", name: "Grand Patio", category: "home-garden", color: "#3f6212", accent: "#ecfccb", blurb: "Patio furniture and shade for outdoor rooms.", deals: [["deal", "Outdoor Sets On Sale", "No Code Required"], ["code", "10% Off", "PATIO10"]] },
  { slug: "twinkly", name: "Twinkly", category: "home-decor", color: "#6d28d9", accent: "#f5f3ff", blurb: "App-controlled lights for holidays and year-round accents.", deals: [["code", "20% Off Lights", "TWINK20"], ["deal", "Bundle And Save", "No Code Required"]] },
  { slug: "rhino-usa", name: "Rhino USA", category: "automotive", color: "#b45309", accent: "#fef3c7", blurb: "Recovery straps, tie-downs, and trail accessories.", deals: [["deal", "Recovery Kits", "No Code Required"], ["code", "15% Off", "RHINO15"]] },
  { slug: "honey-baked", name: "Honey Baked", category: "foods", color: "#9a3412", accent: "#ffedd5", blurb: "Holiday hams and meal packages for gatherings.", deals: [["deal", "Holiday Meal Offer", "No Code Required"], ["code", "Free Shipping Over $75", "HAMSHIP"]] },
  { slug: "gobel-power", name: "Gobel Power", category: "renewable-energy", color: "#065f46", accent: "#d1fae5", blurb: "Home energy gear and portable power for backup and travel.", featured: true, deals: [["deal", "Power Station Sale", "No Code Required"], ["code", "$40 Off", "GOBEL40"]] },
  { slug: "pure-bio-labs", name: "Pure Bio Labs", category: "health", color: "#134e4a", accent: "#ccfbf1", blurb: "Lab-supply style storefront used here as a sample coupon listing.", featured: true, deals: [["deal", "Sample Catalog Offer", "No Code Required"], ["code", "Demo Code 10% Off", "LAB10"]] },
  { slug: "amalia-hotel", name: "Amalia Hotel Delphi", category: "travelling", color: "#1e3a8a", accent: "#dbeafe", blurb: "A sample hotel listing for the travel section, with room and stay offers.", deals: [["deal", "Stay 3 Nights, Save 15%", "No Code Required"], ["code", "Breakfast Included", "DELPHI"]] },
];

export const stores: Store[] = storeSeeds.map(({ deals, ...store }) => ({
  ...store,
  offers: offers(store.slug, deals),
}));

export const featuredStores = stores.filter((store) => store.featured);
export const marqueeRowOne = stores.slice(0, 8);
export const marqueeRowTwo = stores.slice(8, 16);

export const categories: Category[] = [
  ["measurement-equipment", "Measurement Equipment"],
  ["vehicle-safety-equipment", "Vehicle Safety Equipment"],
  ["audio-equipment", "Audio Equipment"],
  ["personal-development", "Personal Development"],
  ["renewable-energy", "Renewable Energy"],
  ["industrial-equipment", "Industrial Equipment"],
  ["oral-care", "Oral Care"],
  ["toys", "Toys"],
  ["foods", "Foods"],
  ["jewelery", "Jewelery"],
  ["automoblie", "Automoblie"],
  ["kids", "Kids"],
  ["florist-gifts", "Florist & Gifts"],
  ["haircare", "Haircare"],
  ["cutting-equipment", "Cutting Equipment"],
  ["prepared-meals", "Prepared Meals"],
  ["electric-bikes", "Electric Bikes"],
  ["automotive-led-lighting", "Automotive LED Lighting"],
  ["eyewear", "Eyewear"],
  ["mattresses", "Mattresses"],
  ["cameras-accessories", "Cameras & Accessories"],
  ["internet-services", "Internet Services"],
  ["beauty-personal-care", "Beauty & Personal Care"],
  ["health-wellness", "Health & Wellness"],
  ["ticketing-services", "Ticketing Services"],
  ["hydration-products", "Hydration Products"],
  ["home-appliances", "Home Appliances"],
  ["home-decor", "Home Decor"],
  ["pc-accessories", "PC Accessories"],
  ["smart-home-devices", "Smart Home Devices"],
  ["automotive-electronics", "Automotive Electronics"],
  ["office-supplies", "Office Supplies"],
  ["water-sports-equipment", "Water Sports Equipment"],
  ["smart-watches", "Smart Watches"],
  ["perfumes", "Perfumes"],
  ["clothing", "Clothing"],
  ["accessories", "Accessories"],
  ["men", "Men"],
  ["cosmetics", "Cosmetics"],
  ["women", "Women"],
  ["groceries", "Groceries"],
  ["footwear", "Footwear"],
  ["fitness", "Fitness"],
  ["fashion", "Fashion"],
  ["travelling", "Travelling"],
  ["sports-outdoors", "Sports & Outdoors"],
  ["automotive", "Automotive"],
  ["health", "Health"],
  ["animal-pets", "Animal/Pets"],
  ["outdoor", "Outdoor"],
  ["furniture", "Furniture"],
  ["games", "Games"],
  ["delivery", "Delivery"],
  ["kitchen", "Kitchen"],
  ["home-garden", "Home-Garden"],
  ["phtography", "Phtography"],
  ["laptops", "Laptops"],
  ["books", "Books"],
].map(([slug, name]) => ({ slug, name }));

export const blogCategories: Category[] = [
  ["cosmetics", "Cosmetics"],
  ["clothing", "Clothing"],
  ["electronics", "Electronics"],
  ["computer-software", "Computer & Software"],
  ["fashion", "Fashion"],
  ["home-furniture", "Home & Furniture"],
  ["sports-fitness", "Sports & Fitness"],
  ["toys", "Toys"],
  ["baby-care", "Baby Care"],
  ["health", "Health"],
  ["automotive", "Automotive"],
  ["kids", "Kids"],
  ["office-furniture", "Office Furniture"],
].map(([slug, name]) => ({ slug, name }));

export const homeCategories = blogCategories.slice(0, 7);

export const spotlightFeatured: Deal[] = [
  { title: "Stephie Dress By Retrofete", salePrice: "$558", regularPrice: "$698", sale: "20%", href: "/store/retrofete", tone: "#7a1f3d", label: "Dress" },
  { title: "Visvim By MyTheresa", salePrice: "$1,489.96", regularPrice: "$1,830", sale: "30%", href: "/store/mytheresa", tone: "#1c1c1c", label: "Sneakers" },
  { title: "TALA Top By Cult Gaia", salePrice: "$789.52", regularPrice: "$1,039.66", sale: "25%", href: "/store/cult-gaia", tone: "#c4a574", label: "Top" },
];

export const spotlightGrid: Deal[] = [
  { title: "Rorra Countertop System", salePrice: "$449.00", regularPrice: "$549.00", href: "/store/rorra", tone: "#365314", label: "Water" },
  { title: "Look Good, Feel Good Bundle", salePrice: "$46.75", regularPrice: "$75.00", href: "/store/black-girl-vitamins", tone: "#9d174d", label: "Bundle" },
  { title: "Lucky Stars Day to Night Romper", salePrice: "$34.00", regularPrice: "$45.00", href: "/store/maaji", tone: "#0f7a72", label: "Romper" },
  { title: "Neat Steam Cleaner", salePrice: "$179.98", regularPrice: "$226.70", href: "/store/dupray", tone: "#0f172a", label: "Steam" },
  { title: "Nexar Beam2 Pro", salePrice: "$289.95", regularPrice: "$389.95", href: "/store/nexar", tone: "#1e3a8a", label: "Dash Cam" },
  { title: "Marathon Watch, 41mm TSAR", salePrice: "$1,550.00", regularPrice: "$1,850.00", href: "/store/mytheresa", tone: "#334155", label: "Watch" },
];

export const blogs: BlogPost[] = [
  { slug: "why-jenni-kayne-clothing-is-popular", title: "Why Jenni Kayne Clothing is Popular (A Simple Review)", excerpt: "Soft neutrals, relaxed shapes, and pieces that feel cozy without looking unfinished. Here is what stands out in a first closet edit.", category: "clothing", date: "June 12, 2026", tone: "#8d7b68", body: ["The brand’s appeal is less about trends and more about a repeatable uniform: cream knits, easy trousers, and layers that work from school pickup to dinner.", "Fit is relaxed, so sizing down is worth considering if you want a cleaner line. Fabric weight is the other thing shoppers notice first, especially in cooler months.", "If you are building a smaller wardrobe, start with one knit, one pant, and one outer layer rather than a full seasonal haul."] },
  { slug: "mytheresa-luxury-shopping", title: "MyTheresa: Where Luxury Shopping Feels Personal and Effortless", excerpt: "A luxury edit works best when the site helps you decide, not just browse. This review looks at selection, service, and when the sale is worth it.", category: "fashion", date: "June 10, 2026", tone: "#1c1c1c", body: ["MyTheresa is useful when you already know the category you want: a coat, a bag, or a pair of shoes that should last more than one season.", "The sale section is where most shoppers should start. Full price makes sense for a signature piece; everything else is easier to wait on.", "Check shipping thresholds and return timing before you check out, especially on international orders."] },
  { slug: "andie-swim-review", title: "Andie Swim: Swimwear Designed for Real Women Who Just Want to Enjoy the Water", excerpt: "A swimsuit should stay put after the first swim. This review covers support, coverage, and which cuts are easiest to wear all day.", category: "clothing", date: "June 8, 2026", tone: "#1d4e89", body: ["The strongest suits here are the ones with real structure: thicker straps, a secure seat, and fabric that does not turn sheer when wet.", "If you are between sizes, the more supportive cut is usually the better buy. Swim fabric stretches, but it should not need constant adjusting.", "A simple cover-up and a second suit in a darker color make a short trip easier to pack."] },
  { slug: "frankies-bikinis-review", title: "Frankies Bikinis: Swimwear That Makes You Feel Like the Main Character at the Beach", excerpt: "Bright prints and playful cuts are the point. Here is how the brand wears beyond the product photo.", category: "fashion", date: "June 6, 2026", tone: "#e25b7a", body: ["Frankies is at its best when you want color and a lighter, vacation mood rather than a competition suit.", "Print placement matters. A busier print hides wear better than a pale solid after a few beach days.", "Pair one statement set with a simpler backup so you are not stuck if the first fit is off."] },
  { slug: "retrofete-dresses", title: "Retrofete Dresses: Glamour That Turns Heads Without Trying Too Hard", excerpt: "Party dresses can feel costume-like. This guide looks at shine, length, and which styles still work after the event.", category: "fashion", date: "June 5, 2026", tone: "#7a1f3d", body: ["The best Retrofete dresses have a clear silhouette and just enough shine. If the sequins do all the work, the fit still has to be right.", "Check the lining and the zipper before a big night. A beautiful dress that pulls at the shoulder is not worth the photos.", "One well-fitting black or metallic dress will cover more invitations than a closet of trend pieces."] },
  { slug: "yitahome-furniture", title: "YITAHOME Furniture: Stylish, Affordable Pieces That Actually Fit Real Homes", excerpt: "Budget furniture fails when the proportions are wrong. Here is how to shop sofas, beds, and storage without guessing.", category: "home-furniture", date: "June 4, 2026", tone: "#3f3f46", body: ["Measure the doorway and the wall before you fall for a listing photo. Affordable furniture is only a win if it fits the room.", "Look for frames and hardware details, not just the fabric swatch. A low price with weak joinery shows up within a year.", "Start with the piece you use every day. A decent sofa or bed matters more than a matching set."] },
  { slug: "tosot-mini-splits", title: "TOSOT Direct Mini Splits: Reliable Comfort for Rooms the Main System Misses", excerpt: "A mini split is often the practical fix for a hot office or a cold bedroom. This review covers sizing and daily use.", category: "home-furniture", date: "June 3, 2026", tone: "#1d4ed8", body: ["Size the unit to the room, not the whole house. An oversized split short-cycles and never quite settles.", "Plan the line set and the outdoor unit location before you buy. Installation is half the project.", "Once it is running, a steady setpoint beats constant adjustments and usually costs less to operate."] },
  { slug: "sicotas-furniture", title: "Sicotas Furniture: Stylish, Functional Pieces for Modern Homes", excerpt: "Storage furniture should earn its footprint. This review looks at desks, cabinets, and pieces that tidy a small room.", category: "home-furniture", date: "June 2, 2026", tone: "#7c2d12", body: ["Sicotas is useful when you need a specific function: a desk that fits a corner, or a cabinet that hides chargers and paperwork.", "Check shelf weight and assembly time. Flat-pack savings disappear if the piece wobbles after a month.", "Match the finish to what you already own instead of buying a full collection at once."] },
  { slug: "alphard-golf-caddies", title: "Why I’m Impressed with Alphard Golf and Their Electric Golf Caddies", excerpt: "Walking the course is the fun part. Carrying the bag often is not. Here is where an electric caddie helps.", category: "sports-fitness", date: "June 1, 2026", tone: "#166534", body: ["An electric caddie makes the most sense if you walk often and your course allows them. The battery range should cover 18 holes with margin.", "Weight and fold size matter on travel days. A powerful unit that does not fit the trunk is the wrong unit.", "Practice the controls on a quiet range before a busy tee time."] },
  { slug: "nira-skincare", title: "Nira Skincare: At-Home Routines That Fit a Real Evening", excerpt: "Device skincare only works if you will actually use it. This review focuses on routine, comfort, and expectations.", category: "cosmetics", date: "May 28, 2026", tone: "#6d28d9", body: ["The useful question is not whether a device looks advanced. It is whether the session is short enough to repeat.", "Follow the schedule on the box and keep the rest of the routine simple. Stacking too many actives makes it hard to know what helped.", "Give any new routine several weeks before you judge the result."] },
  { slug: "cemotoride-dirt-bikes", title: "CEMOTORIDE Electric Dirt Bikes: Quiet Power for Trail Days", excerpt: "Electric bikes change the ride: instant torque, less noise, and a different kind of maintenance.", category: "sports-fitness", date: "May 26, 2026", tone: "#9a3412", body: ["Torque arrives immediately, so the first ride should be slow and on open ground.", "Check local trail rules before you buy. Not every path allows a motorized bike, even a quiet one.", "Charging habits and tire pressure do more for range than any accessory."] },
  { slug: "della-home-mini-splits", title: "Della Home Mini Splits: Year-Round Comfort Without a Full HVAC Project", excerpt: "When one room is always the wrong temperature, a compact split can be simpler than replacing the whole system.", category: "home-furniture", date: "May 24, 2026", tone: "#0e7490", body: ["Start with the room that causes the most complaints. A single well-placed unit often fixes the daily problem.", "Confirm voltage and mounting clearance. The cheapest unit is expensive if the wall cannot take it.", "Clean filters on a schedule. A neglected filter is the usual reason a new unit starts to feel weak."] },
  { slug: "waterdrop-filters", title: "Waterdrop Water Filters: Cleaner-Tasting Water Without a Kitchen Remodel", excerpt: "If the tap tastes flat or cloudy, a filter is often the fastest change you can make.", category: "home-furniture", date: "May 22, 2026", tone: "#0369a1", body: ["Match the filter to the problem: taste, sediment, or a specific local notice. One cartridge does not solve every issue.", "Replacement cost matters more than the starter price. Check how often the filter actually needs to change.", "A countertop unit is the easier trial if you rent or do not want to drill."] },
  { slug: "narwal-robot-vacuums", title: "Narwal Robot Vacuums: The Chore You Can Finally Stop Babysitting", excerpt: "A robot vacuum is only useful if it finishes the floor without getting stuck every afternoon.", category: "electronics", date: "May 20, 2026", tone: "#0f766e", body: ["Map quality and obstacle handling matter more than a long feature list.", "Empty the bin and check the brush after the first few runs. Hair wrap is the usual early failure.", "Use no-go zones for cords and pet bowls. A little setup saves a lot of rescues."] },
  { slug: "nexar-dash-cams", title: "Nexar Dash Cams: Peace of Mind That Follows You Down the Road", excerpt: "A dash cam is for the moment you hope never happens. This review covers placement, storage, and daily use.", category: "electronics", date: "May 18, 2026", tone: "#1e3a8a", body: ["Mount the camera where it sees the road without blocking your view, and check the angle after a week of driving.", "Cloud or local storage only helps if the footage is actually saved after an incident.", "A rear camera is worth it if you park on the street."] },
  { slug: "express-clothing", title: "Express Clothing: A Simple Review of a Best-Selling Fashion Brand", excerpt: "Workwear and weekend pieces in one place. Here is how to shop the sales without filling a cart of maybes.", category: "fashion", date: "May 16, 2026", tone: "#111111", body: ["Express is strongest in trousers, shirts, and dresses that need to look finished on a weekday.", "Sale pricing moves quickly. Know your size and the two pieces you actually need before the promotion starts.", "Tailoring a $60 pant often beats buying a cheaper pair that never sits right."] },
];

export const faqs = [
  { q: "What kind of content do you publish on ProBuyersHub?", a: "We publish product reviews, buying guides, coupon roundups, and lifestyle notes across fashion, home, beauty, and electronics. The goal is to help you compare options before you buy." },
  { q: "Are the coupons free to use?", a: "Yes. Every code and deal on this site is free to view and copy. Sample codes in this demo are placeholders until live merchant offers are connected." },
  { q: "How often are new reviews and deals added?", a: "New store pages, coupon checks, and reviews are added throughout the week. The homepage highlights the latest spotlight deals and articles." },
  { q: "Do store pages show where to shop?", a: "Yes. Each store page lists current sample offers, a short store summary, and the steps for applying a code at checkout." },
  { q: "Can I request a review or a store?", a: "Yes. Send a product or store suggestion from the contact page and we will consider it for a future review or coupon listing." },
];

export function getStore(slug: string) {
  return stores.find((store) => store.slug === slug);
}

export function getBlog(slug: string) {
  return blogs.find((blog) => blog.slug === slug);
}

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function getBlogCategory(slug: string) {
  return blogCategories.find((category) => category.slug === slug);
}

export function storesInCategory(slug: string) {
  return stores.filter((store) => store.category === slug);
}

export function blogsInCategory(slug: string) {
  return blogs.filter((blog) => blog.category === slug);
}

export function searchSite(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return { stores: [] as Store[], blogs: [] as BlogPost[] };
  return {
    stores: stores.filter((store) => store.name.toLowerCase().includes(q) || store.category.includes(q)),
    blogs: blogs.filter((blog) => blog.title.toLowerCase().includes(q) || blog.excerpt.toLowerCase().includes(q)),
  };
}

export const affiliateNetworks = ["AWIN", "CJ", "Impact", "Rakuten", "ShareASale", "Partnerize", "FlexOffers", "AvantLink"];
