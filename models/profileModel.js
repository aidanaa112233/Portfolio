let profiles = [
    {
        id: 1,
        name: "Aruzhan",
        email: "aruzhan@gmail.com",
        professionalTitle: "Web Developer",
        biography: "I am a student and I am learning web development."
    }
];

function getAllProfiles() {
    return profiles;
}

function getProfileById(id) {
    return profiles.find(profile => profile.id === id);
}

function createProfile(profile) {
    profiles.push(profile);
    return profile;
}

function updateProfile(id, updatedData) {
    const index = profiles.findIndex(profile => profile.id === id);

    if (index === -1) {
        return null;
    }

    profiles[index] = {
        ...profiles[index],
        ...updatedData,
        id: id
    };

    return profiles[index];
}

function deleteProfile(id) {
    const index = profiles.findIndex(profile => profile.id === id);

    if (index === -1) {
        return false;
    }

    profiles.splice(index, 1);
    return true;
}

module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};
