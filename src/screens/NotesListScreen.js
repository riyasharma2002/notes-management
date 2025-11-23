import React, { useState, useMemo } from 'react';
import { View, StyleSheet, FlatList, TextInput, TouchableOpacity, Text, Alert } from 'react-native';
import { useNotes } from '../context/NotesContext';
import { useAuth } from '../context/AuthContext';
import NoteItem from '../components/NoteItem';
import { Ionicons } from '@expo/vector-icons';

const NotesListScreen = ({ navigation }) => {
    const { notes, deleteNote } = useNotes();
    const { logout } = useAuth();
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState('date'); // 'date' | 'title'
    const [sortOrder, setSortOrder] = useState('desc'); // 'asc' | 'desc'

    const filteredNotes = useMemo(() => {
        let result = notes;

        // Search
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            result = result.filter(
                n =>
                    n.title.toLowerCase().includes(query) ||
                    n.body.toLowerCase().includes(query)
            );
        }

        // Sort
        result = [...result].sort((a, b) => {
            if (sortBy === 'date') {
                const dateA = new Date(a.updatedAt).getTime();
                const dateB = new Date(b.updatedAt).getTime();
                return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
            } else {
                return sortOrder === 'asc'
                    ? a.title.localeCompare(b.title)
                    : b.title.localeCompare(a.title);
            }
        });

        return result;
    }, [notes, searchQuery, sortBy, sortOrder]);

    const handleLogout = () => {
        Alert.alert('Logout', 'Are you sure you want to logout?', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Logout', onPress: logout },
        ]);
    };

    const toggleSort = () => {
        if (sortBy === 'date') {
            if (sortOrder === 'desc') setSortOrder('asc');
            else {
                setSortBy('title');
                setSortOrder('asc');
            }
        } else {
            if (sortOrder === 'asc') setSortOrder('desc');
            else {
                setSortBy('date');
                setSortOrder('desc');
            }
        }
    };

    const getSortLabel = () => {
        if (sortBy === 'date') return sortOrder === 'desc' ? 'Newest' : 'Oldest';
        return sortOrder === 'asc' ? 'A-Z' : 'Z-A';
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={styles.searchContainer}>
                    <Ionicons name="search" size={20} color="#666" style={styles.searchIcon} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search notes..."
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                </View>
                <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
                    <Ionicons name="log-out-outline" size={24} color="#007AFF" />
                </TouchableOpacity>
            </View>

            <View style={styles.sortContainer}>
                <Text style={styles.sortLabel}>Sort by: </Text>
                <TouchableOpacity onPress={toggleSort} style={styles.sortButton}>
                    <Text style={styles.sortButtonText}>{getSortLabel()}</Text>
                    <Ionicons
                        name={sortOrder === 'asc' ? 'arrow-up' : 'arrow-down'}
                        size={16}
                        color="#007AFF"
                    />
                </TouchableOpacity>
            </View>

            <FlatList
                data={filteredNotes}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <NoteItem
                        note={item}
                        onPress={() => navigation.navigate('CreateEditNote', { note: item })}
                    />
                )}
                contentContainerStyle={styles.list}
                ListEmptyComponent={
                    <Text style={styles.emptyText}>No notes found</Text>
                }
            />

            <TouchableOpacity
                style={styles.fab}
                onPress={() => navigation.navigate('CreateEditNote')}
            >
                <Ionicons name="add" size={30} color="#fff" />
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    header: {
        flexDirection: 'row',
        padding: 16,
        paddingTop: 60, // Safe area
        backgroundColor: '#fff',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    searchContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f0f0f0',
        borderRadius: 8,
        paddingHorizontal: 10,
        marginRight: 10,
    },
    searchIcon: {
        marginRight: 8,
    },
    searchInput: {
        flex: 1,
        paddingVertical: 8,
        fontSize: 16,
    },
    logoutButton: {
        padding: 4,
    },
    sortContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        justifyContent: 'flex-end',
    },
    sortLabel: {
        color: '#666',
        marginRight: 4,
    },
    sortButton: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    sortButtonText: {
        color: '#007AFF',
        fontWeight: '600',
        marginRight: 2,
    },
    list: {
        padding: 16,
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 40,
        color: '#999',
        fontSize: 16,
    },
    fab: {
        position: 'absolute',
        right: 20,
        bottom: 30,
        backgroundColor: '#007AFF',
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 3,
    },
});

export default NotesListScreen;
