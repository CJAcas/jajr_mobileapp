import { Pressable, StyleSheet, Text, View } from "react-native";

export default function PurchaseRequestCard(props: any) {
  const formattedAmount = () => {
    const numeric = parseFloat(String(props.amount).replace(/[₱, ]/g, "")) || 0;
    return `₱ ${numeric.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  return (
    <Pressable onPress={() => props.onPress && props.onPress(props.prNo)}>
      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.prNo}>{props.prNo}</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{props.status}</Text>
          </View>
        </View>

        <Text style={styles.meta}>
          {props.branch} · {"\n"}
          {props.date} ·
        </Text>

        <View style={styles.row}>
          <Text
            style={styles.metaSupplier}
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            Supplier: {props.supplier} · Items: {props.items}
          </Text>
          <Text style={styles.amount}>{formattedAmount()}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 12,
    backgroundColor: "#2f2f2f",
    borderRadius: 16,
    padding: 16,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  prNo: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  meta: {
    marginTop: 6,
    color: "#b5b5b5",
    fontSize: 13,
  },

  metaSupplier: {
    color: "#b5b5b5",
    fontSize: 13,
    flexShrink: 1,
    marginRight: 10,
  },

  amount: {
    color: "#fff",
    fontWeight: "600",
  },

  badge: {
    borderWidth: 1,
    borderColor: "#f5c400",
    borderRadius: 14,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },

  badgeText: {
    color: "#f5c400",
    fontSize: 12,
    fontWeight: "600",
  },
});
