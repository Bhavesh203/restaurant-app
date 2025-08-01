const testUserController = (req, res) => {
    res.status(200).json({
        message: "Test User Controller is working!"
    });
}

module.exports = { testUserController };