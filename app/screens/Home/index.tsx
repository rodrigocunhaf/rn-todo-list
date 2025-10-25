import { Platform, Text, View } from "react-native";
import { styles } from "./styles";

export function Home() {
  return (
    <View style={styles.container}>
      <Text
        style={{
          fontFamily: "Inter_700Bold",
        }}
      >
        Teste
      </Text>
    </View>
  );
}
