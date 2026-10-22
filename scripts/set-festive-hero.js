const mongoose = require('mongoose');

async function setFestiveHero() {
  await mongoose.connect('mongodb://127.0.0.1:27017/storify');
  const db = mongoose.connection.db;

  const storepagesCol = db.collection('storepages');
  const homeDoc = await storepagesCol.findOne({ key: 'template:home:default' });

  if (homeDoc && homeDoc.published && Array.isArray(homeDoc.published.sections)) {
    const updatedSections = homeDoc.published.sections.map(section => {
      if (section.type === 'slideshow') {
        return {
          ...section,
          visible: true,
          settings: {
            ...section.settings,
            grid: 'single',
            width: 'full',
            height: 'half'
          },
          blocks: [
            {
              id: 'festive-hero-banner-1',
              type: 'cell',
              visible: true,
              settings: {
                kind: 'image',
                image: '/images/jewels-ecstasy-festive-hero.png',
                link: '/products',
                alt: 'Joywali Diwali 50% Off On Making Charges - Jewels Ecstasy'
              }
            }
          ]
        };
      }
      return section;
    });

    await storepagesCol.updateOne(
      { key: 'template:home:default' },
      {
        $set: {
          'published.sections': updatedSections,
          'draft.sections': updatedSections
        }
      }
    );
    console.log('Updated template:home:default with festive hero banner image.');
  }

  process.exit(0);
}

setFestiveHero().catch(err => {
  console.error(err);
  process.exit(1);
});
