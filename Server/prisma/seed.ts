import { PrismaClient, UserRole } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const amenities = [
  { name: "Swimming Pool", icon: "pool", category: "Sports & Fitness" },
  { name: "Gym", icon: "dumbbell", category: "Sports & Fitness" },
  { name: "Jogging Track", icon: "run", category: "Sports & Fitness" },
  { name: "Yoga Room", icon: "yoga", category: "Sports & Fitness" },
  { name: "Tennis Court", icon: "tennis", category: "Sports & Fitness" },
  { name: "Basketball Court", icon: "basketball", category: "Sports & Fitness" },
  { name: "Children's Play Area", icon: "play", category: "Kids & Family" },
  { name: "Daycare", icon: "child", category: "Kids & Family" },
  { name: "Kids Pool", icon: "pool", category: "Kids & Family" },
  { name: "24/7 Security", icon: "shield", category: "Security" },
  { name: "CCTV Surveillance", icon: "camera", category: "Security" },
  { name: "Intercom", icon: "phone", category: "Security" },
  { name: "Fire Alarm", icon: "fire", category: "Security" },
  { name: "Club House", icon: "building", category: "Lifestyle" },
  { name: "Community Hall", icon: "hall", category: "Lifestyle" },
  { name: "Landscaped Garden", icon: "tree", category: "Lifestyle" },
  { name: "Rooftop Garden", icon: "flower", category: "Lifestyle" },
  { name: "Party Lawn", icon: "party", category: "Lifestyle" },
  { name: "Library", icon: "book", category: "Lifestyle" },
  { name: "Senior Citizen Area", icon: "senior", category: "Lifestyle" },
  { name: "Multipurpose Hall", icon: "hall", category: "Lifestyle" },
  { name: "Spa & Sauna", icon: "spa", category: "Lifestyle" },
  { name: "Banquet Hall", icon: "hall", category: "Lifestyle" },
  { name: "Mini Theatre", icon: "movie", category: "Lifestyle" },
  { name: "Indoor Games", icon: "game", category: "Sports & Fitness" },
  { name: "Billiards Room", icon: "billiards", category: "Lifestyle" },
  { name: "Co-working Space", icon: "workspace", category: "Work" },
  { name: "High Speed Internet", icon: "wifi", category: "Work" },
  { name: "Power Backup", icon: "power", category: "Utilities" },
  { name: "Rain Water Harvesting", icon: "water", category: "Utilities" },
  { name: "Solar Panels", icon: "sun", category: "Utilities" },
  { name: "Sewage Treatment Plant", icon: "water", category: "Utilities" },
  { name: "Waste Management", icon: "recycle", category: "Utilities" },
  { name: "EV Charging Station", icon: "charger", category: "Utilities" },
  { name: "Underground Parking", icon: "parking", category: "Parking" },
  { name: "Covered Parking", icon: "parking", category: "Parking" },
  { name: "Visitor Parking", icon: "parking", category: "Parking" },
  { name: "Gated Community", icon: "gate", category: "Security" },
  { name: "Video Door Phone", icon: "camera", category: "Security" },
  { name: "Lift", icon: "elevator", category: "Utilities" },
  { name: "Water Supply 24/7", icon: "water", category: "Utilities" },
  { name: "Gas Pipeline", icon: "gas", category: "Utilities" },
];

const categories = [
  { name: "Residential", slug: "residential", type: "property", description: "Residential properties" },
  { name: "Commercial", slug: "commercial", type: "property", description: "Commercial properties" },
  { name: "Industrial", slug: "industrial", type: "property", description: "Industrial properties" },
  { name: "Investment Tips", slug: "investment-tips", type: "blog", description: "Real estate investment tips" },
  { name: "Market Trends", slug: "market-trends", type: "blog", description: "Real estate market trends" },
  { name: "Legal & Compliance", slug: "legal-compliance", type: "blog", description: "Legal aspects of real estate" },
  { name: "Interior Design", slug: "interior-design", type: "blog", description: "Home interior design ideas" },
  { name: "Government Policy", slug: "government-policy", type: "news", description: "Government policies" },
  { name: "Industry News", slug: "industry-news", type: "news", description: "Real estate industry news" },
];

