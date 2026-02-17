const bcrypt = require("bcrypt");
const authRepo = require("./auth.repository");
const {generateAccessToken, generateRefreshToken} = require("../../utils/jwt");

exports.login = async (email, password) => {
    const user = await authRepo.findByEmail(email);

    if(!user) {
        throw {
            status: 401,
            message: "Invalid credentials"
        };
    }

    const match = await bcrypt.compare(password, user.password);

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