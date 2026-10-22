const mongoose = require('mongoose');

async function updateStore() {
  await mongoose.connect('mongodb://127.0.0.1:27017/storify');
  const db = mongoose.connection.db;

  // 1. Update Categories: set featured = true, order, clean metadata
  const categoriesCol = db.collection('categories');
  const categories = await categoriesCol.find({}).toArray();
  console.log('Found categories:', categories.length);

  const catOrder = {
    'rings': 1,
    'necklaces': 2,
    'earrings': 3,
    'bangles-bracelets': 4,
    'gold-jewellery': 5,
    'diamond-jewellery': 6,
    'mangalsutra': 7,
    'gold-coins': 8
  };

  for (const cat of categories) {
    const order = catOrder[cat.slug] || 99;
    await categoriesCol.updateOne(
      { _id: cat._id },
      { $set: { featured: true, order: order, isActive: true } }
    );
  }
  console.log('Categories updated with featured: true and ordering.');

  // 2. Update Sliders with 3 Joyalukkas luxury jewelry hero banners
  const slidersCol = db.collection('sliders');
  const luxurySlides = [
    {
      id: 'slide-joyalukkas-bridal',
      visible: true,
      elements: {
        heading: true,
        description: true,
        tagline: true,
        price: false,
        cta: true,
        countdown: false
      },
      texts: {
        tagline: 'ROYAL HERITAGE COLLECTION',
        heading: 'Timeless Bridal Symphony',
        description: 'Exquisite 22KT Hallmarked Gold & Heritage Kundan-Polki crafted for unforgettable moments.',
        cta: 'Explore Bridal Collection'
      },
      ctaVariant: 'solid',
      styles: {
        landscape: {
          heading: { size: 48, width: 90 },
          description: { size: 16, width: 80 },
          cta: { size: 16 }
        },
        square: {
          heading: { size: 36, width: 90 },
          description: { width: 95 }
        },
        portrait: {
          heading: { width: 100 },
          description: { width: 100 }
        }
      },
      link: '/categories/necklaces',
      productId: '',
      productImage: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=85',
      countdownEndsAt: '',
      reveal: 'fade',
      background: {
        type: 'gradient',
        color: '#1a050b',
        gradient: {
          type: 'linear',
          angle: 135,
          stops: [
            { color: '#3b000e', at: 0 },
            { color: '#160205', at: 100 }
          ]
        }
      },
      layout: {
        landscape: { h: 'left', v: 'middle', gap: 16, scale: 120 },
        square: { h: 'center', v: 'middle', gap: 10, scale: 100 },
        portrait: { h: 'center', v: 'middle', gap: 8, scale: 90 }
      },
      image: {
        landscape: { h: 'right', v: 'middle', scale: 85, rotation: 0, x: 5, y: 0 },
        square: { h: 'center', v: 'middle', scale: 90, x: 0, y: 10 },
        portrait: { h: 'center', v: 'middle', scale: 90, x: 0, y: 15 }
      },
      alt: 'Joyalukkas Royal Bridal Symphony'
    },
    {
      id: 'slide-joyalukkas-diamond',
      visible: true,
      elements: {
        heading: true,
        description: true,
        tagline: true,
        price: false,
        cta: true,
        countdown: false
      },
      texts: {
        tagline: 'IGI & GIA CERTIFIED SOLITAIRES',
        heading: 'Radiance of Diamonds',
        description: 'VVS-VS clarity naturally sourced diamonds set in 18KT rose, yellow, and white gold.',
        cta: 'Shop Diamond Solitaires'
      },
      ctaVariant: 'outline',
      styles: {
        landscape: {
          heading: { size: 48, width: 90 },
          description: { size: 16, width: 80 },
          cta: { size: 16 }
        },
        square: {
          heading: { size: 36, width: 90 },
          description: { width: 95 }
        },
        portrait: {
          heading: { width: 100 },
          description: { width: 100 }
        }
      },
      link: '/categories/diamond-jewellery',
      productId: '',
      productImage: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=85',
      countdownEndsAt: '',
      reveal: 'fade',
      background: {
        type: 'gradient',
        color: '#0d1117',
        gradient: {
          type: 'linear',
          angle: 135,
          stops: [
            { color: '#161e2e', at: 0 },
            { color: '#090d16', at: 100 }
          ]
        }
      },
      layout: {
        landscape: { h: 'left', v: 'middle', gap: 16, scale: 120 },
        square: { h: 'center', v: 'middle', gap: 10, scale: 100 },
        portrait: { h: 'center', v: 'middle', gap: 8, scale: 90 }
      },
      image: {
        landscape: { h: 'right', v: 'middle', scale: 85, rotation: 0, x: 5, y: 0 },
        square: { h: 'center', v: 'middle', scale: 90, x: 0, y: 10 },
        portrait: { h: 'center', v: 'middle', scale: 90, x: 0, y: 15 }
      },
      alt: 'Joyalukkas Certified Diamonds'
    },
    {
      id: 'slide-joyalukkas-coins',
      visible: true,
      elements: {
        heading: true,
        description: true,
        tagline: true,
        price: false,
        cta: true,
        countdown: false
      },
      texts: {
        tagline: 'SHUBH MUHURAT INVESTMENT',
        heading: '24KT 999 Pure Gold Coins',
        description: 'Tamper-proof certipack gold coins with zero deduction lifetime buyback guarantee.',
        cta: 'Buy Gold Coins'
      },
      ctaVariant: 'solid',
      styles: {
        landscape: {
          heading: { size: 48, width: 90 },
          description: { size: 16, width: 80 },
          cta: { size: 16 }
        },
        square: {
          heading: { size: 36, width: 90 },
          description: { width: 95 }
        },
        portrait: {
          heading: { width: 100 },
          description: { width: 100 }
        }
      },
      link: '/categories/gold-coins',
      productId: '',
      productImage: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&w=1200&q=85',
      countdownEndsAt: '',
      reveal: 'fade',
      background: {
        type: 'gradient',
        color: '#2a1a05',
        gradient: {
          type: 'linear',
          angle: 135,
          stops: [
            { color: '#4a2c04', at: 0 },
            { color: '#1f1302', at: 100 }
          ]
        }
      },
      layout: {
        landscape: { h: 'left', v: 'middle', gap: 16, scale: 120 },
        square: { h: 'center', v: 'middle', gap: 10, scale: 100 },
        portrait: { h: 'center', v: 'middle', gap: 8, scale: 90 }
      },
      image: {
        landscape: { h: 'right', v: 'middle', scale: 85, rotation: 0, x: 5, y: 0 },
        square: { h: 'center', v: 'middle', scale: 90, x: 0, y: 10 },
        portrait: { h: 'center', v: 'middle', scale: 90, x: 0, y: 15 }
      },
      alt: 'Joyalukkas 24KT Gold Coins'
    }
  ];

  await slidersCol.updateMany(
    {},
    {
      $set: {
        slides: luxurySlides,
        transition: 'fade',
        autoplaySeconds: 6,
        isActive: true,
        name: 'Joyalukkas Grand Showcase'
      }
    }
  );
  console.log('Sliders updated with luxury Joyalukkas jewelry slides.');

  // 3. Update Settings HomePage & Footer
  const settingsCol = db.collection('settings');
  const settings = await settingsCol.findOne({});

  const updatedHomePage = {
    ...settings.homePage,
    sectionOrder: [
      'hero',
      'featuredCategories',
      'newArrivals',
      'promotionsOffers',
      'featuredProducts'
    ],
    sections: {
      ...settings.homePage.sections,
      hero: {
        visible: true,
        slides: luxurySlides.map(s => ({
          imageSrc: s.productImage,
          alt: s.alt,
          href: s.link
        }))
      },
      featuredCategories: {
        visible: true,
        title: 'Explore By Category',
        source: 'featured',
        limit: 8,
        categoryIds: []
      },
      newArrivals: {
        visible: true,
        title: 'Trending Jewellery Designs',
        subtitle: 'Handcrafted 22KT BIS Hallmarked gold & certified diamond jewellery',
        source: 'all',
        limit: 8,
        desktopColumns: 4,
        productIds: []
      },
      promotionsOffers: {
        visible: true,
        cards: [
          {
            imageSrc: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80',
            href: '/categories/gold-jewellery'
          },
          {
            imageSrc: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80',
            href: '/categories/rings'
          },
          {
            imageSrc: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80',
            href: '/categories/earrings'
          },
          {
            imageSrc: 'https://images.unsplash.com/photo-1611591475837-a2f074be2162?auto=format&fit=crop&w=800&q=80',
            href: '/categories/bangles-bracelets'
          }
        ]
      },
      topVendors: {
        visible: false,
        title: '',
        limit: 0
      },
      becomeVendor: {
        visible: false,
        imageSrc: '',
        title: '',
        subtitle: '',
        buttonLabel: '',
        buttonHref: ''
      },
      featuredProducts: {
        visible: true,
        title: 'Joyalukkas Masterpieces',
        source: 'all',
        limit: 8,
        productIds: []
      },
      sponsoredProducts: {
        visible: false,
        limit: 0,
        title: ''
      },
      topArticles: {
        visible: false,
        title: '',
        limit: 0,
        desktopColumns: 4
      },
      fromInstagram: {
        visible: false,
        title: '',
        items: []
      }
    }
  };

  const updatedFooter = {
    ...settings.footer,
    brand: {
      ...settings.footer.brand,
      description: 'Joyalukkas — The World\'s Favourite Jeweller. Celebrating trust, craftsmanship, and pure BIS Hallmarked gold since 1987.'
    },
    contact: {
      source: 'custom',
      title: 'Customer Care & Assistance',
      phone: '1800 212 4554 (Toll-Free, 9 AM - 9 PM IST)',
      email: 'care@joyalukkas.com',
      address: 'Joyalukkas India Limited, Joyalukkas House, Round North, Thrissur, Kerala - 680001',
      showPhone: true,
      showEmail: true,
      showAddress: true
    },
    social: {
      title: 'Follow Joyalukkas',
      links: {
        facebookUrl: 'https://www.facebook.com/joyalukkas',
        twitterUrl: 'https://twitter.com/joyalukkas',
        instagramUrl: 'https://www.instagram.com/joyalukkas',
        youtubeUrl: 'https://www.youtube.com/user/joyalukkas',
        linkedinUrl: 'https://www.linkedin.com/company/joyalukkas-group',
        tiktokUrl: ''
      }
    },
    linkColumns: [
      {
        id: 'gold-jewellery',
        title: 'Gold Jewellery',
        links: [
          { label: 'Gold Rings', href: '/categories/rings' },
          { label: 'Necklaces & Chokers', href: '/categories/necklaces' },
          { label: 'Earrings & Jhumkas', href: '/categories/earrings' },
          { label: 'Bangles & Kadas', href: '/categories/bangles-bracelets' },
          { label: 'Mangalsutras', href: '/categories/mangalsutra' },
          { label: '24KT Gold Coins', href: '/categories/gold-coins' }
        ]
      },
      {
        id: 'customer-service',
        title: 'Customer Service',
        links: [
          { label: 'Today\'s Gold Rate', href: '/products' },
          { label: 'Ring Size Guide', href: '/products/stone-studded-floral-gold-ring' },
          { label: 'BIS Hallmarking', href: '/about' },
          { label: 'Free Insured Shipping', href: '/about' },
          { label: '14-Day Returns & Lifetime Exchange', href: '/about' }
        ]
      },
      {
        id: 'about-joyalukkas',
        title: 'About Joyalukkas',
        links: [
          { label: 'Brand Heritage', href: '/about' },
          { label: 'Store Locator (160+ Showrooms)', href: '/contact' },
          { label: 'Corporate Gifting', href: '/contact' },
          { label: 'Careers', href: '/about' }
        ]
      },
      {
        id: 'legal-trust',
        title: 'Trust & Policies',
        links: [
          { label: 'Privacy Policy', href: '/privacy' },
          { label: 'Terms & Conditions', href: '/terms' },
          { label: 'Return & Refund Policy', href: '/about' },
          { label: 'Anti-Money Laundering Policy', href: '/terms' }
        ]
      }
    ],
    copyrightText: '© 2026 Joyalukkas India Limited. All Rights Reserved. 100% Certified BIS Hallmarked Jewellery.'
  };

  await settingsCol.updateOne(
    { _id: settings._id },
    {
      $set: {
        homePage: updatedHomePage,
        footer: updatedFooter,
        'appearance.primaryColor': '#800020',
        'appearance.secondaryColor': '#C5A880',
        'appearance.accentColor': '#D4AF37'
      }
    }
  );
  console.log('Settings homePage and footer updated successfully.');

  process.exit(0);
}

updateStore().catch(err => {
  console.error(err);
  process.exit(1);
});
