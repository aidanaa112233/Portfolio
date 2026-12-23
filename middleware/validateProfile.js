function validateProfile(req, res, next) {
    const { name, email, professionalTitle, biography } = req.body;

    if (
        typeof name !== "string" || name.trim() === "" ||
        typeof email !== "string" || email.trim() === "" ||
        typeof professionalTitle !== "string" || professionalTitle.trim() === "" ||
        typeof biography !== "string" || biography.trim() === ""
    ) {
        return res.status(400).json({
            error: "Name, email, professionalTitle and biography are required"
        });
    }

    next();
}

module.exports = validateProfile;
