import { db } from "../lib/firebaseConfig.js";

export async function saveUserRecord(userData) {
    const { uid, email, name } = userData;
    if (!uid) {
        throw new Error("User data must include a uid");
    }
    const payload = {
        uid,
        createAt: Date.now(),
        email: email || null,
        displayName: name || "",
        photoURL: "",
        coverUrl: "",
        wishlist: [],
    }
    try {
        await db.ref(`/users/${uid}`).set(payload);
    } catch (error) {
        console.error("Error saving user record:", error);
        throw error;
    }
}

export async function getUserRecord(uid) {
    if (!uid) {
        throw new Error("User data must include a uid, not authorized");
    }
    try {
        const snapshot = await db.ref(`/users/${uid}`).once('value');
        return snapshot.val();
    } catch (error) {
        console.error("Error getting user record:", error);
        throw error;
    }
}

export async function updateUserRecord(uid, data) {
    if (!uid) {
        throw new Error("User data must include a uid");
    }
    try {
        await db.ref(`/users/${uid}`).update(data);
    } catch (error) {
        console.error("Error updating user record:", error);
        throw error;
    }
}