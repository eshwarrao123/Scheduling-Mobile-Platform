import AsyncStorage from '@react-native-async-storage/async-storage';

// Key used to store all users as a JSON array
const USERS_KEY = 'users';

// Simple email format check
export function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Password must be at least 6 characters
export function isValidPassword(password) {
    return password.length >= 6;
}

// Clear the current user session from AsyncStorage
export async function logout() {
    await AsyncStorage.removeItem('currentUser');
}


// Save a new user to AsyncStorage
// Returns an error message string, or null on success
export async function signUp(email, password) {
    const users = await getUsers();

    const alreadyExists = users.find((u) => u.email === email);
    if (alreadyExists) {
        return 'An account with this email already exists.';
    }

    users.push({ email, password });
    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
    return null; // null = success
}

// Check credentials against stored users
// Returns an error message string, or null on success
export async function login(email, password) {
    const users = await getUsers();

    const match = users.find((u) => u.email === email && u.password === password);
    if (!match) {
        return 'Invalid email or password.';
    }

    // Store the logged-in user's email as the session
    await AsyncStorage.setItem('currentUser', email);
    return null; // null = success
}

// Read all stored users (returns empty array if none)
async function getUsers() {
    const json = await AsyncStorage.getItem(USERS_KEY);
    return json ? JSON.parse(json) : [];
}
