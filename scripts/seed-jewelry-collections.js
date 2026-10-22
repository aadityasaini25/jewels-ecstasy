const mongoose = require('mongoose');

async function updateCollections() {
  await mongoose.connect('mongodb://127.0.0.1:27017/storify');
  const db = mongoose.connection.db;

  const collectionsCol = db.collection('collections');
  await collectionsCol.deleteMany({});

  const productsCol = db.collection('products');
  const products = await productsCol.find({}).toArray();
  const productIds = products.map(p => p._id);

  const luxuryCollections = [
    {
      title: 'Royal Bridal Symphony',
      slug: 'royal-bridal-symphony',
      handle: 'royal-bridal-symphony',
      description: 'Grand 22KT gold necklaces, heritage chokers, and ornate bridal sets crafted for timeless auspicious moments.',
      image: {
        url: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
        alt: 'Royal Bridal Symphony'
      },
      position: 1,
      publishing: { onlineStore: true, pointOfSale: true },
      productCount: 2,
      productIds: [productIds[1], productIds[2]]
    },
    {
      title: 'Temple Heritage & Antique Gold',
      slug: 'temple-heritage-antique-gold',
      handle: 'temple-heritage-antique-gold',
      description: 'Intricately handcrafted antique finish 22KT gold jewellery inspired by Indian temple architecture and divine motifs.',
      image: {
        url: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80',
        alt: 'Temple Heritage & Antique Gold'
      },
      position: 2,
      publishing: { onlineStore: true, pointOfSale: true },
      productCount: 2,
      productIds: [productIds[2], productIds[4]]
    },
    {
      title: 'Certified Solitaire Diamonds',
      slug: 'certified-solitaire-diamonds',
      handle: 'certified-solitaire-diamonds',
      description: 'Hand-selected natural diamonds certified by IGI & GIA set in 18KT hallmarked yellow, white, and rose gold.',
      image: {
        url: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
        alt: 'Certified Solitaire Diamonds'
      },
      position: 3,
      publishing: { onlineStore: true, pointOfSale: true },
      productCount: 2,
      productIds: [productIds[0], productIds[3]]
    },
    {
      title: 'Daily Wear & Office Elegance',
      slug: 'daily-wear-office-elegance',
      handle: 'daily-wear-office-elegance',
      description: 'Featherlight, chic, and contemporary 22KT and 18KT gold jewellery designed for seamless modern living.',
      image: {
        url: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80',
        alt: 'Daily Wear & Office Elegance'
      },
      position: 4,
      publishing: { onlineStore: true, pointOfSale: true },
      productCount: 3,
      productIds: [productIds[0], productIds[3], productIds[5]]
    },
    {
      title: 'Shubh Muhurat 24KT Gold Coins',
      slug: 'shubh-muhurat-gold-coins',
      handle: 'shubh-muhurat-gold-coins',
      description: '999 pure gold coins and bars with tamper-proof certipack packaging and lifetime buyback guarantee.',
      image: {
        url: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&w=800&q=80',
        alt: 'Shubh Muhurat 24KT Gold Coins'
      },
      position: 5,
      publishing: { onlineStore: true, pointOfSale: true },
      productCount: 1,
      productIds: [productIds[6]]
    }
  ];

  await collectionsCol.insertMany(luxuryCollections);
  console.log('Seeded 5 luxury Joyalukkas jewelry collections.');

  process.exit(0);
}

updateCollections().catch(err => {
  console.error(err);
  process.exit(1);
});
