const profileModel = require("../models/profileModel");

function getAllProfiles(req, res) {
    const profiles = profileModel.getAllProfiles();
    res.status(200).json(profiles);
}

function getProfileById(req, res, next) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        const error = new Error("Invalid profile ID");
        error.status = 400;
        return next(error);
    }

    const profile = profileModel.getProfileById(id);

    if (!profile) {
        const error = new Error("Profile not found");
        error.status = 404;
        return next(error);
    }

    res.status(200).json(profile);
}

function createProfile(req, res) {
    const newProfile = {
        id: Date.now(),
        name: req.body.name,
        email: req.body.email,
        professionalTitle: req.body.professionalTitle,
        biography: req.body.biography
    };

    const profile = profileModel.createProfile(newProfile);
    res.status(201).json(profile);
}

function updateProfile(req, res, next) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        const error = new Error("Invalid profile ID");
        error.status = 400;
        return next(error);
    }

    const updatedProfile = profileModel.updateProfile(id, req.body);

    if (!updatedProfile) {
        const error = new Error("Profile not found");
        error.status = 404;
        return next(error);
    }

    res.status(200).json(updatedProfile);
}

function deleteProfile(req, res, next) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        const error = new Error("Invalid profile ID");
        error.status = 400;
        return next(error);
    }

    const deleted = profileModel.deleteProfile(id);

    if (!deleted) {
        const error = new Error("Profile not found");
        error.status = 404;
        return next(error);
    }

    res.status(200).json({
        message: "Profile deleted successfully"
    });
}

module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};
