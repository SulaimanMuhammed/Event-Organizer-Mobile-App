import React, { useMemo, useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const data = [
  "Olive Garden Terrace",
  "Sushi Harbor",
  "Flame & Fork Steakhouse",
  "The Green Bowl",
];

export default function SearchPage({ navigation }) {
  const [query, setQuery] = useState("");

  const results = useMemo(
    () => data.filter((name) => name.toLowerCase().includes(query.toLowerCase())),
    [query]
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Find restaurants</Text>
      <TextInput
        placeholder="Search by name or cuisine"
        value={query}
        onChangeText={setQuery}
        style={styles.input}
      />

      {results.map((name) => (
        <View key={name} style={styles.resultItem}>
          <Text style={styles.resultText}>{name}</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate("Reservation", { restaurant: { name } })}
          >
            <Text style={styles.link}>Reserve</Text>
          </TouchableOpacity>
        </View>
      ))}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 16 },
  title: { fontSize: 28, fontWeight: "700", color: "#7c2d12", marginBottom: 14 },
  input: {
    borderWidth: 1,
    borderColor: "#fed7aa",
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    backgroundColor: "#fff7ed",
  },
  resultItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#ffedd5",
  },
  resultText: { color: "#7c2d12", fontSize: 16 },
  link: { color: "#ea580c", fontWeight: "600" },
});
