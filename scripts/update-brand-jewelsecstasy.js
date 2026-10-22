const mongoose = require('mongoose');

async function updateBrand() {
  await mongoose.connect('mongodb://127.0.0.1:27017/storify');
  const db = mongoose.connection.db;

  const settingsCol = db.collection('settings');
  const settings = await settingsCol.findOne({});

  await settingsCol.updateOne(
    { _id: settings._id },
    {
      $set: {
        'general.storeName': 'Jewels Ecstasy',
        'general.tagline': 'Luxury Jewelers',
        'general.description': 'Jewels Ecstasy — Luxury Jewelers. 100% Certified 22KT & 18KT BIS Hallmarked Gold & Diamond Jewellery.',
        'header.brand.logoUrl': '/images/jewels-ecstasy-logo.png',
        'header.brand.darkLogoUrl': '/images/jewels-ecstasy-logo.png',
        'header.brand.logoAlt': 'Jewels Ecstasy Luxury Jewelers',
        'footer.brand.logoUrl': '/images/jewels-ecstasy-logo.png',
        'footer.brand.darkLogoUrl': '/images/jewels-ecstasy-logo.png',
        'footer.brand.logoAlt': 'Jewels Ecstasy Luxury Jewelers',
        'footer.brand.description': 'Jewels Ecstasy — Luxury Jewelers. Celebrating trust, craftsmanship, and pure BIS Hallmarked gold.',
        'footer.copyrightText': '© 2026 Jewels Ecstasy Luxury Jewelers. All Rights Reserved. 100% Certified BIS Hallmarked Jewellery.'
      }
    }
  );

  const brandsCol = db.collection('brands');
  await brandsCol.deleteMany({});
  await brandsCol.insertOne({
    name: 'Jewels Ecstasy',
    slug: 'jewels-ecstasy',
    description: 'Jewels Ecstasy Luxury Jewelers',
    logo: '/images/jewels-ecstasy-logo.png',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  });

  console.log('Successfully updated brand name to Jewels Ecstasy and set logo in settings.');
  process.exit(0);
}

updateBrand().catch(err => {
  console.error(err);
  process.exit(1);
});
