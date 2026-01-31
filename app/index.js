import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  ScrollView,
} from "react-native";
import * as Location from "expo-location";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";

import WeatherCard from "../components/WeatherCard";
import {
  fetchWeather,
  fetchWeatherByCoords,
} from "../utils/fetcWeather.js";

export default function Home() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    loadHistory();
    loadWeatherByGPS();
  }, []);

  async function loadWeatherByGPS() {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") return;

    const location = await Location.getCurrentPositionAsync({});
    const result = await fetchWeatherByCoords(
      location.coords.latitude,
      location.coords.longitude
    );
    setData(result);
  }

  async function loadHistory() {
    const saved = await AsyncStorage.getItem("history");
    if (saved) setHistory(JSON.parse(saved));
  }

  async function saveHistory(cityName) {
    let newHistory = history.filter((c) => c !== cityName);
    newHistory.unshift(cityName);
    newHistory = newHistory.slice(0, 5);
    setHistory(newHistory);
    await AsyncStorage.setItem("history", JSON.stringify(newHistory));
  }

  async function handleSearch() {
    if (!city) return;
    const result = await fetchWeather(city);
    setData(result);
    saveHistory(city);
  }

  function getBackground() {
    if (!data) return "#4facfe";

    switch (data.weather[0].main) {
      case "Clear":
        return "#4facfe";
      case "Clouds":
        return "#757F9A";
      case "Rain":
        return "#373B44";
      case "Thunderstorm":
        return "#141E30";
      default:
        return "#4facfe";
    }
  }

  function goToDetails() {
    router.push({
       pathname: "/details",
  params: { weather: JSON.stringify(data) },
    });
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: getBackground() }]}>
      <Text style={styles.title}>Weather App</Text>

      <TextInput
        style={styles.input}
        placeholder="Masukkan nama kota..."
        value={city}
        onChangeText={setCity}
      />

      <Button title="Cari Cuaca" onPress={handleSearch} />

      {data && <WeatherCard data={data} />}

      {data && (
        <View style={{ marginTop: 10 }}>
          <Button title="Detail Cuaca" onPress={goToDetails} />
        </View>
      )}

      {history.length > 0 && (
        <View style={styles.history}>
          <Text style={styles.historyTitle}>Riwayat Pencarian</Text>
          {history.map((item, i) => (
            <Text
              key={i}
              style={styles.historyItem}
              onPress={() => {
                setCity(item);
                handleSearch();
              }}
            >
              🔁 {item}
            </Text>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "white",
    marginBottom: 20,
    marginTop: 40,
  },
  input: {
    backgroundColor: "white",
    padding: 10,
    fontSize: 18,
    borderRadius: 8,
    marginBottom: 10,
  },
  history: {
    marginTop: 20,
  },
  historyTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  historyItem: {
    color: "white",
    marginTop: 5,
    fontSize: 16,
  },
});
