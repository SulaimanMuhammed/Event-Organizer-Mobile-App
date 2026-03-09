import React from "react";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";

export default function UserPage() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>My Reservations</Text>
      <View style={styles.card}>
        <Text style={styles.restaurant}>Sushi Harbor</Text>
        <Text style={styles.meta}>Friday, 7:30 PM • 2 guests</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.restaurant}>Olive Garden Terrace</Text>
        <Text style={styles.meta}>Sunday, 1:00 PM • 4 guests</Text>
      </View>
      <Text style={styles.tip}>
        Tip: Reserve at least 24 hours in advance for weekend dinner slots.
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 16 },
  title: { fontSize: 28, fontWeight: "700", color: "#7c2d12", marginBottom: 16 },
  card: {
    backgroundColor: "#fff7ed",
    borderColor: "#fed7aa",
    borderWidth: 1,
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
  },
  restaurant: { fontSize: 18, fontWeight: "700", color: "#9a3412" },
  meta: { marginTop: 4, color: "#7c2d12" },
  tip: { marginTop: 18, color: "#9a3412" },
});
