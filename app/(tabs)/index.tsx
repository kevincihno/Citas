import React, { useState } from "react";
import {
  Alert,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Index() {
  const [showForm, setShowForm] = useState(false);
  const [paciente, setPaciente] = useState("");
  const [propietario, setPropietario] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");
  const [sintomas, setSintomas] = useState("");

  const enviarCita = () => {
    if (!paciente || !propietario || !correo || !telefono || !sintomas) {
      Alert.alert("Error", "Por favor complete todos los campos.");
      return;
    }
    Alert.alert(
      "Cita Registrada",
      "Su cita ha sido registrada. Nos comunicaremos con usted para el tema de fechas."
    );
    // Limpiar campos y ocultar formulario
    setPaciente("");
    setPropietario("");
    setCorreo("");
    setTelefono("");
    setSintomas("");
    setShowForm(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ alignItems: "center", padding: 20 }}>
        {!showForm && (
          <>
            <Text style={styles.title}>🏠 Bienvenido a Patas Felices 🐾</Text>
            <Text style={styles.subtitle}>
              Aquí puedes ver tus citas, explorar servicios y agendar nuevas
              consultas para tus mascotas.
            </Text>

            {/* Imagen debajo del texto */}
            <Image
              source={require("../../assets/images/Logoveterinaria.png")}
              style={styles.logo}
            />

            {/* Botón debajo de la imagen */}
            <TouchableOpacity style={styles.button} onPress={() => setShowForm(true)}>
              <Text style={styles.buttonText}>Agendar Cita</Text>
            </TouchableOpacity>
          </>
        )}

        {showForm && (
          <View style={styles.formContainer}>
            <Text style={styles.formTitle}>📝 Nueva Cita</Text>

            <Text style={styles.label}>Nombre de la Mascota</Text>
            <TextInput
              style={styles.input}
              placeholder="Ej: Rocky"
              value={paciente}
              onChangeText={setPaciente}
            />

            <Text style={styles.label}>Nombre del Propietario</Text>
            <TextInput
              style={styles.input}
              placeholder="Ej: Estiven Morales"
              value={propietario}
              onChangeText={setPropietario}
            />

            <Text style={styles.label}>Correo</Text>
            <TextInput
              style={styles.input}
              placeholder="Ej: estiven@mail.com"
              keyboardType="email-address"
              value={correo}
              onChangeText={setCorreo}
            />

            <Text style={styles.label}>Teléfono</Text>
            <TextInput
              style={styles.input}
              placeholder="Ej: 0987654321"
              keyboardType="phone-pad"
              value={telefono}
              onChangeText={setTelefono}
            />

            {/* Cambié la etiqueta y placeholder */}
            <Text style={styles.label}>Síntomas o Servicio</Text>
            <TextInput
              style={styles.input}
              placeholder="Ej: Tos, Moquillo o Vacunación"
              value={sintomas}
              onChangeText={setSintomas}
            />

            <TouchableOpacity style={styles.sendButton} onPress={enviarCita}>
              <Text style={styles.sendButtonText}>Enviar</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.backButton} onPress={() => setShowForm(false)}>
              <Text style={styles.backButtonText}>Atrás</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E0F2FE",
  },
  title: {
    fontSize: 28,
    fontWeight: "900",
    color: "#0369A1",
    textAlign: "center",
    marginBottom: 15,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0C4A6E",
    textAlign: "center",
    marginBottom: 20,
  },
  logo: {
    width: 220,
    height: 220,
    resizeMode: "contain",
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#10B981",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
  formContainer: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    marginTop: 20,
  },
  formTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: "#0369A1",
    marginBottom: 15,
    textAlign: "center",
  },
  label: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0369A1",
    marginBottom: 5,
  },
  input: {
    backgroundColor: "#E0F2FE",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    fontSize: 16,
  },
  sendButton: {
    backgroundColor: "#10B981",
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 10,
  },
  sendButtonText: {
    color: "#fff",
    fontWeight: "700",
    textAlign: "center",
    fontSize: 16,
  },
  backButton: {
    backgroundColor: "#0369A1",
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 10,
  },
  backButtonText: {
    color: "#fff",
    fontWeight: "700",
    textAlign: "center",
    fontSize: 16,
  },
});
