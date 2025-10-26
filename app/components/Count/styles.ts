import { StyleSheet } from "react-native";
import { Colors } from "../../global/colors";
import { FontFamily, FontSize } from "../../global/fonts";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 8,
  },
  title: {
    fontSize: FontSize.FONT_SM,
    fontFamily: FontFamily.INTER_BOLD,
  },
  numberContainer: {
    paddingVertical: 2,
    paddingHorizontal: 8,
    backgroundColor: Colors.GRAY_400,
    borderRadius: 999,
    width: 25,
  },
  numberText: {
    color: Colors.GRAY_200,
    fontSize: FontSize.FONT_SM,
    fontFamily: FontFamily.INTER_BOLD,
  },
});
