import { theme } from "@/constants/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    justifyContent: "center",
    padding: 20,
  },

  title: {
    fontSize: 34,
    fontWeight: "900",
    color: theme.colors.primary,
    textAlign: "center",
    marginBottom: 20,
  },

  card: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.large,
    padding: 20,
    shadowColor: "#FF69B4",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 10,
  },

  input: {
    minHeight: 80,
    backgroundColor: "#FFF",
    borderRadius: theme.radius.medium,
    padding: 14,
    fontSize: 16,
    marginBottom: 15,
  },

  button: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 14,
    borderRadius: theme.radius.medium,
    marginBottom: 15,
  },

  buttonText: {
    color: theme.colors.buttonText,
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },

  outputBox: {
    backgroundColor: "#FFEAF1",
    borderRadius: theme.radius.medium,
    padding: 15,
  },

  outputText: {
    fontSize: 14,
    lineHeight: 20,
    color: theme.colors.text,
  },
});
