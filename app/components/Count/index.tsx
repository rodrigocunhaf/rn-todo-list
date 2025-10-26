import { Text, View } from "react-native";
import { styles } from "./styles";
import { Colors } from "../../global/colors";
import { FontSize } from "../../global/fonts";

const countColors = {
  blue: Colors.BLUE_100,
  purple: Colors.PURPLE_100,
};

interface CountProps {
  title: string;
  color?: keyof typeof countColors;
  value: number;
}

export function Count({ title, color = "blue", value }: CountProps) {
  return (
    <View style={styles.container}>
      <Text style={{ ...styles.title, color: countColors[color] }}>
        {title}
      </Text>
      <View style={styles.numberContainer}>
        <Text style={styles.numberText}>{value}</Text>
      </View>
    </View>
  );
}
