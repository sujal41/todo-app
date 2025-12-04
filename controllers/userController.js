exports.getProfile = async (req, res) => {
    // req.user is populated by auth middleware
    const user = req.user;
    res.json({ name: user.name, email: user.email });
};