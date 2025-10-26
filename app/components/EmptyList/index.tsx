import { Image } from "expo-image";
import { Text, View } from "react-native";
import { styles } from "./styles";

export function EmptyList() {
  return (
    <View style={styles.container}>
      <Image
        style={styles.image}
        source={require("../../../assets/clipboard.svg")}
      />
      <View style={styles.wrapper}>
        <Text style={styles.title}>Você ainda não tem tarefas cadastradas</Text>
        <Text style={styles.subtitle}>
          Crie tarefas e organize seus itens a fazer
        </Text>
      </View>
    </View>
  );
}
