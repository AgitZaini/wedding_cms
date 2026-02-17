const pool = require("../../config/db");

exports.findByEmail = async (email) => {
    const [rows] = await pool.query(
        'SELECT * FROM users WHERE email = ? AND is_active = TRUE', [email]
    );
    return rows[0];
}

exports.saveRefreshToken = async (userId, token, expiresAt) => {
    await pool.query(
        "INSERT INTO refresh_tokens (user_id, token, expires_at) VALUES (? , ? , ?)",
        [userId, token, expiresAt]
    )
}