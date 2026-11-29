import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌸 Seeding ShadiWish Wedding database...");

  // Clean existing demo data if any
  await prisma.contribution.deleteMany();
  await prisma.wish.deleteMany();
  await prisma.coupleProfile.deleteMany();
  await prisma.session.deleteMany();
  await prisma.account.deleteMany();
  await prisma.user.deleteMany({
    where: {
      email: {
        in: ["rohan.priya@shadiwish.in", "demo.couple@shadiwish.local"],
      },
    },
  });

  // Create primary couple user
  const coupleUser = await prisma.user.create({
    data: {
      name: "Rohan & Priya",
      email: "rohan.priya@shadiwish.in",
      image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=400&q=80",
    },
  });

  // Create Couple Profile for Rohan & Priya with clean sample UPI
  const profile = await prisma.coupleProfile.create({
    data: {
      userId: coupleUser.id,
      partner1Name: "Rohan Sharma",
      partner2Name: "Priya Verma",
      weddingDate: new Date("2026-12-18T18:30:00.000Z"),
      slug: "rohan-and-priya",
      upiId: "abcd@sample.com",
      story:
        "From college sweethearts to forever partners! We are thrilled to celebrate our big day with our cherished family and friends. Your love, warm blessings, and presence are the greatest gifts we could ever receive.",
      venue: "The Oberoi Udaivilas, Lake Pichola, Udaipur, Rajasthan",
      theme: "royal-maroon",
      coverPhotoUrl:
        "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1200&q=80",
    },
  });

  // Create Wishes
  const wish1 = await prisma.wish.create({
    data: {
      coupleProfileId: profile.id,
      title: "Honeymoon in Bali & Private Villa",
      description: "Help us take off on our dream honeymoon adventure across the sea in Nusa Dua!",
      category: "Travel & Honeymoon",
      targetAmount: 150000,
      photoUrl:
        "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
      isLocked: true, // Has approved contributions
      displayOrder: 1,
    },
  });

  const wish2 = await prisma.wish.create({
    data: {
      coupleProfileId: profile.id,
      title: "Italian Espresso Coffee Machine",
      description: "For our morning coffee rituals and brewing delicious memories together.",
      category: "Home & Kitchen",
      targetAmount: 35000,
      photoUrl:
        "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=800&q=80",
      isLocked: false,
      displayOrder: 2,
    },
  });

  const wish3 = await prisma.wish.create({
    data: {
      coupleProfileId: profile.id,
      title: "Living Room Cozy Velvet Sofa",
      description: "A cozy sofa where we will host movie nights and welcome family and friends.",
      category: "Home & Living",
      targetAmount: 65000,
      photoUrl:
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
      isLocked: true, // Has approved contribution
      displayOrder: 3,
    },
  });

  const wish4 = await prisma.wish.create({
    data: {
      coupleProfileId: profile.id,
      title: "Romantic Candlelight Dinners in Udaipur",
      description: "Sponsor our post-wedding date nights and romantic dinners overlooking Lake Pichola.",
      category: "Experiences",
      targetAmount: 20000,
      photoUrl:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
      isLocked: false,
      displayOrder: 4,
    },
  });

  // Create Approved Contributions
  await prisma.contribution.create({
    data: {
      wishId: wish1.id,
      guestName: "Aarav & Simran Gupta",
      guestPhone: "+919876543210",
      amount: 11000,
      blessingMessage:
        "May your honeymoon and life together be filled with boundless joy, laughter, and magical moments! Safe travels, lovebirds!",
      utrNumber: "UPI439201928471",
      status: "APPROVED",
      thankYouNote: "Thank you so much Aarav & Simran for your generous Shagun and love!",
      thankYouSentAt: new Date(),
    },
  });

  await prisma.contribution.create({
    data: {
      wishId: wish1.id,
      guestName: "Sunita Chachi & Family",
      guestPhone: "+919811223344",
      amount: 21000,
      blessingMessage:
        "Wishing both of you a wonderful married life ahead filled with happiness, good health, and immense prosperity.",
      utrNumber: "UPI518290184712",
      status: "APPROVED",
      thankYouNote: "Thank you Chachi ji for your blessings and loving shagun!",
      thankYouSentAt: new Date(),
    },
  });

  // Pending Contribution
  await prisma.contribution.create({
    data: {
      wishId: wish1.id,
      guestName: "Kabir Malhotra",
      guestPhone: "+919920394857",
      amount: 5100,
      blessingMessage:
        "Cheers to the best couple ever! Make sure you go scuba diving in Nusa Penida!",
      utrNumber: "UPI829301928491",
      status: "PENDING",
    },
  });

  await prisma.contribution.create({
    data: {
      wishId: wish3.id,
      guestName: "Vikram & Neha Khanna",
      guestPhone: "+919871192837",
      amount: 15000,
      blessingMessage:
        "For all your cozy Sunday movie marathons and tea evenings together! Can't wait for the house party!",
      utrNumber: "UPI192830192849",
      status: "APPROVED",
      thankYouNote: "Thanks a ton Vikram & Neha! We can't wait to host you guys soon!",
      thankYouSentAt: new Date(),
    },
  });

  await prisma.contribution.create({
    data: {
      wishId: wish2.id,
      guestName: "Rajeev Uncle & Family",
      guestPhone: "+919820011223",
      amount: 11000,
      blessingMessage:
        "Hearty congratulations Priya and Rohan! Wishing you both a lifetime of togetherness and sweet memories.",
      utrNumber: "UPI902910293847",
      status: "PENDING",
    },
  });

  console.log("✅ Database seeded successfully!");
  console.log("✨ Couple Profile: Rohan & Priya");
  console.log("🔗 Public Card Slug: /card/rohan-and-priya");
  console.log("💳 Sample Couple UPI: abcd@sample.com");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
