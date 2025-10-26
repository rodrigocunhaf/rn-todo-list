import { StyleSheet } from "react-native";
import { Colors } from "../../global/colors";
import { FontFamily, FontSize } from "../../global/fonts";

export const styles = StyleSheet.create({
  container: {
    borderRadius: 8,
    backgroundColor: Colors.GRAY_500,
    borderWidth: 1,
    borderColor: Colors.GRAY_400,
    padding: 12,
    marginBottom: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  textWrapper: {
    maxWidth: 235,
  },
  text: {
    fontFamily: FontFamily.INTER_REGULAR,
    fontSize: FontSize.FONT_SM,
  },
  button: {
    alignItems: "center",
    justifyContent: "center",
    width: 32,
    height: 32,
  },
});
