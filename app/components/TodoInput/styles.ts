import { StyleSheet } from "react-native";
import { Colors } from "../../global/colors";
import { FontFamily, FontSize } from "../../global/fonts";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 4,
    alignItems: "center",
    justifyContent: "center",
  },

  input: {
    backgroundColor: Colors.GRAY_500,
    fontSize: FontSize.FONT_NM,
    color: Colors.GRAY_100,
    flex: 1,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.GRAY_700,
    borderRadius: 6,
    fontFamily: FontFamily.INTER_REGULAR,
  },
  button: {
    backgroundColor: Colors.BLUE_200,
    borderRadius: 8,
    padding: 16,
    justifyContent: "center",
    alignItems: "center",
  },
});
