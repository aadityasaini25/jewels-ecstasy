const mongoose = require('mongoose');

async function updateStorePagesAndMenus() {
  await mongoose.connect('mongodb://127.0.0.1:27017/storify');
  const db = mongoose.connection.db;

  // 1. Update Menus location
  const menusCol = db.collection('menus');
  await menusCol.updateOne(
    { handle: 'main-header' },
    { $set: { location: 'header' } }
  );
  await menusCol.updateOne(
    { handle: 'main-mega-menu' },
    { $set: { location: 'header-mega' } }
  );
  console.log('Updated menus locations.');

  // 2. Update storepages template:home:default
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
            height: 'threeQuarters'
          },
          blocks: [
            {
              id: 'joyalukkas-hero-cell-1',
              type: 'cell',
              visible: true,
              settings: {
                kind: 'slider',
                slider: 'new-slider',
                image: '',
                link: '/categories/gold-jewellery',
                alt: 'Joyalukkas Royal Bridal Jewellery'
              }
            }
          ]
        };
      }

      if (section.type === 'category-list') {
        return {
          ...section,
          visible: true,
          settings: {
            ...section.settings,
            title: 'Explore By Category',
            source: 'featured',
            limit: 8,
            variant: 'circles'
          }
        };
      }

      if (section.type === 'product-group') {
        return {
          ...section,
          visible: true,
          settings: {
            ...section.settings,
            title: 'Trending Jewellery Designs',
            limit: 8
          }
        };
      }

      if (section.type === 'promotion-grid') {
        return {
          ...section,
          visible: true,
          settings: {
            ...section.settings,
            grid: 'feature',
            width: 'fixed',
            height: 'half'
          },
          blocks: [
            {
              id: 'promo-card-1',
              type: 'cell',
              visible: true,
              settings: {
                kind: 'image',
                slider: '',
                image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
                link: '/categories/necklaces',
                alt: 'Royal Bridal Symphony'
              }
            },
            {
              id: 'promo-card-2',
              type: 'cell',
              visible: true,
              settings: {
                kind: 'image',
                slider: '',
                image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
                link: '/categories/diamond-jewellery',
                alt: 'Certified Solitaire Diamonds'
              }
            },
            {
              id: 'promo-card-3',
              type: 'cell',
              visible: true,
              settings: {
                kind: 'image',
                slider: '',
                image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80',
                link: '/categories/earrings',
                alt: 'Temple Antique Jhumkas'
              }
            },
            {
              id: 'promo-card-4',
              type: 'cell',
              visible: true,
              settings: {
                kind: 'image',
                slider: '',
                image: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&w=800&q=80',
                link: '/categories/gold-coins',
                alt: '24KT 999 Pure Gold Coins'
              }
            }
          ]
        };
      }

      // Hide tech gadget sections
      if (
        section.type === 'featured-collection' ||
        section.type === 'countdown-offer' ||
        section.type === 'sponsored-rail' ||
        section.type === 'get-the-look' ||
        section.type === 'looks-list' ||
        section.type === 'blog-posts'
      ) {
        return {
          ...section,
          visible: false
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
    console.log('Updated template:home:default with Joyalukkas jewelry sections.');
  }

  // 3. Update StorePage group:header to disable redundant announcement bar
  const headerDoc = await storepagesCol.findOne({ key: 'group:header' });
  if (headerDoc && headerDoc.published && Array.isArray(headerDoc.published.sections)) {
    const updatedHeaderSections = headerDoc.published.sections.map(section => {
      if (section.type === 'announcement-bar') {
        return { ...section, visible: false };
      }
      return section;
    });

    await storepagesCol.updateOne(
      { key: 'group:header' },
      {
        $set: {
          'published.sections': updatedHeaderSections,
          'draft.sections': updatedHeaderSections
        }
      }
    );
    console.log('Updated group:header to hide demo announcement bar.');
  }

  process.exit(0);
}

updateStorePagesAndMenus().catch(err => {
  console.error(err);
  process.exit(1);
});
