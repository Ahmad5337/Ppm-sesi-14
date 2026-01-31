import { View, Text, StyleSheet, Image } from "react-native";

export default function WeatherCard({ data }) {
  if (!data || data.cod !== 200) {
    return <Text style={styles.error}>Kota tidak ditemukan</Text>;
  }

  const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

  return (
    <View style={styles.card}>
      <Text style={styles.city}>{data.name}</Text>
      <Image source={{ uri: iconUrl }} style={styles.icon} />
      <Text style={styles.temp}>{Math.round(data.main.temp)}°C</Text>
      <Text style={styles.desc}>{data.weather[0].description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 20,
    borderRadius: 15,
    backgroundColor: "rgba(0,0,0,0.3)",
    alignItems: "center",
    marginTop: 20,
  },
  city: {
    fontSize: 28,
    color: "white",
    fontWeight: "bold",
  },
  temp: {
    fontSize: 48,
    color: "white",
    fontWeight: "bold",
  },
  desc: {
    fontSize: 20,
    color: "white",
    textTransform: "capitalize",
  },
  icon: {
    width: 100,
    height: 100,
  },
  error: {
    marginTop: 20,
    color: "red",
    fontSize: 16,
  },
});
