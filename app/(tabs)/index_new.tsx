import FilterChip from "@/components/FilterChip";
import PurchaseRequestCard from "@/components/PurchaseRequestCard";
import StatCard from "@/components/StatCard";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { usePurchaseRequests } from "../context/PurchaseRequestsContext";

export default function App() {
  const [filter, setFilter] = useState("All");
  const [searchText, setSearchText] = useState("");
  const { requests } = usePurchaseRequests();

  // const [purchaseRequests, setPurchaseRequests] = useState([
  //   {
  //     prNo: "PRN-2026-02-02-0001",
  //     prMaterial: "Acer Predator Laptop",
  //     branch: "Sto. Rosario",
  //     location: "Warehouse",
  //     date: "Feb 02, 2026 - 10:15 AM",
  //     supplier: "ABC Trading",
  //     items: 1,
  //     amount: "₱ 70,000.00",
  //     status: "Pending",
  //   },
  //   {
  //     prNo: "PRN-2026-02-02-0002",
  //     prMaterial: "MSI Katana Laptop",
  //     branch: "BCDA",
  //     location: "Main Office",
  //     date: "Feb 02, 2026 - 10:20 AM",
  //     supplier: "XYZ Supplies",
  //     items: 1,
  //     amount: "₱ 90,000.00",
  //     status: "Pending",
  //   },
  //   {
  //     prNo: "PRN-2026-02-02-0003",
  //     prMaterial: "Gigabyte Gaming A16 Laptop",
  //     branch: "BCDA",
  //     location: "Main Office",
  //     date: "Feb 02, 2026 - 10:20 AM",
  //     supplier: "XYZ Supplies",
  //     items: 1,
  //     amount: "₱ 59,895.00",
  //     status: "Approved",
  //   },
  //   {
  //     prNo: "PRN-2026-02-02-0004",
  //     prMaterial: "Asus TUF Gaming A15",
  //     branch: "BCDA",
  //     location: "Main Office",
  //     date: "Feb 02, 2026 - 10:20 AM",
  //     supplier: "XYZ Supplies",
  //     items: 1,
  //     amount: "₱ 41,995.00",
  //     status: "Ordered",
  //   },
  //   {
  //     prNo: "PRN-2026-02-02-0005",
  //     prMaterial: "Acer Nitro 5 Laptop",
  //     branch: "BCDA",
  //     location: "Main Office",
  //     date: "Feb 02, 2026 - 10:20 AM",
  //     supplier: "XYZ Supplies",
  //     items: 2,
  //     amount: "₱ 38,995.00",
  //     status: "Received",
  //   },
  // ]);

  const router = useRouter();
  const handleSuppliersPress = () => {
    console.log("Display available Suppliers");
    router.push("/screens/suppliers");
  };

  const handleNewPress = () => {
    console.log("Create new purchase request");
    router.push("/screens/create");
  };

  const hasDraft = false;

  const displayRequests = requests.filter((pr) => {
    const matchesFilter = filter === "All" || pr.status === filter;
    const matchesSearch =
      searchText === "" ||
      Object.values(pr)
        .join(" ")
        .toLowerCase()
        .includes(searchText.toLowerCase());

    //   pr.prNo.toLowerCase().includes(searchText.toLowerCase()) ||
    //   pr.prMaterial.toLowerCase().includes(searchText.toLowerCase()) ||
    //   pr.branch.toLowerCase().includes(searchText.toLowerCase()) ||
    //   pr.supplier.toLowerCase().includes(searchText.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  // Computation of Requests, Pending and Est. Total
  const totalRequests = requests.length;
  const pendingRequests = requests.filter(
    (pr) => pr.status === "Pending",
  ).length;

  const totalAmount = requests.reduce(
    (sum, pr) => sum + Number(pr.amount || 0),
    0,
  );

  const handleDetailsPress = (prNo: string) => {
    console.log("Clicked PR:", prNo);
    router.push({
      pathname: "/screens/details",
      params: {
        prNo: prNo,
        userLevel: "upperManagement",
      },
    });
  };

  // UI
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 120 }}
    >
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Procurement</Text>
        </View>

        <View style={styles.headerActions}>
          <Pressable
            style={[styles.secondaryBtn, { opacity: 0.5 }]}
            onPress={handleSuppliersPress}
          >
            <Text style={styles.secondaryText}>Suppliers</Text>
          </Pressable>
          <Pressable
            style={[styles.primaryBtn, hasDraft && { opacity: 0.5 }]}
            disabled={hasDraft}
            onPress={handleNewPress}
          >
            <Text style={styles.primaryText}>New</Text>
          </Pressable>
        </View>
      </View>

      {/* Search + Filters */}
      <View style={styles.searchCard}>
        <Text style={styles.searchLabel}>Search</Text>
        <TextInput
          placeholder="PR no., Project, Requester, Supplier"
          placeholderTextColor="#8a8a8a"
          style={styles.searchInput}
          value={searchText}
          onChangeText={(text) => setSearchText(text)}
        />
        <View style={styles.filters}>
          {["All", "Pending", "Approved", "Ordered", "Received"].map((item) => (
            <FilterChip
              key={item}
              label={item}
              active={filter === item}
              onPress={() => setFilter(item)}
            />
          ))}
        </View>
      </View>

      {/* Stats */}
      <View style={styles.stats}>
        <StatCard label="Requests" value={totalRequests.toString()} />
        <StatCard label="Pending" value={pendingRequests.toString()} />
        <StatCard
          label="Est. Total"
          value={`₱ ${totalAmount.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}`}
        />
      </View>

      {/* Purchase Requests */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Purchase Requests</Text>
        {/* <Text style={styles.sectionLink}>All</Text> */}
      </View>

      {displayRequests.map((pr) => (
        <PurchaseRequestCard
          key={pr.prNo}
          prNo={pr.prNo}
          prMaterial={pr.prMaterial}
          branch={pr.branch}
          date={pr.date}
          supplier={pr.supplier}
          items={pr.items.length}
          amount={pr.amount}
          status={pr.status}
          onPress={handleDetailsPress}
        />
      ))}
    </ScrollView>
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

  // Buttons
  primaryBtn: {
    backgroundColor: "#4CAF50",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 8,
  },

  secondaryBtn: {
    borderWidth: 1,
    borderColor: "#fff",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 8,
  },

  primaryText: {
    color: "white",
    fontWeight: "bold",
  },

  secondaryText: {
    color: "white",
    fontWeight: "bold",
  },

  // Search Card
  searchCard: {
    backgroundColor: "#1a1a1a",
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
  },

  searchLabel: {
    color: "white",
    marginBottom: 5,
    fontWeight: "bold",
  },

  searchInput: {
    backgroundColor: "#2a2a2a",
    color: "white",
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 8,
    marginBottom: 10,
  },

  filters: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 10,
  },

  // Stats
  stats: {
    flexDirection: "row",
    gap: 10,
    justifyContent: "space-between",
    marginBottom: 20,
  },

  // Section Headers
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  sectionTitle: {
    color: "white",
    fontWeight: "bold",
    fontSize: 18,
  },
  sectionLink: {
    color: "#4CAF50",
    fontWeight: "bold",
  },
});
