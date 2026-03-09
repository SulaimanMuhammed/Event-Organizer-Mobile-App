import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function IntroScreen({ onDone }) {
  return (
    <View style={styles.container}>
      <Image source={require("../photos/restaurant1.jpg")} style={styles.hero} />
      <Text style={styles.title}>FoodReserve</Text>
      <Text style={styles.subtitle}>
        Discover restaurants, check availability, and reserve your next meal in
        under a minute.
      </Text>
      <TouchableOpacity style={styles.button} onPress={onDone}>
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff4e6",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  hero: {
    width: "100%",
    height: 300,
    borderRadius: 16,
    marginBottom: 24,
  },
  title: {
    fontSize: 36,
    fontWeight: "700",
    color: "#9a3412",
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    lineHeight: 22,
    color: "#7c2d12",
    marginVertical: 16,
  },
  button: {
    marginTop: 12,
    backgroundColor: "#ea580c",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 10,
  },
  buttonText: {
    color: "white",
    fontWeight: "600",
    fontSize: 16,
  },
});
