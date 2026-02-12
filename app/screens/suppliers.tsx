import SupplierCard from "@/components/supplierCard";
import { Stack, useRouter } from "expo-router";
import { useContext } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Supplier, SupplierContext } from "../context/SupplierContext";
import { useUser } from "../context/UserContext";

export default function SuppliersScreen() {
  const { suppliers } = useContext(SupplierContext);
  const { user } = useUser();

  const router = useRouter();
  const handleNewSuppliersPress = () => {
    console.log("Display available Suppliers");
    router.push("/screens/create-suppliers");
  };

  const canAddSupplier =
    user?.role === "admin" ||
    user?.role === "procurement" ||
    user?.role === "manager";

  return (
    <>
      <Stack.Screen options={{ title: "Suppliers" }} />

      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Supplier Management</Text>
          </View>

          <View style={styles.headerActions}>
            {canAddSupplier && (
              <Pressable
                style={styles.primaryBtn}
                onPress={handleNewSuppliersPress}
              >
                <Text style={styles.secondaryText}>Add Suppliers +</Text>
              </Pressable>
            )}
          </View>
        </View>

        {suppliers.map((supplier: Supplier) => (
          <SupplierCard key={supplier.id} {...supplier} />
        ))}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "black",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 15,
    marginBottom: 20,
  },

  headerActions: {
    flexDirection: "row",
    gap: 10,
  },

  title: {
    fontSize: 24,
    color: "white",
    fontWeight: "bold",
  },

  primaryBtn: {
    backgroundColor: "#4CAF50",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 8,
    alignItems: "center",
  },

  secondaryText: {
    color: "white",
    fontWeight: "bold",
  },
});
