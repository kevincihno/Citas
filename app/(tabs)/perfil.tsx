import React, { useState } from "react";
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

// Definir tipo para la mascota
type Mascota = {
  id: string;
  nombre: string;
  edad: string;
  raza: string;
  peso: string;
  color: string;
};

export default function Perfil() {
  const [mascotas, setMascotas] = useState<Mascota[]>([]);
  const [formVisible, setFormVisible] = useState(false);

  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState("");
  const [raza, setRaza] = useState("");
  const [peso, setPeso] = useState("");
  const [color, setColor] = useState("");

  const guardarMascota = () => {
    if (!nombre || !edad || !raza || !peso || !color) {
      Alert.alert("Error", "Por favor completa todos los campos.");
      return;
    }

    const nuevaMascota: Mascota = {
      id: Date.now().toString(),
      nombre,
      edad,
      raza,
      peso,
      color,
    };

    setMascotas([...mascotas, nuevaMascota]);

    // limpiar campos
    setNombre("");
    setEdad("");
    setRaza("");
    setPeso("");
    setColor("");
    setFormVisible(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text style={styles.title}>👤 Mi Perfil</Text>

        {!formVisible && mascotas.length === 0 && (
          <View style={styles.empty}>
            <Text style={styles.text}>No tienes mascotas registradas</Text>
            <TouchableOpacity
              style={styles.button}
              onPress={() => setFormVisible(true)}
            >
              <Text style={styles.buttonText}>➕ Añadir Mascota</Text>
            </TouchableOpacity>
          </View>
        )}

        {formVisible && (
          <View style={styles.form}>
            <Text style={styles.formTitle}>Añadir Nueva Mascota</Text>

            <TextInput
              style={styles.input}
              placeholder="Nombre"
              value={nombre}
              onChangeText={setNombre}
            />
            <TextInput
              style={styles.input}
              placeholder="Edad"
              value={edad}
              onChangeText={setEdad}
            />
            <TextInput
              style={styles.input}
              placeholder="Raza"
              value={raza}
              onChangeText={setRaza}
            />
            <TextInput
              style={styles.input}
              placeholder="Peso"
              value={peso}
              onChangeText={setPeso}
            />
            <TextInput
              style={styles.input}
              placeholder="Color"
              value={color}
              onChangeText={setColor}
            />

            <View style={styles.row}>
              <TouchableOpacity
                style={[styles.button, { backgroundColor: "#22C55E" }]}
                onPress={guardarMascota}
              >
                <Text style={styles.buttonText}>💾 Guardar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.button, { backgroundColor: "#EF4444" }]}
                onPress={() => setFormVisible(false)}
              >
                <Text style={styles.buttonText}>↩ Atrás</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {mascotas.length > 0 && !formVisible && (
          <>
            {mascotas.map((m) => (
              <View key={m.id} style={styles.card}>
                <Text style={styles.cardText}>
                  🐶 {m.nombre}{"\n"}
                  Edad: {m.edad}{"\n"}
                  Raza: {m.raza}{"\n"}
                  Peso: {m.peso}{"\n"}
                  Color: {m.color}
                </Text>
                <TouchableOpacity style={styles.historialButton}>
                  <Text style={styles.historialText}>📜 Ver Historial</Text>
                </TouchableOpacity>
              </View>
            ))}

            <TouchableOpacity
              style={[styles.button, { marginTop: 20 }]}
              onPress={() => setFormVisible(true)}
            >
              <Text style={styles.buttonText}>➕ Añadir Otra Mascota</Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#E0F2FE" },
  title: {
    fontSize: 26,
    fontWeight: "900",
    color: "#0369A1",
    marginBottom: 15,
    textAlign: "center",
  },
  text: {
    fontSize: 16,
    color: "#0C4A6E",
    textAlign: "center",
    marginBottom: 10,
  },
  empty: { alignItems: "center", marginTop: 50 },
  button: {
    backgroundColor: "#0369A1",
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  form: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0C4A6E",
    marginBottom: 15,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#94A3B8",
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    backgroundColor: "#F8FAFC",
  },
  row: { flexDirection: "row", justifyContent: "space-between" },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginVertical: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 3,
  },
  cardText: { fontSize: 16, color: "#0C4A6E", marginBottom: 10 },
  historialButton: {
    backgroundColor: "#0369A1",
    padding: 8,
    borderRadius: 8,
    alignItems: "center",
  },
  historialText: { color: "#fff", fontWeight: "700" },
});
