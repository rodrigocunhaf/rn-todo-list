import { StyleSheet } from "react-native";
import { FontFamily, FontSize } from "../../global/fonts";
import { Colors } from "../../global/colors";

export const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 48,
  },
  image: {
    width: 56,
    height: 56,
  },
  wrapper: {
    marginTop: 16,
  },
  title: {
    fontSize: FontSize.FONT_SM,
    fontFamily: FontFamily.INTER_BOLD,
    color: Colors.GRAY_300,
  },
  subtitle: {
    fontSize: FontSize.FONT_SM,
    fontFamily: FontFamily.INTER_REGULAR,
    color: Colors.GRAY_300,
  },
});
