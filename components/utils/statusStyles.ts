export const getStatusStyle = (status: string) => {
  switch (status) {
    case "Pending":
      return { color: "#FFC107" }; // amber
    case "Approved":
      return { color: "#4CAF50" }; // green
    case "Ordered":
      return { color: "#2196F3" }; // blue
    case "Received":
      return { color: "#9C27B0" }; // purple
    case "Disapproved":
      return { color: "#D32F2F" }; // red
    default:
      return { color: "white" };
  }
};
