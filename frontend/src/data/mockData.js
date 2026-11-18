// Comprehensive mock data for Agri Connect marketplace

export const CATEGORIES = [
  {
    id: 1,
    name: "Fresh Vegetables",
    slug: "vegetables",
    icon: "Carrot",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80",
    itemCount: 42
  },
  {
    id: 2,
    name: "Organic Fruits",
    slug: "fruits",
    icon: "Apple",
    image: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=600&q=80",
    itemCount: 35
  },
  {
    id: 3,
    name: "Grains & Cereals",
    slug: "grains",
    icon: "Wheat",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=80",
    itemCount: 28
  },
  {
    id: 4,
    name: "Aromatic Spices",
    slug: "spices",
    icon: "Sparkles",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=600&q=80",
    itemCount: 19
  },
  {
    id: 5,
    name: "Pulses & Legumes",
    slug: "pulses",
    icon: "CircleDot",
    image: "https://images.unsplash.com/photo-1515942661900-94b3d1972591?auto=format&fit=crop&w=600&q=80",
    itemCount: 24
  },
  {
    id: 6,
    name: "Dairy & Natural Oils",
    slug: "dairy",
    icon: "Milk",
    image: "https://images.unsplash.com/photo-1528750997573-59b89d56f4f7?auto=format&fit=crop&w=600&q=80",
    itemCount: 16
  }
];

export const INITIAL_PRODUCTS = [
  {
    id: 101,
    farmerId: 1,
    farmerName: "Rameshwar Patil",
    farmName: "Green Valley Organics",
    farmerCity: "Nashik, Maharashtra",
    farmerPhone: "+91 98765 43210",
    title: "Fresh Farm Red Tomatoes",
    categoryId: 1,
    categoryName: "Fresh Vegetables",
    price: 32.00,
    unit: "kg",
    stock: 450,
    minOrder: 5,
    harvestDate: "2026-11-16",
    isOrganic: true,
    rating: 4.8,
    reviewsCount: 36,
    status: "available",
    image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80",
    description: "Vine-ripened, firm red tomatoes naturally cultivated without chemical pesticides. Rich in Lycopene and vitamin C, ideal for table use, purees, and long shelf life."
  },
  {
    id: 102,
    farmerId: 1,
    farmerName: "Rameshwar Patil",
    farmName: "Green Valley Organics",
    farmerCity: "Nashik, Maharashtra",
    farmerPhone: "+91 98765 43210",
    title: "Organic Red Onions (Medium-Large)",
    categoryId: 1,
    categoryName: "Fresh Vegetables",
    price: 28.50,
    unit: "kg",
    stock: 820,
    minOrder: 10,
    harvestDate: "2026-11-12",
    isOrganic: true,
    rating: 4.7,
    reviewsCount: 52,
    status: "available",
    image: "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=800&q=80",
    description: "Naturally cured high-pungency red onions. Carefully graded and dried for enhanced shelf life and excellent storage retention."
  },
  {
    id: 103,
    farmerId: 2,
    farmerName: "Sukhwinder Singh",
    farmName: "Golden Fields Agro",
    farmerCity: "Ludhiana, Punjab",
    farmerPhone: "+91 98123 45678",
    title: "Premium Sharbati Whole Wheat Grains",
    categoryId: 3,
    categoryName: "Grains & Cereals",
    price: 45.00,
    unit: "kg",
    stock: 2500,
    minOrder: 25,
    harvestDate: "2026-11-05",
    isOrganic: false,
    rating: 4.9,
    reviewsCount: 84,
    status: "available",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=800&q=80",
    description: "High-protein golden Sharbati wheat grains from Punjab soil. Produces extra soft and aromatic rotis. Triple cleaned and machine sorted."
  },
  {
    id: 104,
    farmerId: 3,
    farmerName: "Lakshmi Narayana",
    farmName: "Cauvery Delta Greens",
    farmerCity: "Thanjavur, Tamil Nadu",
    farmerPhone: "+91 94455 66778",
    title: "Traditional Sona Masoori Raw Rice",
    categoryId: 3,
    categoryName: "Grains & Cereals",
    price: 64.00,
    unit: "kg",
    stock: 1400,
    minOrder: 10,
    harvestDate: "2026-10-28",
    isOrganic: true,
    rating: 4.9,
    reviewsCount: 61,
    status: "available",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80",
    description: "Lightweight, aromatic, low starch aged Sona Masoori raw rice grown along the fertile river plains using bio-compost fertilizers."
  },
  {
    id: 105,
    farmerId: 4,
    farmerName: "Kavita Deshmukh",
    farmName: "Sahyadri Orchards",
    farmerCity: "Ratnagiri, Maharashtra",
    farmerPhone: "+91 97654 32190",
    title: "Direct Orchard Alphonso Mangoes",
    categoryId: 2,
    categoryName: "Organic Fruits",
    price: 380.00,
    unit: "crate",
    stock: 65,
    minOrder: 1,
    harvestDate: "2026-11-15",
    isOrganic: true,
    rating: 5.0,
    reviewsCount: 110,
    status: "available",
    image: "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=800&q=80",
    description: "Naturally tree-ripened GI-tagged Alphonso (Hapus) mangoes packed in hay crates. 12 pieces per crate with sweet saffron aroma."
  },
  {
    id: 106,
    farmerId: 1,
    farmerName: "Rameshwar Patil",
    farmName: "Green Valley Organics",
    farmerCity: "Nashik, Maharashtra",
    farmerPhone: "+91 98765 43210",
    title: "Crisp Green Bell Peppers (Capsicum)",
    categoryId: 1,
    categoryName: "Fresh Vegetables",
    price: 48.00,
    unit: "kg",
    stock: 180,
    minOrder: 3,
    harvestDate: "2026-11-17",
    isOrganic: true,
    rating: 4.6,
    reviewsCount: 19,
    status: "available",
    image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=800&q=80",
    description: "Thick-walled, crunchy green bell peppers harvested at dawn. High moisture content and vibrant color for salads and stir-fries."
  },
  {
    id: 107,
    farmerId: 5,
    farmerName: "Anil Kumar Gowda",
    farmName: "Malnad Spice Estate",
    farmerCity: "Chikmagalur, Karnataka",
    farmerPhone: "+91 98450 12345",
    title: "Whole Green Cardamom (8mm Bold)",
    categoryId: 4,
    categoryName: "Aromatic Spices",
    price: 1850.00,
    unit: "kg",
    stock: 90,
    minOrder: 1,
    harvestDate: "2026-11-10",
    isOrganic: true,
    rating: 4.9,
    reviewsCount: 44,
    status: "available",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
    description: "Sun-dried bold 8mm aromatic green cardamom pods from the misty hills of Western Ghats. High essential oil fragrance."
  },
  {
    id: 108,
    farmerId: 3,
    farmerName: "Lakshmi Narayana",
    farmName: "Cauvery Delta Greens",
    farmerCity: "Thanjavur, Tamil Nadu",
    farmerPhone: "+91 94455 66778",
    title: "Unpolished Organic Toor Dal (Pigeon Pea)",
    categoryId: 5,
    categoryName: "Pulses & Legumes",
    price: 135.00,
    unit: "kg",
    stock: 400,
    minOrder: 5,
    harvestDate: "2026-11-08",
    isOrganic: true,
    rating: 4.7,
    reviewsCount: 27,
    status: "available",
    image: "https://images.unsplash.com/photo-1515942661900-94b3d1972591?auto=format&fit=crop&w=800&q=80",
    description: "Chemical-free unpolished yellow toor dal with natural retention of nutrients, dietary fiber and earthy flavor."
  }
];

