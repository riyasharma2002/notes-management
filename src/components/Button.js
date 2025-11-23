import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';

const Button = ({ title, onPress, type = 'primary', loading = false, disabled = false }) => {
    return (
        <TouchableOpacity
            style={[
                styles.button,
                type === 'secondary' ? styles.secondaryButton : styles.primaryButton,
                (disabled || loading) && styles.disabledButton,
            ]}
            onPress={onPress}
            disabled={disabled || loading}
        >
            {loading ? (
                <ActivityIndicator color={type === 'secondary' ? '#007AFF' : '#fff'} />
            ) : (
                <Text
                    style={[
                        styles.text,
                        type === 'secondary' ? styles.secondaryText : styles.primaryText,
                    ]}
                >
                    {title}
                </Text>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 8,
        width: '100%',
    },
    primaryButton: {
        backgroundColor: '#007AFF',
    },
    secondaryButton: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: '#007AFF',
    },
    disabledButton: {
        opacity: 0.6,
    },
    text: {
        fontSize: 16,
        fontWeight: '600',
    },
    primaryText: {
        color: '#fff',
    },
    secondaryText: {
        color: '#007AFF',
    },
});

export default Button;
