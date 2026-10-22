const mongoose = require('mongoose');

async function setFestiveSlide() {
  await mongoose.connect('mongodb://127.0.0.1:27017/storify');
  const db = mongoose.connection.db;

  const festiveSlide = {
    id: 'slide-jewels-ecstasy-festive',
    visible: true,
    elements: {
      heading: false,
      description: false,
      tagline: false,
      price: false,
      cta: false,
      countdown: false
    },
    texts: {
      tagline: '',
      heading: '',
      description: '',
      cta: ''
    },
    ctaVariant: 'solid',
    styles: { landscape: {}, square: {}, portrait: {} },
    link: '/products',
    productId: '',
    productImage: '',
    countdownEndsAt: '',
    reveal: 'fade',
    background: {
      type: 'image',
      image: '/images/jewels-ecstasy-festive-hero.png',
      overlay: 0,
      hover: 'none'
    },
    layout: {
      landscape: { h: 'center', v: 'middle', gap: 0, scale: 100 },
      square: { h: 'center', v: 'middle', gap: 0, scale: 100 },
      portrait: { h: 'center', v: 'middle', gap: 0, scale: 100 }
    },
    image: {
      landscape: { h: 'center', v: 'middle', scale: 100, rotation: 0, x: 0, y: 0 },
      square: { h: 'center', v: 'middle', scale: 100, x: 0, y: 0 },
      portrait: { h: 'center', v: 'middle', scale: 100, x: 0, y: 0 }
    },
    alt: 'Joywali Diwali 50% Off On Making Charges - Jewels Ecstasy'
  };

  const slidersCol = db.collection('sliders');
  await slidersCol.updateMany(
    {},
    {
      $set: {
        slides: [festiveSlide],
        transition: 'fade',
        autoplaySeconds: 6,
        isActive: true,
        name: 'Jewels Ecstasy Festive Campaign'
      }
    }
  );
  console.log('Updated sliders with Jewels Ecstasy festive hero banner.');

  // Also update storepages template:home:default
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
              id: 'joyalukkas-hero-cell-1',
              type: 'cell',
              visible: true,
              settings: {
                kind: 'slider',
                slider: 'new-slider',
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
    console.log('Updated template:home:default with festive slider binding.');
  }

  process.exit(0);
}

setFestiveSlide().catch(err => {
  console.error(err);
  process.exit(1);
});
