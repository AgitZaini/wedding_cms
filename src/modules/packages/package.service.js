const packageRepo = require("./package.repository");

exports.getAllPackages = async () => {
  const rows = await packageRepo.getAllPackages();

  const grouped = {};

  rows.forEach((row) => {
    if (!grouped[row.id]) {
      grouped[row.id] = {
        id: row.id,
        name: row.name,
        price: row.price,
        description: row.description,
        is_featured: !!row.is_featured,
        is_active: !!row.is_active,
        features: []
      };
    }

    if (row.feature_text) {
      grouped[row.id].features.push(row.feature_text);
    }
  });

  return Object.values(grouped);
};