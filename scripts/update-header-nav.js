const mongoose = require('mongoose');

async function updateHeader() {
  await mongoose.connect('mongodb://127.0.0.1:27017/storify');
  const db = mongoose.connection.db;

  const settingsCol = db.collection('settings');
  const settings = await settingsCol.findOne({});

  const header = settings.header || {};

  // Jewelry navigation links
  const jewelryNavLinks = [
    {
      id: 'nav-gold-jewellery',
      label: 'Gold Jewellery',
      url: '/categories/gold-jewellery',
      icon: '',
      description: '22KT Pure BIS Hallmarked Gold',
      menu: 'list',
      megaMenu: '',
      children: []
    },
    {
      id: 'nav-diamond-jewellery',
      label: 'Diamond Jewellery',
      url: '/categories/diamond-jewellery',
      icon: '',
      description: 'Certified Solitaires & Precious Stones',
      menu: 'list',
      megaMenu: '',
      children: []
    },
    {
      id: 'nav-rings',
      label: 'Rings',
      url: '/categories/rings',
      icon: '',
      description: 'Engagement, Wedding & Solitaire Rings',
      menu: 'list',
      megaMenu: '',
      children: []
    },
    {
      id: 'nav-necklaces',
      label: 'Necklaces & Chokers',
      url: '/categories/necklaces',
      icon: '',
      description: 'Bridal Haarams & Chokers',
      menu: 'list',
      megaMenu: '',
      children: []
    },
    {
      id: 'nav-earrings',
      label: 'Earrings',
      url: '/categories/earrings',
      icon: '',
      description: 'Jhumkas, Studs & Drops',
      menu: 'list',
      megaMenu: '',
      children: []
    },
    {
      id: 'nav-bangles',
      label: 'Bangles & Bracelets',
      url: '/categories/bangles-bracelets',
      icon: '',
      description: 'Traditional Kadas & Modern Bangles',
      menu: 'list',
      megaMenu: '',
      children: []
    },
    {
      id: 'nav-mangalsutra',
      label: 'Mangalsutra',
      url: '/categories/mangalsutra',
      icon: '',
      description: 'Sacred Auspicious Chains',
      menu: 'list',
      megaMenu: '',
      children: []
    },
    {
      id: 'nav-gold-coins',
      label: 'Gold Coins',
      url: '/categories/gold-coins',
      icon: '',
      description: '24KT 999 Investment Coins',
      menu: 'list',
      megaMenu: '',
      children: []
    }
  ];

  const secondaryNavLinks = [
    {
      id: 'nav-track-order',
      label: 'Track Order',
      url: '/track-order',
      icon: 'glyph:package',
      description: '',
      menu: 'list',
      megaMenu: '',
      children: []
    },
    {
      id: 'nav-about',
      label: 'About Joyalukkas',
      url: '/about',
      icon: '',
      description: '',
      menu: 'list',
      megaMenu: '',
      children: []
    },
    {
      id: 'nav-contact',
      label: 'Store Locator',
      url: '/contact',
      icon: 'glyph:map-pin',
      description: '',
      menu: 'list',
      megaMenu: '',
      children: []
    }
  ];

  // Update builder rows
  if (header.builder && Array.isArray(header.builder.rows)) {
    header.builder.rows.forEach(row => {
      if (Array.isArray(row.columns)) {
        row.columns.forEach(col => {
          if (Array.isArray(col.items)) {
            col.items.forEach(item => {
              if (item.type === 'nav') {
                if (col.justify === 'start' || col.justify === 'center') {
                  item.links = jewelryNavLinks;
                } else if (col.justify === 'end') {
                  item.links = secondaryNavLinks;
                }
              }
            });
          }
        });
      }
    });
  }

  // Update categoryMenu trigger color to Royal Maroon
  if (header.categoryMenu && header.categoryMenu.trigger) {
    header.categoryMenu.trigger.useCustomColors = true;
    header.categoryMenu.trigger.colors = {
      light: {
        backgroundColor: '#800020',
        textColor: '#ffffff',
        borderColor: '#800020'
      },
      dark: {
        backgroundColor: '#800020',
        textColor: '#ffffff',
        borderColor: '#D4AF37'
      }
    };
  }

  // Set default currency to INR
  if (header.market) {
    header.market.defaultCurrency = 'INR';
  }

  await settingsCol.updateOne(
    { _id: settings._id },
    {
      $set: {
        header: header,
        'general.defaultCurrency': 'INR',
        'general.supportedCurrencies': ['INR']
      }
    }
  );

  console.log('Successfully updated header navigation with Joyalukkas jewelry items & removed vendor links.');
  process.exit(0);
}

updateHeader().catch(err => {
  console.error(err);
  process.exit(1);
});
