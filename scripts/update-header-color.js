const mongoose = require('mongoose');

async function updateCategoryButtonColor() {
  await mongoose.connect('mongodb://127.0.0.1:27017/storify');
  const db = mongoose.connection.db;

  const settingsCol = db.collection('settings');
  const settings = await settingsCol.findOne({});

  const rows = settings.header?.builder?.rows || [];
  for (const r of rows) {
    for (const c of r.columns || []) {
      for (const it of c.items || []) {
        if (it.type === 'categories') {
          it.background = { type: 'solid', color: '#800020' };
          it.border = '#800020';
        }
      }
    }
  }

  await settingsCol.updateOne(
    { _id: settings._id },
    { $set: { 'header.builder.rows': rows } }
  );

  console.log('Category trigger button color updated to #800020 (Royal Maroon).');
  process.exit(0);
}

updateCategoryButtonColor().catch(err => {
  console.error(err);
  process.exit(1);
});
