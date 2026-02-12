import { Pressable, StyleSheet, Text } from "react-native";

export default function FilterChip({
  label,
  active = false,
  onPress,
}: {
  label: string;
  active?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable style={[styles.chip, active && styles.active]} onPress={onPress}>
      <Text style={[styles.text, active && styles.activeText]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    borderWidth: 1,
    borderColor: "#3a3a3a",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },

  text: {
    color: "#cfcfcf",
    fontSize: 14,
  },

  active: {
    backgroundColor: "#f5c400",
    borderColor: "#f5c400",
  },

  activeText: {
    color: "#000",
    fontWeight: "600",
  },
});
