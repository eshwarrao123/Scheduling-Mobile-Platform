import AsyncStorage from '@react-native-async-storage/async-storage';

const APPOINTMENTS_KEY = 'appointments';

// Save a new appointment to AsyncStorage
// Returns null on success, or an error message on failure
export async function bookAppointment({ providerName, category, time, date }) {
    try {
        const existing = await getAppointments();
        const newAppointment = {
            id: Date.now().toString(), // simple unique id
            providerName,
            category,
            time,
            date: date || new Date().toDateString(), // use today if none provided
        };
        const updated = [newAppointment, ...existing]; // newest first
        await AsyncStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(updated));
        return null; // null = success
    } catch (e) {
        return 'Failed to save appointment. Please try again.';
    }
}

// Read all stored appointments (newest first)
export async function getAppointments() {
    try {
        const json = await AsyncStorage.getItem(APPOINTMENTS_KEY);
        return json ? JSON.parse(json) : [];
    } catch (e) {
        return [];
    }
}

// Remove an appointment by its id from AsyncStorage
// Returns null on success, or an error message on failure
export async function cancelAppointment(id) {
    try {
        const existing = await getAppointments();
        const updated = existing.filter((a) => a.id !== id);
        await AsyncStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(updated));
        return null; // null = success
    } catch (e) {
        return 'Failed to cancel appointment. Please try again.';
    }
}
