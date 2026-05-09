const e = require("express");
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

exports.findRefreshToken = async (token) => {
    const [rows] = await pool.query(
        "SELECT * FROM refresh_tokens WHERE token = ?", [token]
    );
    return rows[0];
}

exports.deleteRefreshToken = async (token) => {
    await pool.query(
        "DELETE FROM refresh_tokens WHERE token = ?", [token]
    );
}