import React, { useState, useCallback } from 'react';
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    TouchableOpacity,
    Alert,
    ActivityIndicator,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getAppointments, cancelAppointment } from '../utils/appointments';

export default function AppointmentScreen() {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);

    useFocusEffect(
        useCallback(() => {
            loadAppointments();
        }, [])
    );

    async function loadAppointments() {
        setLoading(true);
        const data = await getAppointments();
        setAppointments(data);
        setLoading(false);
    }

    function confirmCancel(id, providerName) {
        Alert.alert(
            'Cancel Appointment',
            `Cancel your appointment with ${providerName}?`,
            [
                { text: 'No', style: 'cancel' },
                { text: 'Yes, Cancel', style: 'destructive', onPress: () => handleCancel(id) },
            ]
        );
    }

    async function handleCancel(id) {
        const error = await cancelAppointment(id);
        if (error) {
            Alert.alert('Error', error);
        } else {
            setAppointments((prev) => prev.filter((a) => a.id !== id));
        }
    }

    if (loading) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator size="large" color="#007AFF" />
            </View>
        );
    }

    if (appointments.length === 0) {
        return (
            <View style={styles.centered}>
                <Text style={styles.emptyTitle}>No Appointments</Text>
                <Text style={styles.emptySubtitle}>Book one from the Home screen!</Text>
            </View>
        );
    }

    return (
        <View style={styles.screen}>
            <FlatList
                data={appointments}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.list}
                ListHeaderComponent={<Text style={styles.heading}>My Appointments</Text>}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <View style={styles.cardInfo}>
                            <Text style={styles.providerName}>{item.providerName}</Text>
                            <Text style={styles.category}>{item.category}</Text>
                            <Text style={styles.timeDate}>{item.time} · {item.date}</Text>
                        </View>
                        <TouchableOpacity
                            style={styles.cancelButton}
                            onPress={() => confirmCancel(item.id, item.providerName)}
                        >
                            <Text style={styles.cancelText}>Cancel</Text>
                        </TouchableOpacity>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#f2f2f2',
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
        backgroundColor: '#f2f2f2',
    },
    heading: {
        fontSize: 20,
        fontWeight: '700',
        color: '#111',
        paddingHorizontal: 16,
        paddingTop: 20,
        paddingBottom: 12,
    },
    list: {
        paddingHorizontal: 16,
        paddingBottom: 24,
    },

    // Card
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 14,
        marginBottom: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.07,
        shadowRadius: 3,
        elevation: 2,
    },
    cardInfo: {
        flex: 1,
        gap: 3,
    },
    providerName: {
        fontSize: 15,
        fontWeight: '600',
        color: '#111',
    },
    category: {
        fontSize: 13,
        color: '#007AFF',
        fontWeight: '500',
    },
    timeDate: {
        fontSize: 13,
        color: '#777',
        marginTop: 2,
    },

    // Cancel
    cancelButton: {
        borderWidth: 1,
        borderColor: '#FF3B30',
        borderRadius: 6,
        paddingVertical: 6,
        paddingHorizontal: 12,
        marginLeft: 12,
    },
    cancelText: {
        fontSize: 13,
        color: '#FF3B30',
        fontWeight: '600',
    },

    // Empty state
    emptyTitle: {
        fontSize: 17,
        fontWeight: '600',
        color: '#333',
    },
    emptySubtitle: {
        fontSize: 14,
        color: '#888',
    },
});
