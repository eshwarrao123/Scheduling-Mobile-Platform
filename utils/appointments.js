import AsyncStorage from '@react-native-async-storage/async-storage';

const APPOINTMENTS_KEY = 'appointments';

export async function bookAppointment({ providerName, category, time, date }) {
    try {
        const existing = await getAppointments();
        const newAppointment = {
            id: Date.now().toString(),
            providerName,
            category,
            time,
            date: date || new Date().toDateString(),
        };
        const updated = [newAppointment, ...existing]; 
        await AsyncStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(updated));
        return null; 
    } catch (e) {
        return 'Failed to save appointment. Please try again.';
    }
}

export async function getAppointments() {
    try {
        const json = await AsyncStorage.getItem(APPOINTMENTS_KEY);
        return json ? JSON.parse(json) : [];
    } catch (e) {
        return [];
    }
}

export async function cancelAppointment(id) {
    try {
        const existing = await getAppointments();
        const updated = existing.filter((a) => a.id !== id);
        await AsyncStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(updated));
        return null; 
    } catch (e) {
        return 'Failed to cancel appointment. Please try again.';
    }
}
