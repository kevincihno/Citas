import React from "react";
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";

export default function Explore() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text style={styles.title}>🔎 Explora Servicios</Text>

        <View style={styles.card}>
          <Text style={styles.text}>Consultas Generales</Text>
          <Image source={require("../../assets/images/Inicio.png")} style={styles.image} />
        </View>

        <View style={styles.card}>
          <Text style={styles.text}>Vacunación</Text>
          <Image source={require("../../assets/images/Vacunas.png")} style={styles.image} />
        </View>

        <View style={styles.card}>
          <Text style={styles.text}>Baños y Peluquería</Text>
          <Image source={require("../../assets/images/Baño.png")} style={styles.image} />
        </View>

        <View style={styles.card}>
          <Text style={styles.text}>Emergencias</Text>
          <Image source={require("../../assets/images/Emergencia.png")} style={styles.image} />
        </View>

        <View style={styles.card}>
          <Text style={styles.text}>Consejos de Cuidado Diario</Text>
          <Image source={require("../../assets/images/Recomendaciones.png")} style={styles.image} />
        </View>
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
    marginBottom: 20,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 3,
  },
  text: { fontSize: 18, fontWeight: "700", color: "#0C4A6E", marginBottom: 10, textAlign: "center" },
  image: { width: 200, height: 150, resizeMode: "contain", borderRadius: 10 },
});
