const authService = require("./auth.service");

exports.login = async (req, res, next) => {
    try {
        const {email, password} = req.body;
        const {accessToken, refreshToken} = await authService.login(email, password);

        res.cookie(
            "refreshToken", 
            refreshToken, 
            {
                httpOnly: true,
                secure: false,
                sameSite: "strict"
            }
        );

        res.json(
            {
                success: true,
                data: {accessToken}
            }
        );
    } catch (error) {
        next(error)
    }
}