import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';

const NoteItem = ({ note, onPress }) => {
    return (
        <TouchableOpacity style={styles.container} onPress={onPress}>
            {note.imageUri && (
                <Image source={{ uri: note.imageUri }} style={styles.thumbnail} />
            )}
            <View style={styles.content}>
                <Text style={styles.title} numberOfLines={1}>
                    {note.title}
                </Text>
                <Text style={styles.preview} numberOfLines={2}>
                    {note.body}
                </Text>
                <Text style={styles.date}>
                    {new Date(note.updatedAt).toLocaleDateString()}
                </Text>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        padding: 12,
        backgroundColor: '#fff',
        borderRadius: 8,
        marginBottom: 8,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 2,
    },
    thumbnail: {
        width: 60,
        height: 60,
        borderRadius: 4,
        marginRight: 12,
        backgroundColor: '#eee',
    },
    content: {
        flex: 1,
        justifyContent: 'center',
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
        color: '#333',
    },
    preview: {
        fontSize: 14,
        color: '#666',
        marginBottom: 4,
    },
    date: {
        fontSize: 12,
        color: '#999',
    },
});

export default NoteItem;
