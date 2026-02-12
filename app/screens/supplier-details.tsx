import { Stack, useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function SupplierDetails() {
  const { name, location, contactPerson, contactDetails, emailAddress } =
    useLocalSearchParams();

  return (
    <>
      <Stack.Screen options={{ title: "Supplier Details" }} />

      <View style={styles.container}>
        <Text style={styles.title}>{name}</Text>
        <Text style={styles.label}>Location</Text>
        <Text style={styles.value}>{location}</Text>
        <Text style={styles.label}>Contact Person</Text>
        <Text style={styles.value}>{contactPerson}</Text>
        <Text style={styles.label}>Contact Details</Text>
        <Text style={styles.value}>{contactDetails}</Text>
        <Text style={styles.label}>Email Address</Text>
        <Text style={styles.value}>{emailAddress}</Text>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "black",
    flex: 1,
  },
  title: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
  },
  label: {
    color: "#b5b5b5",
    marginTop: 10,
  },
  value: {
    color: "white",
    marginTop: 4,
  },
});
