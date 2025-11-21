import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface Props {
  onLogin: () => void;   // callback para redirigir
}

const HARD_USER = "admin";
const HARD_PASS = "1234";

export default function LoginScreen({ onLogin }: Props) {
  const [usuario, setUsuario] = useState("");
  const [clave, setClave] = useState("");
  const [error, setError] = useState("");  // mensaje de error

  // Revisar sesión guardada
  useEffect(() => {
    const checkSession = async () => {
      const session = await AsyncStorage.getItem("isLoggedIn");
      if (session === "true") onLogin();
    };
    checkSession();
  }, []);

  async function handleLogin() {
    if (!usuario.trim() || !clave.trim()) return;

    if (usuario === HARD_USER && clave === HARD_PASS) {
      await AsyncStorage.setItem("isLoggedIn", "true");  // guardar sesión
      setError("");  // limpiar error
      onLogin();
    } else {
      setError("Usuario o contraseña incorrectos");  // mostrar error en pantalla
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.box}>
        <Text style={styles.title}>Ingreso al sistema</Text>

        <TextInput
          placeholder="Usuario"
          placeholderTextColor="#94A3B8"
          value={usuario}
          onChangeText={setUsuario}
          style={styles.input}
        />

        <TextInput
          placeholder="Contraseña"
          placeholderTextColor="#94A3B8"
          secureTextEntry
          value={clave}
          onChangeText={setClave}
          style={styles.input}
        />

        {/* Mensaje de error */}
        {error ? <Text style={styles.error}>{error}</Text> : null}

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Ingresar</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
    padding: 20,
    justifyContent: "center",
  },
  box: {
    backgroundColor: "#1E293B",
    padding: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#334155",
    maxWidth: 420,
    width: "100%",
    alignSelf: "center",
  },
  title: {
    color: "#F1F5F9",
    fontSize: 26,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 24,
  },
  input: {
    backgroundColor: "#1E293B",
    color: "#F8FAFC",
    padding: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#475569",
    marginBottom: 12,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#2563EB",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#F8FAFC",
    fontWeight: "700",
    fontSize: 16,
  },
  error: {
    color: "red",
    marginBottom: 12,
    textAlign: "center",
  },
});
