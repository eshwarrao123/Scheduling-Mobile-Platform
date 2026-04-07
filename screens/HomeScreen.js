import React, { useState, useCallback, useLayoutEffect } from 'react';
import {
    View,
    Text,
    FlatList,
    Image,
    TouchableOpacity,
    StyleSheet,
    Alert,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import providers from '../utils/providers';
import { logout } from '../utils/auth';
import { getAppointments } from '../utils/appointments';

// --- Provider Card ---
function ProviderCard({ provider, onPress }) {
    return (
        <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
            <Image source={{ uri: provider.image }} style={styles.avatar} />
            <View style={styles.info}>
                <Text style={styles.name}>{provider.name}</Text>
                <Text style={styles.category}>{provider.category}</Text>
                <Text style={styles.description} numberOfLines={2}>
                    {provider.description}
                </Text>
            </View>
        </TouchableOpacity>
    );
}

// --- Recent Appointments Section (shown above provider list) ---
function RecentAppointments({ appointments, onViewAll }) {
    return (
        <View style={styles.recentSection}>
            {/* Section header */}
            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>My Appointments</Text>
                {appointments.length > 0 && (
                    <TouchableOpacity onPress={onViewAll}>
                        <Text style={styles.viewAllText}>View All</Text>
                    </TouchableOpacity>
                )}
            </View>

            {appointments.length === 0 ? (
                // Empty state
                <View style={styles.emptyState}>
                    <Text style={styles.emptyTitle}>No appointments yet</Text>
                    <Text style={styles.emptySubtitle}>Book a service to get started</Text>
                </View>
            ) : (
                // Up to 3 recent items
                appointments.map((item) => (
                    <View key={item.id} style={styles.appointmentRow}>
                        <View style={styles.appointmentInfo}>
                            <Text style={styles.appointmentProvider}>{item.providerName}</Text>
                            <Text style={styles.appointmentCategory}>{item.category}</Text>
                        </View>
                        <Text style={styles.appointmentTime}>{item.time}</Text>
                    </View>
                ))
            )}
        </View>
    );
}


// --- HomeScreen ---
export default function HomeScreen({ navigation }) {
    const [recentAppointments, setRecentAppointments] = useState([]);

    // Reload recent appointments every time the screen comes into focus
    useFocusEffect(
        useCallback(() => {
            async function load() {
                const all = await getAppointments();
                setRecentAppointments(all.slice(0, 3)); // show max 3
            }
            load();
        }, [])
    );

    // Add Logout button to the navigation header
    useLayoutEffect(() => {
        navigation.setOptions({
            headerRight: () => (
                <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
                    <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>
            ),
        });
    }, [navigation]);

    async function handleLogout() {
        Alert.alert('Logout', 'Are you sure you want to logout?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Logout',
                style: 'destructive',
                onPress: async () => {
                    await logout();
                    navigation.replace('Login');
                },
            },
        ]);
    }

    return (
        <View style={styles.screen}>
            <FlatList
                data={providers}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.list}
                ListHeaderComponent={
                    <>
                        {/* Recent appointments section (only shown if any exist) */}
                        <RecentAppointments
                            appointments={recentAppointments}
                            onViewAll={() => navigation.navigate('Appointment')}
                        />

                        {/* Providers heading */}
                        <Text style={styles.heading}>Service Providers</Text>
                    </>
                }
                renderItem={({ item }) => (
                    <ProviderCard
                        provider={item}
                        onPress={() =>
                            navigation.navigate('ProviderDetails', { provider: item })
                        }
                    />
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
    list: {
        paddingHorizontal: 16,
        paddingBottom: 24,
    },
    logoutButton: {
        marginRight: 12,
    },
    logoutText: {
        color: '#FF3B30',
        fontSize: 15,
        fontWeight: '600',
    },

    // Recent appointments section
    recentSection: {
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 14,
        marginTop: 16,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.07,
        shadowRadius: 3,
        elevation: 2,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    sectionTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: '#111',
    },
    viewAllText: {
        fontSize: 13,
        color: '#007AFF',
        fontWeight: '600',
    },
    emptyState: {
        paddingVertical: 10,
        gap: 4,
    },
    emptyTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#555',
    },
    emptySubtitle: {
        fontSize: 13,
        color: '#aaa',
    },
    appointmentRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 8,
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
    },
    appointmentInfo: {
        flex: 1,
    },
    appointmentProvider: {
        fontSize: 14,
        fontWeight: '600',
        color: '#111',
    },
    appointmentCategory: {
        fontSize: 12,
        color: '#007AFF',
        marginTop: 1,
    },
    appointmentTime: {
        fontSize: 13,
        fontWeight: '600',
        color: '#444',
    },

    // Providers list heading
    heading: {
        fontSize: 20,
        fontWeight: '700',
        color: '#111',
        paddingTop: 8,
        paddingBottom: 12,
    },

    // Provider card
    card: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 14,
        marginBottom: 12,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 3,
        elevation: 2,
    },
    avatar: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#e0e0e0',
    },
    info: {
        flex: 1,
        marginLeft: 14,
        gap: 3,
    },
    name: {
        fontSize: 15,
        fontWeight: '600',
        color: '#111',
    },
    category: {
        fontSize: 13,
        color: '#007AFF',
        fontWeight: '500',
    },
    description: {
        fontSize: 13,
        color: '#666',
        lineHeight: 18,
        marginTop: 2,
    },
});
