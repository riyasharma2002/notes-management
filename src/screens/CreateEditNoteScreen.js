import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TextInput, ScrollView, Image, TouchableOpacity, Text, Alert, Platform } from 'react-native';
import { useNotes } from '../context/NotesContext';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';

const CreateEditNoteScreen = ({ navigation, route }) => {
    const { addNote, deleteNote } = useNotes();
    const noteToEdit = route.params?.note;

    const [title, setTitle] = useState(noteToEdit?.title || '');
    const [body, setBody] = useState(noteToEdit?.body || '');
    const [imageUri, setImageUri] = useState(noteToEdit?.imageUri || null);

    useEffect(() => {
        navigation.setOptions({
            headerRight: () => (
                <TouchableOpacity onPress={handleSave} style={styles.saveButton}>
                    <Text style={styles.saveButtonText}>Save</Text>
                </TouchableOpacity>
            ),
            title: noteToEdit ? 'Edit Note' : 'New Note',
        });
    }, [navigation, title, body, imageUri]);

    const handleSave = async () => {
        if (!title.trim()) {
            Alert.alert('Error', 'Please enter a title');
            return;
        }

        const note = {
            id: noteToEdit?.id,
            title,
            body,
            imageUri,
        };

        await addNote(note);
        navigation.goBack();
    };

    const handleDelete = () => {
        Alert.alert('Delete Note', 'Are you sure you want to delete this note?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete',
                style: 'destructive',
                onPress: async () => {
                    await deleteNote(noteToEdit.id);
                    navigation.goBack();
                },
            },
        ]);
    };

    const pickImage = async () => {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert('Permission needed', 'We need permission to access your photos');
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            quality: 1,
        });

        if (!result.canceled) {
            setImageUri(result.assets[0].uri);
        }
    };

    const takePhoto = async () => {
        const { status } = await ImagePicker.requestCameraPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert('Permission needed', 'We need permission to access your camera');
            return;
        }

        const result = await ImagePicker.launchCameraAsync({
            allowsEditing: true,
            quality: 1,
        });

        if (!result.canceled) {
            setImageUri(result.assets[0].uri);
        }
    };

    return (
        <ScrollView style={styles.container}>
            <TextInput
                style={styles.titleInput}
                placeholder="Title"
                value={title}
                onChangeText={setTitle}
                maxLength={100}
            />

            <View style={styles.imageContainer}>
                {imageUri ? (
                    <View>
                        <Image source={{ uri: imageUri }} style={styles.image} />
                        <TouchableOpacity
                            style={styles.removeImageButton}
                            onPress={() => setImageUri(null)}
                        >
                            <Ionicons name="close-circle" size={24} color="red" />
                        </TouchableOpacity>
                    </View>
                ) : (
                    <View style={styles.imageButtons}>
                        <TouchableOpacity style={styles.imageButton} onPress={pickImage}>
                            <Ionicons name="images" size={24} color="#007AFF" />
                            <Text style={styles.imageButtonText}>Gallery</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.imageButton} onPress={takePhoto}>
                            <Ionicons name="camera" size={24} color="#007AFF" />
                            <Text style={styles.imageButtonText}>Camera</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </View>

            <TextInput
                style={styles.bodyInput}
                placeholder="Start typing..."
                value={body}
                onChangeText={setBody}
                multiline
                textAlignVertical="top"
            />

            {noteToEdit && (
                <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
                    <Ionicons name="trash-outline" size={20} color="red" />
                    <Text style={styles.deleteButtonText}>Delete Note</Text>
                </TouchableOpacity>
            )}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 16,
    },
    saveButton: {
        marginRight: 16,
    },
    saveButtonText: {
        color: '#007AFF',
        fontSize: 16,
        fontWeight: '600',
    },
    titleInput: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 16,
        padding: 8,
    },
    bodyInput: {
        fontSize: 16,
        lineHeight: 24,
        minHeight: 200,
        padding: 8,
        marginBottom: 20,
    },
    imageContainer: {
        marginBottom: 16,
    },
    image: {
        width: '100%',
        height: 200,
        borderRadius: 8,
        backgroundColor: '#f0f0f0',
    },
    removeImageButton: {
        position: 'absolute',
        top: 8,
        right: 8,
        backgroundColor: 'rgba(255,255,255,0.8)',
        borderRadius: 12,
    },
    imageButtons: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        padding: 16,
        backgroundColor: '#f8f8f8',
        borderRadius: 8,
    },
    imageButton: {
        alignItems: 'center',
    },
    imageButtonText: {
        marginTop: 4,
        color: '#007AFF',
        fontSize: 12,
    },
    deleteButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        marginTop: 20,
        marginBottom: 40,
        borderTopWidth: 1,
        borderTopColor: '#eee',
    },
    deleteButtonText: {
        color: 'red',
        marginLeft: 8,
        fontSize: 16,
    },
});

export default CreateEditNoteScreen;
