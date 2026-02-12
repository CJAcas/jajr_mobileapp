import { StyleSheet, Text, View } from "react-native";

export default function StatusTracker({ status }: { status: string }) {
  const steps = [
    "Pending",
    "Approved",
    "For Procurement Review",
    "Approved Procurement",
    "For Checking by Upper Management",
    "For PO",
    "Approved PO",
  ];
  const activeIndex = steps.indexOf(status);

  return (
    <View style={styles.container}>
      {steps.map((s, i) => (
        <View key={s} style={styles.step}>
          <View
            style={[
              styles.circle,
              { backgroundColor: i <= activeIndex ? "#4CAF50" : "#555" },
            ]}
          />
          <Text
            style={[
              styles.label,
              { color: i <= activeIndex ? "#fff" : "#888" },
            ]}
          >
            {s}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 20,
  },

  step: {
    alignItems: "center",
    flex: 1,
  },

  circle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginBottom: 5,
  },

  label: {
    fontSize: 10,
    textAlign: "center",
  },
});
