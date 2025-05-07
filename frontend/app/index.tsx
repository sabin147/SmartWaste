import { Text, View, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function Index() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Waste Classifier</Text>
      <Text style={styles.subtitle}>Identify and sort waste properly</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.navigate("/camera")}
      >
        <Ionicons name="camera" size={24} color="white" />
        <Text style={styles.buttonText}>Classify Waste</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.historyButton]}
        onPress={() => router.navigate("/history")}
      >
        <Ionicons name="time" size={24} color="white" />
        <Text style={styles.buttonText}>View History</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#2e8b57",
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    marginBottom: 40,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#2e8b57",
    padding: 15,
    borderRadius: 10,
    width: "100%",
    marginBottom: 15,
  },
  historyButton: {
    backgroundColor: "#4682b4",
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    marginLeft: 10,
  },
});