export const DEMO_USERS = {
  farmer: {
    id: 1,
    fullName: "Rameshwar Patil",
    email: "farmer@agriconnect.com",
    role: "farmer",
    phone: "+91 98765 43210",
    city: "Nashik",
    state: "Maharashtra",
    farmName: "Green Valley Organics",
    farmSize: "14 Acres",
    kycStatus: "verified",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
  },
  buyer: {
    id: 10,
    fullName: "Priya Sharma",
    email: "buyer@agriconnect.com",
    role: "buyer",
    phone: "+91 99887 76655",
    city: "Pune",
    state: "Maharashtra",
    deliveryAddress: "Flat 402, Sunshine Heights, Baner Road",
    pincode: "411045",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80"
  },
  delivery: {
    id: 20,
    fullName: "Vikram Jadhav",
    email: "delivery@agriconnect.com",
    role: "delivery",
    phone: "+91 91234 56780",
    vehicleType: "Tata Ace (Mini Truck)",
    vehicleNumber: "MH-15-EC-4021",
    isAvailable: true,
    rating: 4.9,
    tripsCompleted: 148,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80"
  },
  admin: {
    id: 99,
    fullName: "Dr. Arvind Mehta",
    email: "admin@agriconnect.com",
    role: "admin",
    phone: "+91 90000 11223",
    department: "Platform Governance & Quality Control",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80"
  }
};

