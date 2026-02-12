import { Stack, useRouter } from "expo-router";
import { useContext, useState } from "react";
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
import { SupplierContext } from "../context/SupplierContext";

export default function SupplierCreate() {
  const { addSupplier } = useContext(SupplierContext);
  const router = useRouter();

  const [supplier, setSupplier] = useState("");
  const [person, setPerson] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const onOpenPayment = () => {
    setOpenStatus(false);
    setOpenRating(false);
  };

  const [openPayment, setOpenPayment] = useState(false);
  const [valuePayment, setValuePayment] = useState(null);
  const [payment, setPayment] = useState([
    { label: "Cash on Delivery", value: "Cash on Delivery" },
    { label: "Net 15", value: "Net 15" },
    { label: "Net 30", value: "Net 30" },
    { label: "Net 60", value: "Net 60" },
    { label: "Net 90", value: "Net 90" },
  ]);

  const [openStatus, setOpenStatus] = useState(false);
  const [valueStatus, setValueStatus] = useState(null);
  const [status, setStatus] = useState([
    { label: "Active", value: "Active" },
    { label: "Inactive", value: "Inactive" },
  ]);

  const [openRating, setOpenRating] = useState(false);
  const [valueRating, setValueRating] = useState<number | null>(0);
  const [rating, setRating] = useState([
    { label: "5 ★", value: 5 },
    { label: "4 ★", value: 4 },
    { label: "3 ★", value: 3 },
    { label: "2 ★", value: 2 },
    { label: "1 ★", value: 1 },
  ]);

  const [notes, setNotes] = useState("");

  const handleSubmit = () => {
    console.log("Created new supplier");
    const newSupplier = {
      id: Math.random().toString(),
      name: supplier,
      status: valueStatus || "Active",
      location: address,
      contactPerson: person,
      contactDetails: phone,
      emailAddress: email,
      rating: valueRating || 0,
      paymentTerms: valuePayment || "Net 15",
      totalOrders: 0,
    };

    addSupplier(newSupplier);
    router.back();

    showMessage({
      message: "Supplier Added",
      description: `${supplier} added successfully`,
      type: "success",
      duration: 2000,
    });

    setSupplier("");
    setPerson("");
    setEmail("");
    setPhone("");
    setAddress("");
    setValuePayment(null);
    setValueStatus(null);
    setValueRating(0);
    setNotes("");
  };

  return (
    <>
      <Stack.Screen options={{ title: "Create New Supplier" }} />

      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        <View>
          <Text style={styles.label}>Supplier Name *</Text>
          <TextInput
            style={styles.input}
            value={supplier}
            onChangeText={setSupplier}
            placeholder="e.g. Wilcon Depot"
          />

          <Text style={styles.label}>Contact Person</Text>
          <TextInput
            style={styles.input}
            value={person}
            onChangeText={setPerson}
            placeholder="e.g. Juan Dela Cruz"
          />

          <Text style={styles.label}>Email Address *</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="e.g. example.gmail.com"
            keyboardType="email-address"
          />

          <Text style={styles.label}>Phone Number</Text>
          <TextInput
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
            placeholder="e.g. 09123456789"
            keyboardType="phone-pad"
          />

          <Text style={styles.label}>Address</Text>
          <TextInput
            style={styles.input}
            value={address}
            onChangeText={setAddress}
            placeholder="e.g. Brgy. 123 St., ABC, D0E"
          />

          <View style={{ zIndex: 300, marginBottom: 20 }}>
            <Text style={styles.label}>Payment Terms</Text>
            <DropDownPicker
              open={openPayment}
              onOpen={onOpenPayment}
              value={valuePayment}
              items={payment}
              setOpen={setOpenPayment}
              setValue={setValuePayment}
              setItems={setPayment}
              placeholder="Select Payment Terms"
              listMode="SCROLLVIEW"
            />
          </View>

          <View style={{ zIndex: 200, marginBottom: 20 }}>
            <Text style={styles.label}>Status</Text>
            <DropDownPicker
              open={openStatus}
              value={valueStatus}
              items={status}
              setOpen={setOpenStatus}
              setValue={setValueStatus}
              setItems={setStatus}
              placeholder="Select Status"
              listMode="SCROLLVIEW"
            />
          </View>

          <View style={{ zIndex: 100, marginBottom: 20 }}>
            <Text style={styles.label}>Rating</Text>
            <DropDownPicker
              open={openRating}
              value={valueRating}
              items={rating}
              setOpen={setOpenRating}
              setValue={setValueRating}
              setItems={setRating}
              placeholder="Select Rating"
              listMode="SCROLLVIEW"
            />
          </View>

          <Text style={styles.label}>Notes</Text>
          <TextInput
            style={styles.input}
            value={notes}
            onChangeText={setNotes}
            placeholder="e.g. Remarks"
          />

          <Pressable style={styles.button} onPress={handleSubmit}>
            <Text style={styles.btnText}>Submit Supplier</Text>
          </Pressable>
        </View>
      </ScrollView>
      <FlashMessage position="top" />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  label: {
    color: "yellow",
    marginBottom: 10,
    marginTop: 15,
    fontSize: 20,
  },

  input: {
    backgroundColor: "white",
    color: "black",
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
