/* Demo catalogue. Brands and products are made up for this practice project. */

const CATEGORIES = [
  'Electronics',
  'Computers',
  'Home & Kitchen',
  'Fashion',
  'Books',
  'Toys & Games',
  'Beauty',
  'Sports'
];

const PRODUCTS = [
  // Electronics
  {
    id: 'e1', category: 'Electronics', brand: 'Sonik', emoji: '🎧', bg: '#e8f1fb',
    title: 'Sonik Wave 450 Bluetooth On-Ear Headphones with Mic, 15 Hours Playback, Padded Ear Cushions (Midnight Blue)',
    price: 1499, mrp: 3990, rating: 4.1, reviews: 128451, prime: true,
    about: ['40mm drivers tuned for deep, punchy bass', 'Up to 15 hours of playback on a single charge', 'Built-in mic with one-tap voice assistant']
  },
  {
    id: 'e2', category: 'Electronics', brand: 'Nova', emoji: '📱', bg: '#f1ecfb',
    title: 'Nova X12 5G Smartphone (Midnight Black, 8GB RAM, 128GB Storage) with 50MP Triple Camera and 5000mAh Battery',
    price: 18999, mrp: 24999, rating: 4.3, reviews: 23410, prime: true,
    about: ['6.7-inch 120Hz AMOLED display', '50MP triple rear camera with night mode', '5000mAh battery with 67W fast charging']
  },
  {
    id: 'e3', category: 'Electronics', brand: 'Pulse', emoji: '⌚', bg: '#fdeee6',
    title: 'Pulse Fit Pro Smartwatch with 1.85" HD Display, Bluetooth Calling, 100+ Sports Modes and Heart Rate Monitor',
    price: 1799, mrp: 7999, rating: 4.0, reviews: 56112, prime: true,
    about: ['Make and receive calls from your wrist', 'Tracks heart rate, SpO2 and sleep', 'Up to 7 days of battery life']
  },
  {
    id: 'e4', category: 'Electronics', brand: 'Vista', emoji: '📺', bg: '#e6f4f1',
    title: 'Vista 108 cm (43 inches) 4K Ultra HD Smart LED TV with Dolby Audio and Built-in Streaming Apps',
    price: 23990, mrp: 42999, rating: 4.2, reviews: 18220, prime: true,
    about: ['4K Ultra HD panel with HDR10 support', '30W speakers with Dolby Audio', '3 HDMI ports and 2 USB ports']
  },
  {
    id: 'e5', category: 'Electronics', brand: 'Orbit', emoji: '🔊', bg: '#eef0f3',
    title: 'Orbit Mini Smart Speaker with Voice Assistant, Rich Bass and Smart Home Control (Charcoal)',
    price: 3499, mrp: 4999, rating: 4.4, reviews: 91034, prime: true,
    about: ['Hands-free voice control for music and alarms', 'Controls compatible lights and plugs', 'Compact design that fits any room']
  },
  {
    id: 'e6', category: 'Electronics', brand: 'SnapShot', emoji: '📷', bg: '#f6f0e4',
    title: 'SnapShot Z50 Mirrorless Camera with 16-50mm Lens, 24.2MP Sensor and 4K Video Recording',
    price: 54990, mrp: 69990, rating: 4.6, reviews: 3120, prime: false,
    about: ['24.2MP APS-C sensor for sharp, detailed photos', '4K video at 30fps with eye autofocus', 'Tilting touchscreen and built-in Wi-Fi']
  },

  // Computers
  {
    id: 'c1', category: 'Computers', brand: 'Aero', emoji: '💻', bg: '#e9eef6',
    title: 'Aero Book 14 Thin & Light Laptop (Core i5 13th Gen, 16GB RAM, 512GB SSD, Windows 11, 1.4 kg, Silver)',
    price: 52990, mrp: 71990, rating: 4.3, reviews: 6480, prime: true,
    about: ['14-inch Full HD anti-glare display', '16GB RAM and 512GB fast SSD storage', 'Backlit keyboard and fingerprint reader']
  },
  {
    id: 'c2', category: 'Computers', brand: 'Glide', emoji: '🖱️', bg: '#f3f3f3',
    title: 'Glide M2 Silent Wireless Mouse, 2.4GHz with USB Nano Receiver, 12-Month Battery Life (Black)',
    price: 599, mrp: 1295, rating: 4.4, reviews: 74230, prime: true,
    about: ['Silent clicks for quiet workspaces', 'Plug-and-play nano receiver', 'Comfortable shape for either hand']
  },
  {
    id: 'c3', category: 'Computers', brand: 'TypeMaster', emoji: '⌨️', bg: '#eef3ea',
    title: 'TypeMaster K87 Mechanical Gaming Keyboard with RGB Backlight and Blue Switches',
    price: 2499, mrp: 4999, rating: 4.3, reviews: 12870, prime: true,
    about: ['Tactile blue switches rated for 50 million presses', '18 RGB lighting modes', 'Compact 87-key layout']
  },
  {
    id: 'c4', category: 'Computers', brand: 'FlashGo', emoji: '💾', bg: '#fbeeee',
    title: 'FlashGo 128GB USB 3.2 Pen Drive with Metal Body, Read Speeds up to 150MB/s',
    price: 799, mrp: 1800, rating: 4.2, reviews: 45601, prime: false,
    about: ['Transfers a full-length film in under 30 seconds', 'Durable metal casing with key ring loop', 'Works with laptops, TVs and car stereos']
  },

  // Home & Kitchen
  {
    id: 'h1', category: 'Home & Kitchen', brand: 'BrewMate', emoji: '☕', bg: '#f5ece3',
    title: 'BrewMate 600W Drip Coffee Maker with Reusable Filter and 6-Cup Glass Carafe',
    price: 1899, mrp: 3495, rating: 4.1, reviews: 9841, prime: true,
    about: ['Brews up to 6 cups in minutes', 'Keep-warm plate holds temperature for 30 minutes', 'Washable, reusable filter']
  },
  {
    id: 'h2', category: 'Home & Kitchen', brand: 'ChefPro', emoji: '🍳', bg: '#fdf3d9',
    title: 'ChefPro Non-Stick Fry Pan 24 cm, Induction and Gas Compatible, PFOA Free',
    price: 749, mrp: 1599, rating: 4.3, reviews: 33102, prime: true,
    about: ['3-layer non-stick coating needs less oil', 'Works on induction and gas hobs', 'Stay-cool handle']
  },
  {
    id: 'h3', category: 'Home & Kitchen', brand: 'CozyNest', emoji: '🛋️', bg: '#ece8f4',
    title: 'CozyNest Oslo 3-Seater Fabric Sofa with Solid Wood Frame (Stone Grey)',
    price: 15999, mrp: 32999, rating: 4.0, reviews: 2150, prime: false,
    about: ['High-density foam seats that keep their shape', 'Solid sal wood frame', 'Easy assembly, tools included']
  },
  {
    id: 'h4', category: 'Home & Kitchen', brand: 'Bloom', emoji: '🪴', bg: '#e7f3e4',
    title: 'Bloom Ceramic Planters for Indoor Plants, Set of 3 with Drainage Trays (Matte White)',
    price: 499, mrp: 1299, rating: 4.4, reviews: 15330, prime: true,
    about: ['Three sizes for desks, shelves and windowsills', 'Drainage hole with matching tray', 'Plants not included']
  },

  // Fashion
  {
    id: 'f1', category: 'Fashion', brand: 'Urban Thread', emoji: '👕', bg: '#e4f0f7',
    title: 'Urban Thread Men\'s Regular Fit Pure Cotton Crew Neck T-Shirt (Sky Blue)',
    price: 399, mrp: 999, rating: 4.0, reviews: 62410, prime: true,
    about: ['100% combed cotton', 'Regular fit with ribbed neckline', 'Machine washable']
  },
  {
    id: 'f2', category: 'Fashion', brand: 'RunFlex', emoji: '👟', bg: '#fbe9ea',
    title: 'RunFlex Aero Men\'s Running Shoes with Breathable Mesh and Cushioned Sole',
    price: 1299, mrp: 3999, rating: 4.1, reviews: 28765, prime: true,
    about: ['Lightweight mesh upper keeps feet cool', 'Shock-absorbing EVA midsole', 'Grippy rubber outsole']
  },
  {
    id: 'f3', category: 'Fashion', brand: 'Liora', emoji: '👜', bg: '#f8eedd',
    title: 'Liora Women\'s Vegan Leather Tote Handbag with Zip Closure (Tan)',
    price: 899, mrp: 2999, rating: 4.2, reviews: 11092, prime: false,
    about: ['Fits a 14-inch laptop', 'Two inner pockets and a zip compartment', 'Durable vegan leather']
  },
  {
    id: 'f4', category: 'Fashion', brand: 'Skyline', emoji: '🕶️', bg: '#ececec',
    title: 'Skyline UV400 Protected Aviator Sunglasses for Men and Women (Black)',
    price: 549, mrp: 1999, rating: 3.9, reviews: 8804, prime: true,
    about: ['100% UV400 protection', 'Lightweight metal frame', 'Includes hard case and cleaning cloth']
  },

  // Books
  {
    id: 'b1', category: 'Books', brand: 'Paperback', emoji: '📕', bg: '#fbe8e6',
    title: 'The Quiet Mountain: A Novel (Paperback)',
    price: 299, mrp: 499, rating: 4.5, reviews: 4210, prime: true,
    about: ['A moving story about family, loss and starting again', '352 pages', 'Language: English']
  },
  {
    id: 'b2', category: 'Books', brand: 'Paperback', emoji: '📘', bg: '#e5eefb',
    title: 'Learn JavaScript in 30 Days: A Hands-On Guide for Beginners (Paperback)',
    price: 449, mrp: 799, rating: 4.4, reviews: 7602, prime: true,
    about: ['30 short lessons with practice projects', 'No previous coding experience needed', '410 pages']
  },
  {
    id: 'b3', category: 'Books', brand: 'Paperback', emoji: '📗', bg: '#e6f5e8',
    title: 'Small Habits, Big Results: Simple Steps to Change Your Life (Paperback)',
    price: 349, mrp: 599, rating: 4.6, reviews: 51230, prime: true,
    about: ['Practical ideas you can start today', 'Over 1 million copies sold', '288 pages']
  },
  {
    id: 'b4', category: 'Books', brand: 'Hardcover', emoji: '📙', bg: '#fdf0de',
    title: 'The Everyday Indian Kitchen: 120 Quick Family Recipes (Hardcover)',
    price: 599, mrp: 995, rating: 4.3, reviews: 1890, prime: false,
    about: ['120 recipes ready in under 40 minutes', 'Full-colour photographs', '256 pages']
  },

  // Toys & Games
  {
    id: 't1', category: 'Toys & Games', brand: 'Puzzly', emoji: '🧩', bg: '#eaf6e6',
    title: 'Puzzly 1000-Piece Jigsaw Puzzle for Adults and Kids, World Map Edition',
    price: 399, mrp: 899, rating: 4.2, reviews: 6030, prime: true,
    about: ['1000 precision-cut pieces', 'Finished size 70 x 50 cm', 'Poster included for reference']
  },
  {
    id: 't2', category: 'Toys & Games', brand: 'GameCore', emoji: '🎮', bg: '#eae8f8',
    title: 'GameCore Pro Wireless Controller for PC and Android with Dual Vibration',
    price: 2199, mrp: 3999, rating: 4.3, reviews: 14411, prime: true,
    about: ['Low-latency 2.4GHz wireless connection', 'Up to 20 hours of play per charge', 'Textured grips and dual vibration motors']
  },
  {
    id: 't3', category: 'Toys & Games', brand: 'Huggles', emoji: '🧸', bg: '#f9eddc',
    title: 'Huggles Super Soft Teddy Bear, 3 Feet (Brown)',
    price: 699, mrp: 1999, rating: 4.1, reviews: 22308, prime: true,
    about: ['Soft, skin-friendly plush', 'Washable outer fabric', 'Suitable for ages 3 and up']
  },

  // Beauty
  {
    id: 'be1', category: 'Beauty', brand: 'Velvet', emoji: '💄', bg: '#fce6ee',
    title: 'Velvet Matte Long-Lasting Lipstick, 12-Hour Wear (Ruby Red)',
    price: 329, mrp: 650, rating: 4.2, reviews: 18760, prime: true,
    about: ['Rich colour in a single swipe', 'Stays on for up to 12 hours', 'Enriched with vitamin E']
  },
  {
    id: 'be2', category: 'Beauty', brand: 'PureGlow', emoji: '🧴', bg: '#e4f4f6',
    title: 'PureGlow Daily Moisturising Body Lotion with Aloe Vera, 400 ml',
    price: 349, mrp: 525, rating: 4.4, reviews: 40122, prime: true,
    about: ['24-hour moisture for dry skin', 'Light, non-greasy formula', 'Dermatologically tested']
  },

  // Sports
  {
    id: 's1', category: 'Sports', brand: 'Striker', emoji: '⚽', bg: '#e9f5ea',
    title: 'Striker Match Football, Size 5, Machine Stitched (White/Black)',
    price: 499, mrp: 1100, rating: 4.0, reviews: 9320, prime: true,
    about: ['Size 5 for ages 12 and up', 'Machine-stitched 32-panel design', 'Suitable for grass and turf']
  },
  {
    id: 's2', category: 'Sports', brand: 'IronFit', emoji: '🏋️', bg: '#edeef2',
    title: 'IronFit 20 kg Adjustable Dumbbell Set for Home Gym with Connector Rod',
    price: 1499, mrp: 3999, rating: 4.1, reviews: 17654, prime: false,
    about: ['Adjust weight from 2.5 kg to 10 kg per dumbbell', 'Connector rod converts the set to a barbell', 'Anti-slip grip handles']
  },
  {
    id: 's3', category: 'Sports', brand: 'Smash', emoji: '🏸', bg: '#fdf4dc',
    title: 'Smash Pro Badminton Racquet Set of 2 with 3 Shuttlecocks and Carry Bag',
    price: 649, mrp: 1490, rating: 4.2, reviews: 12045, prime: true,
    about: ['Lightweight aluminium frame', 'Includes 3 shuttlecocks and a full-length cover', 'Good for beginners and casual play']
  },
  {
    id: 's4', category: 'Sports', brand: 'TrailX', emoji: '🚲', bg: '#e6eff9',
    title: 'TrailX Ranger 21-Speed Mountain Bicycle, 27.5-inch Wheels with Front Suspension',
    price: 8999, mrp: 16999, rating: 4.0, reviews: 3411, prime: false,
    about: ['21-speed gears for hills and city roads', 'Front suspension and dual disc brakes', 'Delivered 90% assembled']
  }
];