export const INITIAL_ORDERS = [
  {
    id: "ORD-2026-9041",
    buyerId: 10,
    buyerName: "Priya Sharma",
    buyerPhone: "+91 99887 76655",
    deliveryAddress: "Flat 402, Sunshine Heights, Baner Road, Pune 411045",
    date: "2026-11-18 10:30 AM",
    status: "in_transit",
    paymentStatus: "paid",
    paymentMethod: "UPI (Simulated)",
    totalAmount: 940.00,
    deliveryPartnerId: 20,
    deliveryPartnerName: "Vikram Jadhav",
    deliveryPartnerPhone: "+91 91234 56780",
    vehicle: "Tata Ace (MH-15-EC-4021)",
    pickupOtp: "4821",
    deliveryOtp: "8392",
    timeline: [
      { status: "placed", time: "10:30 AM", label: "Order Placed by Buyer", done: true },
      { status: "confirmed", time: "11:00 AM", label: "Accepted by Farmer Rameshwar", done: true },
      { status: "packed", time: "01:15 PM", label: "Packed at Green Valley Farm", done: true },
      { status: "in_transit", time: "03:45 PM", label: "Picked up by Driver Vikram", done: true },
      { status: "delivered", time: "Expected by 06:30 PM", label: "Delivery with OTP Verification", done: false }
    ],
    items: [
      {
        id: 101,
        title: "Fresh Farm Red Tomatoes",
        quantity: 15,
        unit: "kg",
        price: 32.00,
        subtotal: 480.00,
        farmerId: 1,
        farmerName: "Rameshwar Patil",
        image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: 106,
        title: "Crisp Green Bell Peppers (Capsicum)",
        quantity: 8,
        unit: "kg",
        price: 48.00,
        subtotal: 384.00,
        farmerId: 1,
        farmerName: "Rameshwar Patil",
        image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=400&q=80"
      }
    ],
    deliveryFee: 76.00
  },
  {
    id: "ORD-2026-8912",
    buyerId: 10,
    buyerName: "Priya Sharma",
    buyerPhone: "+91 99887 76655",
    deliveryAddress: "Flat 402, Sunshine Heights, Baner Road, Pune 411045",
    date: "2026-11-14 02:15 PM",
    status: "delivered",
    paymentStatus: "paid",
    paymentMethod: "Credit Card (Simulated)",
    totalAmount: 1180.00,
    deliveryPartnerId: 20,
    deliveryPartnerName: "Vikram Jadhav",
    pickupOtp: "1102",
    deliveryOtp: "5534",
    items: [
      {
        id: 103,
        title: "Premium Sharbati Whole Wheat Grains",
        quantity: 25,
        unit: "kg",
        price: 45.00,
        subtotal: 1125.00,
        farmerId: 2,
        farmerName: "Sukhwinder Singh",
        image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=400&q=80"
      }
    ],
    deliveryFee: 55.00
  }
];

export const AVAILABLE_DELIVERY_JOBS = [
  {
    id: "JOB-7701",
    orderId: "ORD-2026-9110",
    farmerName: "Rameshwar Patil",
    pickupAddress: "Green Valley Farm, Dindori Road, Nashik",
    farmerPhone: "+91 98765 43210",
    dropAddress: "Sector 14, Vashi, Navi Mumbai",
    buyerName: "Reliance Fresh Warehouse",
    buyerPhone: "+91 98200 44556",
    packageWeight: "350 kg (Tomatoes & Onions)",
    distance: "165 km",
    payout: 2450.00,
    status: "open",
    urgent: true
  },
  {
    id: "JOB-7702",
    orderId: "ORD-2026-9114",
    farmerName: "Kavita Deshmukh",
    pickupAddress: "Sahyadri Orchards, Lanja, Ratnagiri",
    farmerPhone: "+91 97654 32190",
    dropAddress: "Kothrud, Pune",
    buyerName: "Organic Delights Retail",
    buyerPhone: "+91 93700 88990",
    packageWeight: "12 Crates (Alphonso Mangoes)",
    distance: "290 km",
    payout: 4200.00,
    status: "open",
    urgent: false
  }
];

export const KYC_REQUESTS = [
  {
    id: 1,
    farmerName: "Baldev Singh Sandhu",
    email: "baldev@punjagro.com",
    phone: "+91 94170 33445",
    farmName: "Sandhu Organic Farms",
    farmSize: "28 Acres",
    city: "Bhatinda, Punjab",
    documentType: "Kisan Credit Card & Land Record 7/12",
    submittedDate: "2026-11-17",
    status: "pending",
    documentImage: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    farmerName: "Ganesh Ramalingam",
    email: "ganesh@vellorefarms.in",
    phone: "+91 98412 77889",
    farmName: "Palar Basin Agro",
    farmSize: "9.5 Acres",
    city: "Vellore, Tamil Nadu",
    documentType: "Aadhaar + Patta Chitta Certificate",
    submittedDate: "2026-11-18",
    status: "pending",
    documentImage: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=600&q=80"
  }
];
