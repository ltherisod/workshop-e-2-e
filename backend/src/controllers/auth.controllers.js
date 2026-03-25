exports.login = (req, res) => {
  const { user, password } = req.body;

  if (user === "admin" && password === "1234") {
    return res.json({
      success: true,
      token: "fake-token",
    });
  }

  return res.status(401).json({
    success: false,
  });
};