const db = require("../db");

exports.createBanner = async (req, res) => {
  const { title, subtitle, redirect_url, position, start_date, end_date } = req.body;
  const image_url = `/uploads/banners/${req.file.filename}`;

  const banner = await db.query(
    `INSERT INTO banners
     (title, subtitle, image_url, redirect_url, position, start_date, end_date)
     VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
    [title, subtitle, image_url, redirect_url, position, start_date, end_date]
  );

  res.json(banner.rows[0]);
};

exports.getActiveBanners = async (req, res) => {
  const banners = await db.query(
    `SELECT * FROM banners
     WHERE is_active = true
     AND (start_date IS NULL OR start_date <= NOW())
     AND (end_date IS NULL OR end_date >= NOW())`
  );
  res.json(banners.rows);
};
