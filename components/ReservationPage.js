import React, { useState } from "react";
import {
  Alert,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function ReservationPage({ route }) {
  const restaurant = route?.params?.restaurant?.name || "Selected restaurant";
  const [name, setName] = useState("");
  const [guests, setGuests] = useState("2");
  const [time, setTime] = useState("7:30 PM");

  const confirm = () => {
    if (!name.trim()) {
      Alert.alert("Missing name", "Please enter your name to reserve a table.");
      return;
    }

    Alert.alert(
      "Reservation confirmed",
      `${name}, your table for ${guests} at ${restaurant} is booked for ${time}.`
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>{restaurant}</Text>
      <Text style={styles.subtitle}>Complete your reservation details</Text>

      <View style={styles.field}>
        <Text style={styles.label}>Your name</Text>
        <TextInput value={name} onChangeText={setName} style={styles.input} />
      </View>

      <View style={styles.row}>
        <View style={[styles.field, styles.half]}>
          <Text style={styles.label}>Guests</Text>
          <TextInput value={guests} onChangeText={setGuests} style={styles.input} keyboardType="number-pad" />
        </View>
        <View style={[styles.field, styles.half]}>
          <Text style={styles.label}>Time</Text>
          <TextInput value={time} onChangeText={setTime} style={styles.input} />
        </View>
      </View>

      <TouchableOpacity style={styles.button} onPress={confirm}>
        <Text style={styles.buttonText}>Confirm reservation</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 16 },
  title: { fontSize: 28, fontWeight: "700", color: "#7c2d12" },
  subtitle: { color: "#9a3412", marginTop: 8, marginBottom: 20 },
  row: { flexDirection: "row", gap: 12 },
  half: { flex: 1 },
  field: { marginBottom: 16 },
  label: { marginBottom: 8, color: "#7c2d12", fontWeight: "600" },
  input: {
    borderWidth: 1,
    borderColor: "#fed7aa",
    borderRadius: 8,
    padding: 12,
    backgroundColor: "#fff7ed",
  },
  button: {
    backgroundColor: "#ea580c",
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 8,
    alignItems: "center",
  },
  buttonText: { color: "white", fontSize: 16, fontWeight: "700" },
});
