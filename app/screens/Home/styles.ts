import { StyleSheet } from "react-native";
import { Colors } from "../../global/colors";
import { FontFamily, FontSize } from "../../global/fonts";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.GRAY_600,
  },
  header: {
    height: 127,
    backgroundColor: Colors.GRAY_700,
    alignItems: "center",
  },
  logo: {
    marginTop: 24,
    marginVertical: "auto",
    width: 110,
    height: 32,
  },

  wrapperInput: {
    marginTop: 40,
    marginHorizontal: 24,
    alignSelf: "stretch",
  },

  containerCount: {
    paddingBottom: 21,
    paddingTop: 55,
    paddingHorizontal: 24,
    justifyContent: "space-between",
    flexDirection: "row",
  },

  divider: {
    borderColor: Colors.GRAY_300,
    borderTopWidth: 1,
  },

  todoList: {
    paddingHorizontal: 24,
    flex: 1,
  },
});
