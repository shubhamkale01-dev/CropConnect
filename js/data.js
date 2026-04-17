/* ============================================================
   FARMCONNECT AI — DATA.JS
   Mock data for crops, market prices, offers, users, reviews
   ============================================================ */

const AppData = {

  cropEmojis: {
    Wheat: '🌾', Rice: '🍚', Tomato: '🍅', Onion: '🧅',
    Potato: '🥔', Corn: '🌽', Soybean: '🫘', Cotton: '🏵️',
    Sugarcane: '🎋', Mango: '🥭'
  },

  // Market prices (₹/quintal)
  marketPrices: [
    { crop: 'Wheat',     price: 2450, prev: 2380, location: 'Punjab',        trend: 'up' },
    { crop: 'Rice',      price: 3200, prev: 3250, location: 'UP',            trend: 'down' },
    { crop: 'Tomato',    price: 1800, prev: 1600, location: 'Maharashtra',   trend: 'up' },
    { crop: 'Onion',     price: 2100, prev: 2150, location: 'Maharashtra',   trend: 'down' },
    { crop: 'Potato',    price: 1500, prev: 1480, location: 'UP',            trend: 'up' },
    { crop: 'Corn',      price: 2200, prev: 2180, location: 'MP',            trend: 'up' },
    { crop: 'Soybean',   price: 4800, prev: 4750, location: 'MP',            trend: 'up' },
    { crop: 'Cotton',    price: 6500, prev: 6600, location: 'Maharashtra',   trend: 'down' },
    { crop: 'Sugarcane', price: 350,  prev: 345,  location: 'UP',            trend: 'up' },
    { crop: 'Mango',     price: 5500, prev: 5200, location: 'Karnataka',     trend: 'up' },
  ],

  // AI price suggestions
  aiSuggestions: {
    Wheat:     { suggest: 2550, reason: 'Demand up 12% this week. Winter harvest ending — limited supply expected.', action: 'List above ₹2500 for best returns.' },
    Rice:      { suggest: 3100, reason: 'Monsoon surplus has stabilized. Prices likely to recover in 2 weeks.', action: 'Wait for better rates or list in batches.' },
    Tomato:    { suggest: 2000, reason: 'Cold wave damaged crops in Nashik. Supply deficit ahead.', action: 'List immediately — prices peaking.' },
    Onion:     { suggest: 2000, reason: 'Festival season demand rising, but import threat looms.', action: 'List within 3 days for optimal price.' },
    Potato:    { suggest: 1600, reason: 'Steady demand from urban markets. Cold storage nearing capacity.', action: 'Good time to sell — 6% gain expected.' },
    Corn:      { suggest: 2300, reason: 'Poultry sector demand is strong. Ethanol policy driving prices.', action: 'AI suggests holding 1 week for better rates.' },
    Soybean:   { suggest: 5000, reason: 'Global soy prices rallying due to Brazil drought.', action: 'Best profit window: next 5 days.' },
    Cotton:    { suggest: 6400, reason: 'Textile mills cutting orders. Mild downside trend.', action: 'Sell now to avoid further price drop.' },
    Sugarcane: { suggest: 360,  reason: 'Mill demand steady. Government MSP revision likely.', action: 'List at official MSP or slightly above.' },
    Mango:     { suggest: 5800, reason: 'Summer season peak. Export demand from Gulf rising 18%.', action: 'Premium grade can fetch up to ₹6200.' },
  },

  // Farmer's own listings (will be extended via addListing)
  farmerListings: [
    { id: 'l1', crop: 'Wheat',  qty: 80,  location: 'Ludhiana, Punjab',      price: 2500, desc: 'Grade A, freshly harvested', date: '2 days ago' },
    { id: 'l2', crop: 'Corn',   qty: 45,  location: 'Bhopal, MP',            price: 2250, desc: 'Hybrid variety, machine cleaned', date: '4 days ago' },
    { id: 'l3', crop: 'Onion',  qty: 30,  location: 'Nashik, Maharashtra',   price: 2100, desc: 'Fresh, no pesticides', date: '1 week ago' },
    { id: 'l4', crop: 'Mango',  qty: 20,  location: 'Ratnagiri, Maharashtra',price: 5600, desc: 'Alphonso variety, export quality', date: '3 days ago' },
  ],

  // Incoming offers on farmer's listings
  farmerOffers: [
    { id: 'o1', listingId: 'l1', crop: 'Wheat',  buyerName: 'Suresh Trading Co.', buyerRating: 4.5, offerPrice: 2480, qty: 50,  status: 'pending',  time: '2 hours ago' },
    { id: 'o2', listingId: 'l1', crop: 'Wheat',  buyerName: 'Anand Flour Mill',   buyerRating: 4.8, offerPrice: 2520, qty: 80,  status: 'pending',  time: '3 hours ago' },
    { id: 'o3', listingId: 'l2', crop: 'Corn',   buyerName: 'Poultry Fresh Farms',buyerRating: 4.2, offerPrice: 2200, qty: 45,  status: 'pending',  time: '5 hours ago' },
    { id: 'o4', listingId: 'l3', crop: 'Onion',  buyerName: 'Metro Mart',         buyerRating: 4.6, offerPrice: 2050, qty: 30,  status: 'accepted', time: '1 day ago' },
    { id: 'o5', listingId: 'l4', crop: 'Mango',  buyerName: 'FreshBox Exports',   buyerRating: 4.9, offerPrice: 5700, qty: 15,  status: 'accepted', time: '2 days ago' },
    { id: 'o6', listingId: 'l1', crop: 'Wheat',  buyerName: 'Quick Grains Ltd.',  buyerRating: 3.9, offerPrice: 2350, qty: 20,  status: 'rejected', time: '1 day ago' },
    { id: 'o7', listingId: 'l2', crop: 'Corn',   buyerName: 'Rural Agri Hub',     buyerRating: 4.1, offerPrice: 2180, qty: 25,  status: 'pending',  time: '6 hours ago' },
  ],

  // Available crops for buyers to browse (all farmers' listings)
  allCrops: [
    { id: 'c1',  crop: 'Wheat',     farmerName: 'Ramesh Kumar',  farmerRating: 4.7, qty: 80,  location: 'Ludhiana, Punjab',       locationKey: 'Punjab',      price: 2500, desc: 'Grade A, freshly harvested' },
    { id: 'c2',  crop: 'Rice',      farmerName: 'Hari Singh',    farmerRating: 4.5, qty: 120, location: 'Gorakhpur, UP',          locationKey: 'UP',          price: 3150, desc: 'Basmati, extra long grain' },
    { id: 'c3',  crop: 'Tomato',    farmerName: 'Priya Patil',   farmerRating: 4.8, qty: 25,  location: 'Nashik, Maharashtra',    locationKey: 'Maharashtra', price: 1850, desc: 'Hybrid variety, premium quality' },
    { id: 'c4',  crop: 'Onion',     farmerName: 'Mohan Rao',     farmerRating: 4.3, qty: 60,  location: 'Pune, Maharashtra',      locationKey: 'Maharashtra', price: 2100, desc: 'Red onion, farm fresh' },
    { id: 'c5',  crop: 'Potato',    farmerName: 'Ravi Sharma',   farmerRating: 4.6, qty: 90,  location: 'Agra, UP',               locationKey: 'UP',          price: 1500, desc: 'Chipsona variety' },
    { id: 'c6',  crop: 'Corn',      farmerName: 'Sunil Patel',   farmerRating: 4.2, qty: 45,  location: 'Indore, MP',             locationKey: 'MP',          price: 2250, desc: 'Yellow corn, machine harvested' },
    { id: 'c7',  crop: 'Soybean',   farmerName: 'Anil Gupta',    farmerRating: 4.9, qty: 70,  location: 'Bhopal, MP',             locationKey: 'MP',          price: 4900, desc: 'Non-GMO, high protein' },
    { id: 'c8',  crop: 'Cotton',    farmerName: 'Kaveri Devi',   farmerRating: 4.4, qty: 35,  location: 'Nagpur, Maharashtra',    locationKey: 'Maharashtra', price: 6400, desc: 'Long staple, grade 1' },
    { id: 'c9',  crop: 'Mango',     farmerName: 'Ramesh Kumar',  farmerRating: 4.7, qty: 20,  location: 'Ratnagiri, Maharashtra', locationKey: 'Maharashtra', price: 5600, desc: 'Alphonso, export quality' },
    { id: 'c10', crop: 'Wheat',     farmerName: 'Baldev Singh',  farmerRating: 4.5, qty: 200, location: 'Amritsar, Punjab',       locationKey: 'Punjab',      price: 2480, desc: 'Sharbati variety' },
    { id: 'c11', crop: 'Sugarcane', farmerName: 'Dinesh Yadav',  farmerRating: 4.0, qty: 500, location: 'Meerut, UP',             locationKey: 'UP',          price: 355,  desc: 'For jaggery/sugar mills' },
    { id: 'c12', crop: 'Tomato',    farmerName: 'Lata Kumari',   farmerRating: 4.6, qty: 40,  location: 'Kolhapur, Maharashtra',  locationKey: 'Maharashtra', price: 1750, desc: 'Cherry tomato variety' },
    { id: 'c13', crop: 'Rice',      farmerName: 'Jagdish Verma', farmerRating: 4.3, qty: 80,  location: 'Lucknow, UP',            locationKey: 'UP',          price: 3200, desc: 'Short grain, milled' },
    { id: 'c14', crop: 'Potato',    farmerName: 'Saroj Devi',    farmerRating: 4.7, qty: 150, location: 'Mathura, UP',            locationKey: 'UP',          price: 1480, desc: 'Red potato, washed' },
  ],

  // Buyer's placed bids
  buyerBids: [
    { id: 'b1', crop: 'Wheat',  farmerName: 'Ramesh Kumar',  farmerRating: 4.7, offerPrice: 2480, qty: 50, status: 'pending',  time: '2 hours ago',  location: 'Ludhiana, Punjab' },
    { id: 'b2', crop: 'Mango',  farmerName: 'Kaveri Devi',   farmerRating: 4.4, offerPrice: 5500, qty: 10, status: 'accepted', time: '1 day ago',    location: 'Nagpur, Maharashtra' },
    { id: 'b3', crop: 'Potato', farmerName: 'Ravi Sharma',   farmerRating: 4.6, offerPrice: 1450, qty: 80, status: 'rejected', time: '2 days ago',   location: 'Agra, UP' },
  ],

  // Farmer reviews
  farmerReviews: [
    { user: 'Suresh Trading Co.', avatar: '🏢', rating: 5, text: 'Excellent quality wheat! Delivered on time. Will definitely buy again.', date: '3 days ago' },
    { user: 'Anand Flour Mill',   avatar: '🏭', rating: 4, text: 'Good quality, moisture content slightly high. Overall satisfied.', date: '1 week ago' },
    { user: 'FreshBox Exports',   avatar: '📦', rating: 5, text: 'Alphonso mangoes were top-notch. Best we have sourced this season!', date: '2 weeks ago' },
  ],

  // Buyer reviews
  buyerReviews: [
    { user: 'Ramesh Kumar',  avatar: '🧑‍🌾', rating: 5, text: 'Paid promptly. Very professional buyer. Recommended!', date: '2 days ago' },
    { user: 'Kaveri Devi',   avatar: '👩‍🌾', rating: 4, text: 'Good negotiation, timely pickup. Minor issue with weighing.', date: '1 week ago' },
  ],

  // Farmer notifications
  farmerNotifications: [
    { text: 'New offer of ₹2,520/q for your Wheat listing from Anand Flour Mill!', time: '2 hours ago', unread: true },
    { text: 'Offer accepted! FreshBox Exports confirmed purchase of 15 Quintal Mango.', time: '5 hours ago', unread: true },
    { text: 'Market Alert: Tomato prices up 12% in Nashik today. Consider listing now!', time: '8 hours ago', unread: true },
    { text: 'Your Onion listing has 5 new views in the last hour.', time: '1 day ago', unread: false },
  ],

  // Buyer notifications
  buyerNotifications: [
    { text: 'Ramesh Kumar accepted your Mango bid! Coordinate pickup details.', time: '1 day ago', unread: true },
    { text: 'Price Drop Alert: Potato down 3% in Agra. Great time to buy!', time: '4 hours ago', unread: true },
    { text: 'Your Wheat bid was rejected. Place a higher offer to win the deal.', time: '2 days ago', unread: false },
  ],

  // Price trend data (last 7 days) for chart
  priceTrends: {
    Wheat: [2300, 2350, 2380, 2400, 2420, 2440, 2450],
    Rice:  [3300, 3280, 3270, 3260, 3250, 3230, 3200],
    Tomato:[1400, 1450, 1600, 1680, 1720, 1780, 1800],
    Onion: [2200, 2180, 2160, 2140, 2150, 2120, 2100],
    Potato:[1450, 1460, 1470, 1475, 1480, 1490, 1500],
    Corn:  [2100, 2120, 2150, 2170, 2180, 2200, 2200],
    Soybean:[4600,4650,4680,4700,4730,4760,4800],
    Cotton:[6700,6680,6650,6620,6600,6550,6500],
    Sugarcane:[340,342,343,345,345,348,350],
    Mango:[5000,5100,5200,5250,5300,5400,5500],
  },

  trendLabels: ['Mon','Tue','Wed','Thu','Fri','Sat','Today'],

  // Rate targets
  farmersToRate: [
    { name: 'Ravi Sharma',  avatar: '🧑‍🌾', crop: 'Potato' },
    { name: 'Hari Singh',   avatar: '👨‍🌾', crop: 'Rice'  },
  ],
  buyersToRate: [
    { name: 'Metro Mart',   avatar: '🏪', purchase: 'Onion' },
    { name: 'Anand Mill',   avatar: '🏭', purchase: 'Wheat' },
  ],
};
