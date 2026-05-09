const packageService = require("./package.service");

exports.getAllPackages = async (req, res, next) => {
  try {
    const data = await packageService.getAllPackages();

    res.json({
      success: true,
      data
    });

  } catch (err) {
    next(err);
  }
};