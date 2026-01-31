import { View, Text, StyleSheet } from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function Details() {
  const data = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {data.name}, {data.sys?.country}
      </Text>

      <View style={styles.card}>
        <Text style={styles.item}>🌡️ Suhu: {Math.round(data.main?.temp)}°C</Text>
        <Text style={styles.item}>
          🤔 Terasa: {Math.round(data.main?.feels_like)}°C
        </Text>
        <Text style={styles.item}>
          💧 Kelembapan: {data.main?.humidity}%
        </Text>
        <Text style={styles.item}>
          🌬️ Angin: {data.wind?.speed} m/s
        </Text>
        <Text style={styles.item}>
          🔽 Tekanan: {data.main?.pressure} hPa
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    marginTop: 40,
    flex: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#4a90e2",
    padding: 20,
    borderRadius: 15,
  },
  item: {
    color: "white",
    fontSize: 18,
    marginBottom: 10,
  },
});
