import { StyleSheet, Text, View } from "react-native";

export default function StatCard({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: "#2f2f2f",
    borderRadius: 16,
    padding: 16,
  },

  label: {
    color: "#b5b5b5",
    fontSize: 14,
    textAlign: "center",
  },

  value: {
    marginTop: 8,
    color: "#fff",
    fontSize: 12.5,
    fontWeight: "bold",
    textAlign: "center",
  },
});