async function main() {
  console.log("Seeding database...");

  const adminPassword = await bcrypt.hash("Admin@123", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@rni.com" },
    update: {},
    create: {
      email: "admin@rni.com",
      phone: "9999999999",
      password: adminPassword,
      firstName: "Super",
      lastName: "Admin",
      role: UserRole.SUPER_ADMIN,
      status: "ACTIVE",
      isActive: true,
      isApproved: true,
      isEmailVerified: true,
      isPhoneVerified: true,
    },
  });
  console.log(`Admin user: ${admin.email}`);

  const builderPassword = await bcrypt.hash("Builder@123", 12);
  const builderUser = await prisma.user.upsert({
    where: { email: "builder@rni.com" },
    update: {},
    create: {
      email: "builder@rni.com",
      phone: "8888888888",
      password: builderPassword,
      firstName: "Rajesh",
      lastName: "Kumar",
      role: UserRole.BUILDER,
      status: "ACTIVE",
      isActive: true,
      isApproved: true,
      isEmailVerified: true,
    },
  });
  console.log(`Builder user: ${builderUser.email}`);

  const company = await prisma.company.upsert({
    where: { slug: "skyline-builders" },
    update: {},
    create: {
      name: "Skyline Builders Pvt Ltd",
      slug: "skyline-builders",
      adminId: builderUser.id,
      description: "Premium real estate builders with 20+ years of experience",
      website: "https://skylinebuilders.com",
      email: "info@skylinebuilders.com",
      phone: "8888888888",
      city: "Bangalore",
      state: "Karnataka",
      country: "India",
      isVerified: true,
    },
  });
  console.log(`Company: ${company.name}`);

  await prisma.builder.upsert({
    where: { userId: builderUser.id },
    update: {},
    create: {
      userId: builderUser.id,
      companyName: "Skyline Builders Pvt Ltd",
      experience: 20,
      totalProjects: 15,
      totalProperties: 200,
      rating: 4.5,
      isFeatured: true,
      isVerified: true,
    },
  });

  const amenityRecords = await Promise.all(
    amenities.map((a) =>
      prisma.amenity.upsert({
        where: { name: a.name },
        update: {},
        create: a,
      })
    )
  );
  console.log(`Amenities: ${amenityRecords.length} seeded`);

  const categoryRecords = await Promise.all(
    categories.map((c) =>
      prisma.category.upsert({
        where: { slug: c.slug },
        update: {},
        create: c,
      })
    )
  );
  console.log(`Categories: ${categoryRecords.length} seeded`);

  const project = await prisma.project.upsert({
    where: { slug: "skyline-elevate" },
    update: {},
    create: {
      name: "Skyline Elevate",
      slug: "skyline-elevate",
      description: "A premium residential project offering world-class amenities and modern living spaces in the heart of Whitefield.",
      shortDescription: "Premium 2 & 3 BHK apartments in Whitefield",
      status: "UNDER_CONSTRUCTION",
      type: "Residential",
      city: "Bangalore",
      state: "Karnataka",
      address: "Whitefield Main Road, Bangalore",
      locality: "Whitefield",
      landmark: "ITPL",
      pincode: "560066",
      latitude: 12.9698,
      longitude: 77.7500,
      totalUnits: 200,
      availableUnits: 150,
      minPrice: 6500000,
      maxPrice: 12000000,
      minArea: 1100,
      maxArea: 2200,
      possessionDate: new Date("2026-12-31"),
      launchDate: new Date("2024-01-15"),
      reraNumber: "KA-RERA-PRM/KA/RERA/1251/309/PR/230124/006547",
      developerName: "Skyline Builders",
      isFeatured: true,
      isApproved: true,
      companyId: company.id,
      createdBy: builderUser.id,
      amenities: {
        create: amenityRecords.slice(0, 10).map((a) => ({
          amenity: { connect: { id: a.id } },
        })),
      },
    },
  });
  console.log(`Project: ${project.name}`);

  const propertyTypes = ["APARTMENT", "VILLA", "PENTHOUSE", "APARTMENT", "VILLA", "INDEPENDENT_HOUSE"] as const;
  const localities = ["Whitefield", "HSR Layout", "Koramangala", "Electronic City", "Marathahalli", "Indiranagar"];
  const propertyTitles = [
    "Skyline Elevate - 2 BHK Premium Apartment",
    "Skyline Elevate - 3 BHK Premium Apartment",
    "Skyline Elite Villa - Independent Villa",
    "Skyline Penthouse - Luxury Penthouse",
    "Skyline Garden Villa - Row Villa",
    "Skyline Heritage - Independent House",
  ];

  for (let i = 0; i < propertyTitles.length; i++) {
    const slug = propertyTitles[i].toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    await prisma.property.upsert({
      where: { slug },
      update: {},
      create: {
        title: propertyTitles[i],
        slug,
        description: `Beautiful ${propertyTypes[i].toLowerCase()} in ${localities[i]}, Bangalore. This property offers modern amenities, spacious rooms, and excellent connectivity to IT parks and commercial centers.`,
        shortDescription: `${propertyTypes[i]} in ${localities[i]}, Bangalore`,
        type: propertyTypes[i],
        status: i < 3 ? "APPROVED" : "DRAFT",
        listingType: "SALE",
        price: 6500000 + i * 1500000,
        pricePerSqFt: 5500 + i * 200,
        area: 1100 + i * 200,
        areaUnit: "sqft",
        bedrooms: propertyTypes[i] === "APARTMENT" ? 2 + (i % 2) : 3,
        bathrooms: 2,
        balconies: 1,
        floorNumber: propertyTypes[i] === "PENTHOUSE" ? 12 : i + 1,
        totalFloors: 14,
        facing: ["North", "South", "East", "West", "North-East", "South-East"][i],
        furnishing: i % 2 === 0 ? "Semi Furnished" : "Unfurnished",
        city: "Bangalore",
        state: "Karnataka",
        address: `${localities[i]}, Bangalore, Karnataka`,
        locality: localities[i],
        pincode: "560066",
        latitude: 12.9698 + (i * 0.01),
        longitude: 77.7500 + (i * 0.01),
        isFeatured: i < 3,
        isApproved: i < 3,
        companyId: company.id,
        projectId: i < 4 ? project.id : undefined,
        createdBy: builderUser.id,
        amenities: {
          create: amenityRecords.slice(i * 2, i * 2 + 5).map((a) => ({
            amenity: { connect: { id: a.id } },
          })),
        },
      },
    });
  }
  console.log("Properties seeded");

  console.log("\nSeeding complete!");
  console.log("─────────────────────────────────────");
  console.log("Admin:    admin@rni.com / Admin@123");
  console.log("Builder:  builder@rni.com / Builder@123");
  console.log("─────────────────────────────────────");
}

main()
  .catch((e) => {
    console.error("Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
