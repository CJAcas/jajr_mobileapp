import { SupplierContext } from "@/app/context/SupplierContext";
import { AntDesign, EvilIcons, Feather, Fontisto } from "@expo/vector-icons";
import { useContext, useState } from "react";
import {
  Alert,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import DropDownPicker from "react-native-dropdown-picker";

type Props = {
  id: string;
  name: string;
  status: string;
  location: string;
  contactPerson: string;
  contactDetails: string;
  emailAddress: string;
  rating: number;
  paymentTerms: string;
  totalOrders: number;
};

export default function SupplierCard({
  id,
  name,
  status,
  location,
  contactPerson,
  contactDetails,
  emailAddress,
  rating: initialRating = 4,
  paymentTerms = "Net 60",
  totalOrders = 15,
}: Props) {
  const [rating, setRating] = useState(initialRating);
  const [isEditVisible, setIsEditVisible] = useState(false);
  const [supplierName, setSupplierName] = useState(name);
  const [contact, setContact] = useState(contactPerson);
  const [email, setEmail] = useState(emailAddress);
  const [phoneNumber, setPhoneNumber] = useState(contactDetails);
  const [address, setAddress] = useState(location);

  const onOpenPayment = () => {
    setOpenStatus(false);
    setOpenRate(false);
  };

  const [openPayment, setOpenPayment] = useState(false);
  const [valuePayment, setValuePayment] = useState(paymentTerms);
  const [payment, setPayment] = useState([
    { label: "Cash on Delivery", value: "Cash on Delivery" },
    { label: "Net 15", value: "Net 15" },
    { label: "Net 30", value: "Net 30" },
    { label: "Net 60", value: "Net 60" },
    { label: "Net 90", value: "Net 90" },
  ]);

  const [openStatus, setOpenStatus] = useState(false);
  const [valueStatus, setValueStatus] = useState(status);
  const [stat, setStatus] = useState([
    { label: "Active", value: "Active" },
    { label: "Inactive", value: "Inactive" },
  ]);

  const [openRate, setOpenRate] = useState(false);
  const [valueRate, setValueRate] = useState<number | null>(initialRating);
  const [rate, setRate] = useState([
    { label: "5 ★", value: 5 },
    { label: "4 ★", value: 4 },
    { label: "3 ★", value: 3 },
    { label: "2 ★", value: 2 },
    { label: "1 ★", value: 1 },
  ]);

  // const [, set] = useState(false);
  const [notes, setNotes] = useState("");

  const { removeSupplier } = useContext(SupplierContext);

  return (
    <View style={styles.card}>
      {/* Header with name and rating */}
      <View style={styles.header}>
        <Text style={styles.name}>{supplierName}</Text>
        <View style={styles.ratingBadge}>
          <Text style={styles.ratingText}>
            {rating} <AntDesign name="star" size={14} color="#FFD700" />
          </Text>
        </View>
      </View>

      {/* Status badge */}
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{valueStatus}</Text>
      </View>

      {/* Contact info */}
      <Text style={styles.meta}>
        <EvilIcons name="location" size={20} color="white" /> {address}
      </Text>
      <Text style={styles.meta}>
        <Feather name="phone" size={20} color="white" /> {contact}
      </Text>
      <Text style={styles.meta}>
        <Fontisto name="email" size={20} color="white" /> {email}
      </Text>
      <Text style={styles.meta}>
        <Feather name="phone" size={20} color="white" /> {phoneNumber}
      </Text>

      {/* Payment Terms & Total Orders side by side */}
      <View style={styles.row}>
        <View style={styles.column}>
          <Text style={styles.value}>{valuePayment}</Text>
          <Text style={styles.labelSmall}>Payment Terms</Text>
        </View>
        <View style={styles.column}>
          <Text style={styles.value}>{valueRate}</Text>
          <Text style={styles.labelSmall}>Total Orders</Text>
        </View>
      </View>

      {/* Edit & Delete buttons */}
      <View style={styles.buttonRow}>
        <Pressable
          style={styles.editBtn}
          onPress={() => {
            Alert.alert(
              "Edit Supplier Details",
              "Are you sure you want to edit this Supplier?",
              [
                { text: "Cancel", style: "cancel" },
                {
                  text: "Edit",
                  onPress: () => {
                    setIsEditVisible(true);
                  },
                },
              ],
            );
          }}
        >
          <Feather name="edit" size={20} color="white" />
          <Text style={styles.buttonText}>Edit</Text>
        </Pressable>

        <Pressable
          style={styles.deleteBtn}
          onPress={() => {
            Alert.alert(
              "Delete Supplier",
              "Are you sure you want to delete this Supplier with its details? Once you proceed there's no going back",
              [
                { text: "Cancel", style: "cancel" },
                {
                  text: "Delete",
                  style: "destructive",
                  onPress: () => {
                    console.log("Deleted Supplier", id);
                    removeSupplier(id);
                  },
                },
              ],
            );
          }}
        >
          <Feather name="trash-2" size={20} color="white" />
          <Text style={styles.buttonText}>Delete</Text>
        </Pressable>
      </View>

      <Modal visible={isEditVisible} transparent={true} animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Edit Supplier</Text>

            {/* Company Name & Contact Person */}
            <View style={styles.fieldRow}>
              <View style={styles.fieldColumn}>
                <Text style={styles.modalSubtitle}>Company Name *</Text>
                <TextInput
                  style={styles.input}
                  value={supplierName}
                  onChangeText={setSupplierName}
                  placeholder="e.g. Wilcon Depot"
                />
              </View>
              <View style={styles.fieldColumn}>
                <Text style={styles.modalSubtitle}>Contact Person *</Text>
                <TextInput
                  style={styles.input}
                  value={contact}
                  onChangeText={setContact}
                  placeholder="e.g. Juan Dela Cruz"
                />
              </View>
            </View>

            {/* Email & Phone */}
            <View style={styles.fieldRow}>
              <View style={styles.fieldColumn}>
                <Text style={styles.modalSubtitle}>Email Address *</Text>
                <TextInput
                  style={styles.input}
                  value={email}
                  onChangeText={setEmail}
                  placeholder="e.g. email@domain.com"
                  keyboardType="email-address"
                />
              </View>
              <View style={styles.fieldColumn}>
                <Text style={styles.modalSubtitle}>Phone Number *</Text>
                <TextInput
                  style={styles.input}
                  value={phoneNumber}
                  onChangeText={setPhoneNumber}
                  placeholder="e.g. +639123456789"
                  keyboardType="phone-pad"
                />
              </View>
            </View>

            {/* Address */}
            <View style={{ marginBottom: 16, width: "100%" }}>
              <Text style={styles.modalSubtitle}>Address *</Text>
              <TextInput
                style={styles.input}
                value={address}
                onChangeText={setAddress}
                placeholder="e.g. 123 Street, City"
              />
            </View>

            {/* Payment Terms, Status, Rating */}
            <View style={styles.fieldRow}>
              <View style={styles.fieldColumn}>
                <Text style={styles.modalSubtitle}>Payment Terms</Text>
                <DropDownPicker
                  open={openPayment}
                  onOpen={onOpenPayment}
                  value={valuePayment}
                  items={payment}
                  setOpen={setOpenPayment}
                  setValue={setValuePayment}
                  setItems={setPayment}
                  placeholder="Select a Term"
                  listMode="SCROLLVIEW"
                />
              </View>
              <View style={styles.fieldColumn}>
                <Text style={styles.modalSubtitle}>Status</Text>
                <DropDownPicker
                  open={openStatus}
                  value={valueStatus}
                  items={stat}
                  setOpen={setOpenStatus}
                  setValue={setValueStatus}
                  setItems={setStatus}
                  placeholder="Select a Status"
                  listMode="SCROLLVIEW"
                />
              </View>
              <View style={styles.fieldColumn}>
                <Text style={styles.modalSubtitle}>Rating</Text>
                <DropDownPicker
                  open={openRate}
                  value={valueRate}
                  items={rate}
                  setOpen={setOpenRate}
                  setValue={setValueRate}
                  setItems={setRate}
                  placeholder="Select a Rating"
                  listMode="SCROLLVIEW"
                />
              </View>
            </View>

            {/* Notes */}
            <View style={{ marginVertical: 16, width: "100%" }}>
              <Text style={styles.modalSubtitle}>Notes</Text>
              <TextInput
                style={styles.input}
                value={notes}
                onChangeText={setNotes}
                placeholder="Additional notes..."
                multiline
              />
            </View>

            {/* Buttons */}
            <View style={styles.modalButtonRow}>
              <Pressable
                style={styles.cancelBtn}
                onPress={() => {
                  setRating(rating);
                  setIsEditVisible(false);
                }}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>

              <Pressable
                style={styles.saveBtn}
                onPress={() => {
                  if (valueRate !== null) {
                    setRating(valueRate);
                  }

                  setIsEditVisible(false);
                }}
              >
                <Text style={styles.buttonText}>Save</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1a1a1a",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginTop: 5,
  },

  name: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },

  meta: {
    color: "#b5b5b5",
    marginTop: 10,
  },

  badge: {
    width: 80,
    borderRadius: 14,
    backgroundColor: "#4CAF50",
    paddingVertical: 4,
    // paddingHorizontal: 10, // remove or keep minimal, width handles the sizing
    alignItems: "center", // center the text horizontally
    justifyContent: "center", // center the text vertically if needed
  },

  badgeText: {
    color: "black",
    fontSize: 12,
    fontWeight: "600",
  },

  ratingBadge: {
    backgroundColor: "#2a2a2a",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
  },

  ratingText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 13,
  },

  editButton: {
    borderWidth: 1,
    borderColor: "white",
    borderRadius: 14,
    paddingVertical: 4,
    paddingHorizontal: 10,
    marginTop: 10,
    color: "white",
    alignItems: "center",
    justifyContent: "center",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },

  column: {
    alignItems: "center",
  },

  value: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },

  labelSmall: {
    color: "#bbb",
    fontSize: 12,
    marginTop: 2,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  rating: {
    flexDirection: "row",
    gap: 2, // spacing between stars
  },

  buttonRow: {
    flexDirection: "row",
    marginTop: 16,
    gap: 12,
  },

  editBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#4CAF50",
    padding: 10,
    borderRadius: 8,
  },

  deleteBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#D32F2F",
    padding: 10,
    borderRadius: 8,
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
  },

  modalButtonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginTop: 20,
    gap: 12,
  },

  cancelBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#888",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },

  cancelText: {
    color: "black",
    fontWeight: "bold",
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalContainer: {
    width: "90%",
    backgroundColor: "white",
    borderRadius: 12,
    padding: 20,
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 12,
  },

  modalSubtitle: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 12,
  },

  editRating: {
    flexDirection: "row",
    marginBottom: 20,
    gap: 6,
  },

  saveBtn: {
    backgroundColor: "#4CAF50",
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 8,
  },

  nameContact: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 50,
  },

  fieldRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: 16,
  },

  fieldColumn: {
    flex: 1,
    marginRight: 12,
  },

  dropdownWrapper: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    marginTop: 5,
    overflow: "hidden",
  },

  dropdown: {
    borderColor: "#ccc",
    marginTop: 5,
  },

  dropdownContainer: {
    borderColor: "#ccc",
  },
});
