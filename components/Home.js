import React from "react";
import {
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const restaurants = [
  {
    id: "1",
    name: "Olive Garden Terrace",
    cuisine: "Mediterranean",
    rating: "4.8",
    eta: "20-30 min",
    image: require("../photos/restaurant1.jpg"),
  },
  {
    id: "2",
    name: "Sushi Harbor",
    cuisine: "Japanese",
    rating: "4.7",
    eta: "15-25 min",
    image: require("../photos/restaurant2.jpg"),
  },
];

export default function Home({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Reserve your table</Text>
      <Text style={styles.subheading}>
        Handpicked restaurants with live evening availability.
      </Text>

      <FlatList
        data={restaurants}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={item.image} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.meta}>
                {item.cuisine} • ⭐ {item.rating}
              </Text>
              <Text style={styles.meta}>Next slot: {item.eta}</Text>
              <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.navigate("Reservation", { restaurant: item })}
              >
                <Text style={styles.buttonText}>Book now</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 16 },
  heading: { fontSize: 30, fontWeight: "700", color: "#7c2d12" },
  subheading: { marginVertical: 8, color: "#9a3412" },
  card: {
    backgroundColor: "#fff7ed",
    borderRadius: 14,
    marginVertical: 10,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#fed7aa",
  },
  image: { width: "100%", height: 180 },
  info: { padding: 14 },
  name: { fontSize: 20, fontWeight: "700", color: "#7c2d12" },
  meta: { fontSize: 14, color: "#9a3412", marginTop: 4 },
  button: {
    marginTop: 12,
    alignSelf: "flex-start",
    backgroundColor: "#ea580c",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  buttonText: { color: "white", fontWeight: "600" },
});
