import AsyncStorage from '@react-native-async-storage/async-storage';

const USERS_KEY = 'USERS_DATA';
const CURRENT_USER_KEY = 'CURRENT_USER_ID';

export const storage = {
    // User Management
    async getUsers() {
        try {
            const users = await AsyncStorage.getItem(USERS_KEY);
            return users ? JSON.parse(users) : {};
        } catch (e) {
            console.error('Failed to load users', e);
            return {};
        }
    },

    async saveUser(user) {
        try {
            const users = await this.getUsers();
            if (users[user.username]) {
                throw new Error('Username already exists');
            }
            // Generate a simple ID if not present, or use username as key
            const newUser = { ...user, id: Date.now().toString() };
            users[user.username] = newUser;
            await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
            return newUser;
        } catch (e) {
            throw e;
        }
    },

    async validateUser(username, password) {
        const users = await this.getUsers();
        const user = users[username];
        if (user && user.password === password) {
            return user;
        }
        return null;
    },

    // Session Management
    async getCurrentUser() {
        try {
            const userId = await AsyncStorage.getItem(CURRENT_USER_KEY);
            if (!userId) return null;

            const users = await this.getUsers();
            // Find user by ID
            return Object.values(users).find(u => u.id === userId) || null;
        } catch (e) {
            return null;
        }
    },

    async setCurrentUser(userId) {
        if (userId) {
            await AsyncStorage.setItem(CURRENT_USER_KEY, userId);
        } else {
            await AsyncStorage.removeItem(CURRENT_USER_KEY);
        }
    },

    // Notes Management
    async getNotes(userId) {
        try {
            const notes = await AsyncStorage.getItem(`NOTES_${userId}`);
            return notes ? JSON.parse(notes) : [];
        } catch (e) {
            console.error('Failed to load notes', e);
            return [];
        }
    },

    async saveNote(userId, note) {
        try {
            const notes = await this.getNotes(userId);
            const newNote = { ...note, id: note.id || Date.now().toString(), updatedAt: new Date().toISOString() };

            const index = notes.findIndex(n => n.id === newNote.id);
            if (index >= 0) {
                notes[index] = newNote;
            } else {
                notes.push(newNote);
            }

            await AsyncStorage.setItem(`NOTES_${userId}`, JSON.stringify(notes));
            return newNote;
        } catch (e) {
            throw e;
        }
    },

    async deleteNote(userId, noteId) {
        try {
            const notes = await this.getNotes(userId);
            const filteredNotes = notes.filter(n => n.id !== noteId);
            await AsyncStorage.setItem(`NOTES_${userId}`, JSON.stringify(filteredNotes));
        } catch (e) {
            throw e;
        }
    },
};
