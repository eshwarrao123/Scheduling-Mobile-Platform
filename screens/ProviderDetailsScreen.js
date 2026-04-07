import React, { useState } from 'react';
import {
    View,
    Text,
    Image,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Alert,
    ActivityIndicator,
} from 'react-native';
import { bookAppointment } from '../utils/appointments';

const TIME_SLOTS = ['10:00 AM', '11:00 AM', '12:00 PM', '2:00 PM', '3:30 PM', '5:00 PM'];

export default function ProviderDetailsScreen({ route, navigation }) {
    const { provider } = route.params;
    const [selectedSlot, setSelectedSlot] = useState(null);
    const [loading, setLoading] = useState(false);

    async function handleBooking() {
        if (!selectedSlot) {
            Alert.alert('No Slot Selected', 'Please select a time slot before booking.');
            return;
        }

        setLoading(true);
        const error = await bookAppointment({
            providerName: provider.name,
            category: provider.category,
            time: selectedSlot,
        });
        setLoading(false);

        if (error) {
            Alert.alert('Booking Failed', error);
        } else {
            Alert.alert(
                'Appointment Booked!',
                `Confirmed with ${provider.name} at ${selectedSlot}.`,
                [{ text: 'View Appointments', onPress: () => navigation.navigate('Appointment') }]
            );
        }
    }

    return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
            {/* Header */}
            <View style={styles.headerCard}>
                <Image source={{ uri: provider.image }} style={styles.avatar} />
                <Text style={styles.name}>{provider.name}</Text>
                <Text style={styles.category}>{provider.category}</Text>
            </View>

            {/* About */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>About</Text>
                <Text style={styles.description}>{provider.description}</Text>
            </View>

            {/* Time Slots */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Available Time Slots</Text>
                <View style={styles.slotsGrid}>
                    {TIME_SLOTS.map((slot) => (
                        <TouchableOpacity
                            key={slot}
                            style={[styles.slot, selectedSlot === slot && styles.slotSelected]}
                            onPress={() => setSelectedSlot(slot)}
                            activeOpacity={0.7}
                        >
                            <Text style={[styles.slotText, selectedSlot === slot && styles.slotTextSelected]}>
                                {slot}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Selected slot summary — shown below the grid once a slot is picked */}
                {selectedSlot ? (
                    <View style={styles.selectedBox}>
                        <Text style={styles.selectedBoxLabel}>Selected Time</Text>
                        <Text style={styles.selectedBoxValue}>{selectedSlot}</Text>
                    </View>
                ) : (
                    <Text style={styles.hintText}>Tap a slot above to select it</Text>
                )}
            </View>

            {/* Book Button — disabled until a slot is chosen */}
            {loading ? (
                <ActivityIndicator color="#007AFF" style={{ marginTop: 8 }} />
            ) : (
                <TouchableOpacity
                    style={[styles.bookButton, !selectedSlot && styles.bookButtonDisabled]}
                    onPress={handleBooking}
                    activeOpacity={0.8}
                    disabled={!selectedSlot}
                >
                    <Text style={styles.bookButtonText}>Book Appointment</Text>
                </TouchableOpacity>
            )}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#f2f2f2',
    },
    content: {
        padding: 16,
        paddingBottom: 32,
    },

    // Header card
    headerCard: {
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 20,
        alignItems: 'center',
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.07,
        shadowRadius: 3,
        elevation: 2,
    },
    avatar: {
        width: 90,
        height: 90,
        borderRadius: 45,
        backgroundColor: '#e0e0e0',
        marginBottom: 12,
    },
    name: {
        fontSize: 18,
        fontWeight: '700',
        color: '#111',
    },
    category: {
        fontSize: 14,
        color: '#007AFF',
        fontWeight: '500',
        marginTop: 3,
    },

    // Sections
    section: {
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 16,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.07,
        shadowRadius: 3,
        elevation: 2,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: '#333',
        marginBottom: 10,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    description: {
        fontSize: 14,
        color: '#555',
        lineHeight: 21,
    },

    // Slots
    slotsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    slot: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 6,
        paddingVertical: 8,
        paddingHorizontal: 14,
        backgroundColor: '#fafafa',
    },
    slotSelected: {
        backgroundColor: '#007AFF',
        borderColor: '#007AFF',
    },
    slotText: {
        fontSize: 13,
        color: '#333',
    },
    slotTextSelected: {
        color: '#fff',
        fontWeight: '600',
    },
    selectedBox: {
        marginTop: 12,
        backgroundColor: '#EAF3FF',
        borderRadius: 6,
        paddingVertical: 8,
        paddingHorizontal: 12,
        alignSelf: 'flex-start',
    },
    selectedBoxLabel: {
        fontSize: 11,
        color: '#007AFF',
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 0.4,
        marginBottom: 2,
    },
    selectedBoxValue: {
        fontSize: 15,
        fontWeight: '700',
        color: '#007AFF',
    },
    hintText: {
        fontSize: 13,
        color: '#aaa',
        marginTop: 10,
    },

    // Book button
    bookButton: {
        backgroundColor: '#007AFF',
        borderRadius: 8,
        paddingVertical: 14,
        alignItems: 'center',
        marginTop: 4,
    },
    bookButtonDisabled: {
        backgroundColor: '#007AFF',
        opacity: 0.4,
    },
    bookButtonText: {
        color: '#fff',
        fontSize: 15,
        fontWeight: '600',
    },
});
