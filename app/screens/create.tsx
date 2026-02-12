import { Stack, useRouter } from "expo-router";
import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import DropDownPicker from "react-native-dropdown-picker";
import FlashMessage, { showMessage } from "react-native-flash-message";
import { usePurchaseRequests } from "../context/PurchaseRequestsContext";

export default function PurchaseRequestCreate() {
  const router = useRouter();
  const { addRequest, requests } = usePurchaseRequests();
  const [items, setItems] = useState<any[]>([]);

  const handleAddItem = () => {
    if (!valueMaterial || !quantity || !amount) return;

    const newItem = {
      project: valueProject || "",
      itemId: generateItemId(),
      name: valueMaterial,
      description: itemDesc,
      quantity: Number(quantity),
      amount: Number(amount),
      purpose,
      reqDept,
    };

    setItems((prev) => [...prev, newItem]);

    // ToastAndroid.show(
    //   `Added ${newItem.name} x ${newItem.quantity} with a unit price of ₱${newItem.amount}`,
    //   ToastAndroid.SHORT,
    // );

    showMessage({
      message: "Item Added",
      description: `${newItem.name} x ${newItem.quantity} with a unit price of ${newItem.amount} added successfully`,
      type: "success",
      duration: 5000,
    });

    setValueMaterial(null);
    setItemDesc("");
    setQuantity("");
    setAmount("");
  };

  const [openMaterial, setOpenMaterial] = useState(false);
  const [valueMaterial, setValueMaterial] = useState(null);
  const [mat, setMat] = useState([
    { label: "Chair", value: "Chair" },
    { label: "Door", value: "Door" },
    { label: "Faucet", value: "Faucet" },
  ]);

  const [itemDesc, setItemDesc] = useState("");

  const [openProject, setOpenProject] = useState(false);
  const [valueProject, setValueProject] = useState(null);
  const [project, setProject] = useState([
    { label: "BCDA - Control Tower", value: "BCDA - Control Tower" },
    { label: "BCDA - Admin", value: "BCDA - Admin" },
    { label: "BCDA - Fence", value: "BCDA - Fence" },
    { label: "BCDA - CCA", value: "BCDA - CCA" },
  ]);

  const [openSupp, setOpenSupp] = useState(false);
  const [valueSupp, setValueSupp] = useState(null);
  const [supp, setSupp] = useState([
    { label: "ABC Trading", value: "ABC Trading" },
    { label: "XYZ Supplies", value: "XYZ Supplies" },
  ]);

  const onOpenMaterial = () => {
    setOpenProject(false);
    setOpenSupp(false);
  };

  const [quantity, setQuantity] = useState("");
  const [amount, setAmount] = useState("");
  const [purpose, setPurpose] = useState("");
  const [reqDept, setReqDept] = useState("");
  const [processedBy, setProcessedBy] = useState("");

  const generateItemId = () => `ITEM-${Math.floor(Math.random() * 100000)}`;

  // --- Generate PRNo: PRN-YYYY-MM-DD-0001 ---
  const generatePRNo = (): string => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    const dateStr = `${yyyy}-${mm}-${dd}`;

    // Filter today's PRs
    const todaysPRs = requests.filter((pr) => pr.prNo.includes(dateStr));

    // Next sequence number
    const nextSeq = (todaysPRs.length + 1).toString().padStart(4, "0");

    return `PRN-${dateStr}-${nextSeq}`;
  };

  // --- Format amount as ₱ XX.00 ---
  // const formatAmount = (amt: string): string => {
  //   if (!amt) return "₱ 0.00";
  //   const num = Number(amt.toString().replace(/,/g, ""));
  //   if (isNaN(num)) return "₱ 0.00";
  //   return `₱ ${num.toFixed(2)}`;
  // };

  // Optional: live formatting as user types
  const handleAmountChange = (text: string) => {
    const num = Number(text.replace(/,/g, ""));
    if (isNaN(num)) setAmount("");
    else setAmount(num.toFixed(2));
  };

  const handleSubmit = () => {
    if (items.length === 0) return;

    const prNo = generatePRNo();
    const totalAmount = items.reduce(
      (sum, item) => sum + item.quantity * item.amount,
      0,
    );

    addRequest({
      prNo,
      prMaterial: valueMaterial || "",
      itemDescription: itemDesc,
      branch: valueProject || "",
      date: new Date().toLocaleString(),
      supplier: valueSupp || "",
      items: items,
      amount: totalAmount,
      status: "Pending",
      purpose: purpose,
      reqDept: reqDept,
      processedBy: processedBy,
    });

    router.back();
  };

  return (
    <>
      <Stack.Screen options={{ title: "New Purchase Request" }} />

      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 50 }}
        keyboardShouldPersistTaps="handled"
      >
        <View style={{ zIndex: 300, marginBottom: 20 }}>
          <Text style={styles.label}>Material</Text>
          <DropDownPicker
            open={openMaterial}
            onOpen={onOpenMaterial}
            value={valueMaterial}
            items={mat}
            setOpen={setOpenMaterial}
            setValue={setValueMaterial}
            setItems={setMat}
            placeholder="Select a Material"
            listMode="SCROLLVIEW"
          />
        </View>

        <Text style={styles.label}>Item Description</Text>
        <TextInput
          style={styles.input}
          value={itemDesc}
          onChangeText={setItemDesc}
          placeholder="Description of the Material"
          placeholderTextColor="white"
        />

        <View style={{ zIndex: 200, marginBottom: 20 }}>
          <Text style={styles.label}>Project</Text>
          <DropDownPicker
            open={openProject}
            value={valueProject}
            items={project}
            setOpen={setOpenProject}
            setValue={setValueProject}
            setItems={setProject}
            placeholder="Select a Project"
            listMode="SCROLLVIEW"
          />
        </View>
        {/* <TextInput
          style={styles.input}
          value={branch}
          onChangeText={setBranch}
          placeholder="e.g. BCDA"
          placeholderTextColor="white"
        /> */}

        <View style={{ zIndex: 100, marginBottom: 20 }}>
          <Text style={styles.label}>Supplier</Text>
          <DropDownPicker
            open={openSupp}
            value={valueSupp}
            items={supp}
            setOpen={setOpenSupp}
            setValue={setValueSupp}
            setItems={setSupp}
            placeholder="Select a Supplier"
            listMode="SCROLLVIEW"
          />
          {/* <TextInput
          style={styles.input}
          value={supplier}
          onChangeText={setSupplier}
          placeholder="e.g. ABC Trading"
          placeholderTextColor="white"
        /> */}
        </View>

        <Text style={styles.label}>Quantity</Text>
        <TextInput
          style={styles.input}
          value={quantity}
          onChangeText={setQuantity}
          keyboardType="numeric"
          placeholder="e.g. 10"
          placeholderTextColor="white"
        />

        <Text style={styles.label}>Unit Cost</Text>
        <TextInput
          style={styles.input}
          value={amount}
          onChangeText={handleAmountChange} // live formatting
          keyboardType="numeric"
          placeholder="e.g. 70000.00"
          placeholderTextColor="white"
        />

        <Pressable
          style={{
            backgroundColor: "#2563EB",
            padding: 12,
            borderRadius: 8,
            marginTop: 10,
          }}
          onPress={handleAddItem}
        >
          <Text style={{ color: "white", textAlign: "center" }}>Add Item</Text>
        </Pressable>

        <Text style={styles.label}>Purpose</Text>
        <TextInput
          style={styles.input}
          value={purpose}
          onChangeText={setPurpose}
          placeholder="e.g. For Office Upgrade"
          placeholderTextColor="white"
        />

        <Text style={styles.label}>Requesting Department</Text>
        <TextInput
          style={styles.input}
          value={reqDept}
          onChangeText={setReqDept}
          placeholder="e.g. IT, Accounting, Admin, etc."
          placeholderTextColor="white"
        />

        <Text style={styles.label}>Processed By</Text>
        <TextInput
          style={styles.input}
          value={processedBy}
          onChangeText={setProcessedBy}
          placeholder="e.g. Your Name"
          placeholderTextColor="white"
        />

        <Pressable style={styles.button} onPress={handleSubmit}>
          <Text style={styles.btnText}>Submit Purchase Request</Text>
        </Pressable>
      </ScrollView>
      <FlashMessage position="top" />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
    padding: 20,
  },
  label: {
    color: "yellow",
    marginBottom: 5,
    marginTop: 15,
  },
  input: {
    backgroundColor: "#1a1a1a",
    color: "white",
    padding: 10,
    borderRadius: 8,
  },
  button: {
    marginTop: 30,
    backgroundColor: "#4CAF50",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  btnText: {
    color: "white",
    fontWeight: "bold",
  },
});
