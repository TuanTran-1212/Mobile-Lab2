import React from "react";
import { View, ScrollView, TouchableOpacity, Text, TextInput, Button } from "react-native";
import styles from "./Style";

export default function LoginScreen() {
    return (
        <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.container}>
                <Text style={styles.title}>Login</Text>
                <TextInput placeholder="Username" style={styles.input} />
                <TextInput placeholder="Password" secureTextEntry style={styles.input} />
                <TouchableOpacity style={styles.button}>
                    <Text style={styles.buttonText}>Login</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}
