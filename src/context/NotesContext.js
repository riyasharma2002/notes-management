import React, { createContext, useState, useEffect, useContext } from 'react';
import { storage } from '../utils/storage';
import { useAuth } from './AuthContext';

const NotesContext = createContext();

export const useNotes = () => useContext(NotesContext);

export const NotesProvider = ({ children }) => {
    const [notes, setNotes] = useState([]);
    const { user } = useAuth();

    useEffect(() => {
        if (user) {
            loadNotes();
        } else {
            setNotes([]);
        }
    }, [user]);

    const loadNotes = async () => {
        if (!user) return;
        const userNotes = await storage.getNotes(user.id);
        setNotes(userNotes);
    };

    const addNote = async (note) => {
        if (!user) return;
        const newNote = await storage.saveNote(user.id, note);
        setNotes(prev => {
            const index = prev.findIndex(n => n.id === newNote.id);
            if (index >= 0) {
                const updated = [...prev];
                updated[index] = newNote;
                return updated;
            }
            return [newNote, ...prev];
        });
    };

    const deleteNote = async (noteId) => {
        if (!user) return;
        await storage.deleteNote(user.id, noteId);
        setNotes(prev => prev.filter(n => n.id !== noteId));
    };

    return (
        <NotesContext.Provider value={{ notes, addNote, deleteNote, refreshNotes: loadNotes }}>
            {children}
        </NotesContext.Provider>
    );
};
