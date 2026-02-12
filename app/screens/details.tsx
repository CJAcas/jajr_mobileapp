import StatusTracker from "@/components/StatusTracker";
import AntDesign from "@expo/vector-icons/AntDesign";
import Feather from "@expo/vector-icons/Feather";
import { Asset } from "expo-asset";
import * as FileSystem from "expo-file-system/legacy";
import * as Print from "expo-print";
import { router, Stack, useLocalSearchParams } from "expo-router";
import * as Sharing from "expo-sharing";
import { useState } from "react";
import {
  Alert,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import {
  PRItem,
  usePurchaseRequests,
} from "../context/PurchaseRequestsContext";
import { useUser } from "../context/UserContext";

export default function PRDetails() {
  const { user } = useUser();
  const { prNo } = useLocalSearchParams<{ prNo: string }>();
  const { requests, updatePRStatus, deleteRequest, updateRequest } =
    usePurchaseRequests();
  const pr = requests.find((r) => r.prNo === prNo);
  const isPending = pr?.status === "Pending";

  const [isEditVisible, setIsEditVisible] = useState(false);
  const [editedItems, setEditedItems] = useState<PRItem[]>([]);

  const items = pr?.items ?? [];
  const grandTotal = items.reduce(
    (sum, item) => sum + item.quantity * item.amount,
    0,
  );

  const handlePrint = async () => {
    if (!pr) return;

    const rowsHtml =
      items.length > 0
        ? items
            .map(
              (item, index) => `
                <tr>
                  <td style="text-align:center;">${item.quantity}</td>
                  <td style="text-align:center;">${item.name ?? ""}</td>
                  <td style="text-align:center;">${item.description ?? ""}</td>
                  <td style="text-align:right;">₱${item.amount.toLocaleString("en-PH", { minimumFractionDigits: 2 })}</td>
                  <td style="text-align:right;">₱${(item.quantity * item.amount).toLocaleString("en-PH", { minimumFractionDigits: 2 })}</td>
                </tr>
              `,
            )
            .join("")
        : `
           <tr>
             <td style="text-align:center;">0</td>
             <td style="text-align:center;">0</td>
             <td></td>
             <td></td>
             <td></td>
           </tr>
          `;

    // const logo = require("../assets/images/jajr_logo.png");
    // const asset = Asset.fromModule(logo);
    // await asset.downloadAsync();
    // const logoUri = asset.localUri || asset.uri;

    const logoModule = require("@/assets/images/jajr_logo.png");
    const asset = Asset.fromModule(logoModule);
    await asset.downloadAsync();
    const base64Logo = await FileSystem.readAsStringAsync(asset.localUri!, {
      encoding: "base64",
    });

    const logoSrc = `data:image/png;base64,${base64Logo}`;

    const html = `
  <html>
  <head>
    <style>
      body { font-family: Arial, sans-serif; font-size: 12px; padding: 20px; }
      .header { display: flex; justify-content: space-between; align-items: center; }
      .logo { width: 90px; }
      h2 { text-align: right; margin: 0; }
      table { width: 100%; border-collapse: collapse; margin-top: 12px; }
      td, th { border: 1px solid #000; padding: 6px; }
      .text-center { text-align: center; }
      .text-right { text-align: right; }
      .no-border { border: none; }
      .signature { height: 60px; text-align: center; vertical-align: bottom; }
    </style>
  </head>
  <body>

    <!-- HEADER -->
    <div class="header">
      <div style="display:flex; align-items:center;">
        <img class="logo" src="${logoSrc}" />
        <div style="margin-left:10px;">
          <strong>JAJr CONSTRUCTION</strong><br/>
          # 55 P. Zamora St. Barangay II, San Fernando City, La Union<br/>
          <strong>Telephone #:</strong> (072) 867-1150<br/>
          <strong>E-mail Address:</strong> jajrconstruction@yahoo.com
        </div>
      </div>
    </div>

    <!-- Supplier Info -->
    <table>
      <tr>
        <td>PURCHASE REQUEST</td>
        <td>PR#: Dept - Year - Month - Seq. No</td>
        <td>${pr.prNo}</td>
      </tr>
      <tr>
        <td style="color: red;">SUPPLIER:</td>
        <td>${pr.supplier}</td>
        
      </tr>
      <tr>
        <td>ADDRESS</td>
        <td>// Address</td>
        <td>DATE:</td>
        <td>${pr.date}</td>
      </tr>
      <tr>
        <td>Place of Delivery</td>
        <td>Delivery Place</td>
        <td>Delivery Term</td>
        <td>Delivery Term</td>
      </tr>
      <tr>
        <td>Date of Delivery</td>
        <td>Delivery Date</td>
        <td>Payment Term</td>
        <td>Payment Term</td>
      </tr>
    </table>

    <!-- Items Table -->
    <table>
      <tr>
        <th>QTY</th>
        <th>UNIT</th>
        <th>DESCRIPTION</th>
        <th>UNIT COST</th>
        <th>AMOUNT</th>
      </tr>
      ${rowsHtml}
      <tr>
        <td colspan="4" class="text-right"><strong>PURCHASE TOTAL</strong></td>
        <td class="text-right"><strong>₱${grandTotal.toLocaleString("en-PH", { minimumFractionDigits: 2 })}</strong></td>
      </tr>
    </table>

    <div><i>In case of failure to make the full delivery within the time specified above, a penalty of one-tenth (1/10) of one percent for every day of delay shall be imposed</i></div>

    <!-- Signatures -->
    <table style="margin-top:20px;">
      <tr>
        <td class="signature">
          <b>Prepared by:<br><br>
          ${pr.processedBy}</b><br>
          <i>${pr.reqDept}</i>
        </td>
        <td class="signature">
          <b>Approved by:<br><br>
          Marc Justin E. Arzadon</b><br>
          <i>General Manager</i>
        </td>
      </tr>
      <tr>
        <td class="signature">
          <b>Conforme:</b><br><br>
          __________________________<br>
          <i>Signature over Printed Name</i><br>
          <i>Supplier</i><br><br>
          Date:
        </td>
        <td class="signature">
          Existence of Available Appropriations of<br><br>
          __________________________<br>
          <i>Signature over Printed Name</i><br>
          <b><i>Procurement Officer</i></b><br><br>
          Date:
        </td>
      </tr>
    </table>

  </body>
  </html>
  `;

    const { uri } = await Print.printToFileAsync({ html });
    await Sharing.shareAsync(uri);
  };

  const canEditOrDelete = [
    "admin",
    "procurement",
    "engineer",
    "employee",
  ].includes(user?.role ?? "");

  const canApprove = user?.role === "manager";

  return (
    <>
      <Stack.Screen options={{ title: "Purchase Request Details" }} />

      {!pr ? (
        <View style={styles.notFoundContainer}>
          <AntDesign name="warning" size={24} color="red" />
          <Text style={styles.notFound}>PR not found</Text>
        </View>
      ) : (
        <View style={styles.screen}>
          <ScrollView
            style={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <View>{pr && <StatusTracker status={pr.status} />}</View>

            <Text style={styles.title}>{pr.prNo}</Text>
            <Text style={styles.label}>Material</Text>
            {items.length === 0 ? (
              <Text style={styles.value}>No Item</Text>
            ) : (
              items.map((item, index) => {
                const total = item.quantity * item.amount;

                return (
                  <Text key={item.itemId ?? index} style={styles.value}>
                    {index + 1}.{item.name} · {item.description} · Qty:
                    {item.quantity} · Unit Price: ₱
                    {item.amount.toLocaleString("en-PH", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}{" "}
                    · {"\n"}
                    Total Amount: ₱
                    {total.toLocaleString("en-PH", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </Text>
                );
              })
            )}

            <Text style={styles.label}>Project</Text>
            <Text style={styles.value}>{pr.branch}</Text>
            <Text style={styles.label}>Supplier</Text>
            <Text style={styles.value}>{pr.supplier}</Text>
            <Text style={styles.label}>Date Requested</Text>
            <Text style={styles.value}>{pr.date}</Text>
            <Text style={styles.label}>Purpose</Text>
            <Text style={styles.value}>{pr.purpose}</Text>
            <Text style={styles.label}>Requesting Department</Text>
            <Text style={styles.value}>{pr.reqDept}</Text>
            <Text style={styles.label}>Process By</Text>
            <Text style={styles.value}>{pr.processedBy}</Text>

            <Text
              style={{
                fontWeight: "bold",
                color: "white",
                fontSize: 30,
                marginTop: 20,
              }}
            >
              Grand Total: ₱
              {grandTotal.toLocaleString("en-PH", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </Text>
          </ScrollView>

          <View style={styles.floatingContainer}>
            {canEditOrDelete && (
              <>
                <Pressable
                  disabled={!isPending}
                  style={styles.utilityEdit}
                  onPress={() => {
                    if (!pr) return;
                    Alert.alert(
                      "Edit Purchase Request",
                      "Do you want to edit this Purchase Request (PR)? You are only allowed to edit PR if the status is Pending",
                      [
                        { text: "Cancel", style: "cancel" },
                        {
                          text: "Edit",
                          onPress: () => {
                            if (pr?.items) {
                              setEditedItems(
                                pr.items.map((item) => ({ ...item })),
                              );
                            }
                            setIsEditVisible(true);
                          },
                        },
                      ],
                    );
                  }}
                >
                  <Feather name="edit" size={24} color="black" />
                </Pressable>

                <Pressable
                  disabled={!isPending}
                  style={styles.utilityDelete}
                  onPress={() => {
                    if (!pr) return;
                    Alert.alert(
                      "Delete Purchase Request",
                      "Are you sure you want to delete this Purchase Request (PR)? Once deleted you can never restore it",
                      [
                        { text: "Cancel", style: "cancel" },
                        {
                          text: "Delete",
                          style: "destructive",
                          onPress: () => {
                            deleteRequest(pr.prNo);
                            router.back();
                          },
                        },
                      ],
                    );
                  }}
                >
                  <Feather name="trash" size={24} color="white" />
                </Pressable>
              </>
            )}

            <Pressable
              style={styles.utilityPrint}
              onPress={() => {
                Alert.alert(
                  "Print Purchase Request",
                  "Do you want to generate and share this Purchase Request (PR) PDF?",
                  [
                    { text: "Cancel", style: "cancel" },
                    {
                      text: "Print",
                      onPress: () => handlePrint(),
                    },
                  ],
                );
              }}
            >
              <Feather name="printer" size={24} color="white" />
            </Pressable>
          </View>

          {canApprove && isPending && pr && (
            <View style={styles.approvalBar}>
              <Pressable
                style={styles.approveBtn}
                onPress={() => {
                  Alert.alert(
                    "Approve Purchase Request",
                    "Are you sure you want to approve this PR?",
                    [
                      { text: "Cancel", style: "cancel" },
                      {
                        text: "Approve",
                        onPress: () => updatePRStatus(pr.prNo, "Approved"),
                      },
                    ],
                  );
                }}
              >
                <Text style={styles.approvalText}>Approve</Text>
              </Pressable>

              <Pressable
                style={styles.disapproveBtn}
                onPress={() => {
                  Alert.alert(
                    "Disapprove Purchase Request",
                    "Are you sure you want to disapprove this PR?",
                    [
                      { text: "Cancel", style: "cancel" },
                      {
                        text: "Disapprove",
                        onPress: () => updatePRStatus(pr.prNo, "Disapproved"),
                      },
                    ],
                  );
                }}
              >
                <Text style={styles.approvalText}>Disapprove</Text>
              </Pressable>
            </View>
          )}
        </View>
      )}
      <Modal visible={isEditVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Edit Purchase Request</Text>

            {editedItems.map((item, index) => (
              <View key={item.itemId ?? index} style={{ marginBottom: 15 }}>
                <Text style={styles.label}>{item.name}</Text>

                <Text style={styles.label}>Quantity</Text>
                <TextInput
                  style={styles.input}
                  value={item.quantity.toString()}
                  keyboardType="numeric"
                  onChangeText={(text) => {
                    const updated = [...editedItems];
                    updated[index].quantity = Number(text) || 0;
                    setEditedItems(updated);
                  }}
                />

                <Text style={styles.label}>Amount</Text>
                <TextInput
                  style={styles.input}
                  value={item.amount.toString()}
                  keyboardType="numeric"
                  onChangeText={(text) => {
                    const updated = [...editedItems];
                    updated[index].amount = Number(text) || 0;
                    setEditedItems(updated);
                  }}
                />
              </View>
            ))}

            <View style={styles.modalButtons}>
              <Pressable
                style={styles.cancelBtn}
                onPress={() => setIsEditVisible(false)}
              >
                <Text style={{ color: "white" }}>Cancel</Text>
              </Pressable>

              <Pressable
                style={styles.saveBtn}
                onPress={() => {
                  if (!pr) return;

                  const newGrandTotal = editedItems.reduce(
                    (sum, item) => sum + item.quantity * item.amount,
                    0,
                  );

                  updateRequest(pr.prNo, {
                    items: editedItems,
                    amount: newGrandTotal,
                  });

                  setIsEditVisible(false);
                }}
              >
                <Text style={{ color: "White" }}>Save</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: "black",
    flex: 1,
  },

  scrollContent: {
    padding: 20,
    paddingBottom: 160,
  },

  floatingContainer: {
    position: "absolute",
    right: 20,
    bottom: 90,
    alignItems: "center",
    gap: 20,
  },

  utilityEdit: {
    backgroundColor: "white",
    padding: 14,
    borderRadius: 30,
    elevation: 6,
  },

  utilityPrint: {
    backgroundColor: "#4CAF50",
    padding: 14,
    borderRadius: 30,
    elevation: 6,
  },

  utilityDelete: {
    backgroundColor: "#D32F2F",
    padding: 14,
    borderRadius: 30,
    elevation: 6,
  },

  notFoundContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "black",
  },

  title: {
    color: "white",
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 20,
  },

  label: {
    fontSize: 25,
    color: "#b5b5b5",
    marginTop: 10,
  },

  value: {
    fontSize: 20,
    color: "white",
    marginTop: 4,
  },

  notFound: {
    color: "gray",
    textAlign: "center",
    marginTop: 50,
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
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 15,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginTop: 5,
  },

  modalButtons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 20,
  },

  cancelBtn: {
    backgroundColor: "#999",
    padding: 10,
    borderRadius: 8,
    marginRight: 10,
  },

  saveBtn: {
    backgroundColor: "#2563EB",
    padding: 10,
    borderRadius: 8,
  },

  approvalBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    padding: 15,
    backgroundColor: "#111",
    borderTopWidth: 1,
    borderTopColor: "#333",
  },

  approveBtn: {
    flex: 1,
    backgroundColor: "#4CAF50",
    padding: 14,
    borderRadius: 10,
    marginRight: 8,
    alignItems: "center",
  },

  disapproveBtn: {
    flex: 1,
    backgroundColor: "#D32F2F",
    padding: 14,
    borderRadius: 10,
    marginLeft: 8,
    alignItems: "center",
  },

  approvalText: {
    color: "white",
    fontWeight: "bold",
  },
});
