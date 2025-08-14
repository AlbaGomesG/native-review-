import { View, Text, TouchableOpacity, StyleSheet } from "react-native-web";
import { Link } from "expo-router";

export default function Contato() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>📖 Contato</Text>
            <View style={styles.buttonContainer}>
                <Link href="/" asChild>
                    <TouchableOpacity style={styles.button}>
                        <Text style={styles.buttonText}>Ir para Home ➡️</Text>
                    </TouchableOpacity>
                </Link>
                <Link href="/sobre" asChild>
                    <TouchableOpacity style={styles.button}>
                        <Text style={styles.buttonText}>Ir para Sobre ➡️</Text>
                    </TouchableOpacity>
                </Link>
                <Link href="/produto" asChild>
                    <TouchableOpacity style={styles.button}>
                        <Text style={styles.buttonText}>Ir para Produtos ➡️</Text>
                    </TouchableOpacity>
                </Link>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#F5FCFF"
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 20
    },
    button: {
        padding: 15,
        backgroundColor: "#303686ff",
        borderRadius: 5,
        marginVertical: 5,
        width: 200,
        alignItems: "center",
        gap: 10
    },
    buttonContainer: {
        flexDirection: "column",
        alignItems: "center"
    },
    buttonText: {
        color: "#ffffff",
        fontWeight: "bold"
    }
})