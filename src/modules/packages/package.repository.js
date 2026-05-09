const pool = require("../../config/db");

exports.getAllPackages = async () => {
  const [rows] = await pool.query(`
    SELECT 
      p.id,
      p.name,
      p.price,
      p.description,
      p.is_featured,
      p.is_active,
      pf.feature_text
    FROM packages p
    LEFT JOIN package_features pf
      ON p.id = pf.package_id
    WHERE p.is_active = TRUE
    ORDER BY p.id
  `);

  return rows;
};