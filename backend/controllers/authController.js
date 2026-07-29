const { authenticate } = require("../services/adService");

const login = async (req, res) => {
  const { username, password } = req.body;

  try {
    await authenticate(username, password);

    return res.status(200).json({
      success: true,
      message: "Login Successful",
    });
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: "Invalid Username or Password",
    });
  }
};

module.exports = {
  login,
};