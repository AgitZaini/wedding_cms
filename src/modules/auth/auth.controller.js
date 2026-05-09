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

exports.refresh = async (req, res, next) => {
    try {
      const oldRefreshToken = req.cookies.refreshToken;
  
      const { accessToken, refreshToken } =
        await authService.refresh(oldRefreshToken);
  
      // Set new cookie
      res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: false, // true in production
        sameSite: "strict"
      });
  
      res.json({
        success: true,
        data: { accessToken }
      });
  
    } catch (err) {
      next(err);
    }
  };

exports.logout = async (req, res, next) => {
    try {
        const refreshToken = req.cookies.refreshToken;
        await authService.logout(refreshToken);

        res.clearCookie("refreshToken", {
            httpOnly: true,
            secure: false,
            sameSite: "strict"
        });

        res.json({
            success: true,
            message: "Logged out successfully"
        });
    } catch (error) {
        next(error);
    }
}