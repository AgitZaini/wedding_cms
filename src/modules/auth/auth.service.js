const bcrypt = require("bcrypt");
const authRepo = require("./auth.repository");
const {generateAccessToken, generateRefreshToken} = require("../../utils/jwt");
const jwt = require("jsonwebtoken");

exports.login = async (email, password) => {
    const user = await authRepo.findByEmail(email);
    console.log("User found:", user);
    if(!user) {
        throw {
            status: 401,
            message: "Invalid credentials"
        };
    }

    const match = await bcrypt.compare(password, user.password);
    console.log("Password match:", match);
    if(!match) {
        throw { status: 401, message: "Invalid credentials"};
    }

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    await authRepo.saveRefreshToken(user.id, refreshToken, expiresAt);
    return {
        accessToken, refreshToken
    };
}

exports.refresh = async (oldRefreshToken) => {
  if (!oldRefreshToken) {
    throw { status: 401, message: "Refresh token missing" };
  }

  // Verify signature
  let decoded;
  try {
    decoded = jwt.verify(oldRefreshToken, process.env.JWT_REFRESH_SECRET);
  } catch {
    throw { status: 401, message: "Invalid refresh token" };
  }

  // Check if exists in DB
  const storedToken = await authRepo.findRefreshToken(oldRefreshToken);

  if (!storedToken) {
    throw { status: 401, message: "Refresh token not found" };
  }

  // Check expiration
  if (new Date(storedToken.expires_at) < new Date()) {
    await authRepo.deleteRefreshToken(oldRefreshToken);
    throw { status: 401, message: "Refresh token expired" };
  }

  // 🔥 ROTATION STARTS HERE

  // Delete old token
  await authRepo.deleteRefreshToken(oldRefreshToken);

  // Generate new refresh token
  const newRefreshToken = generateRefreshToken({ id: decoded.id });

  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 7);

  await authRepo.saveRefreshToken(decoded.id, newRefreshToken, expiresAt);

  // Generate new access token
  const newAccessToken = generateAccessToken({ id: decoded.id });

  return {
    accessToken: newAccessToken,
    refreshToken: newRefreshToken
  };
};

exports.logout = async (refreshToken) => {
    if(refreshToken){
        await authRepo.deleteRefreshToken(refreshToken);
    }
}