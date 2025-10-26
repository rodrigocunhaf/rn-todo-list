import { Entypo, FontAwesome, FontAwesome5 } from "@expo/vector-icons";
import {
  Alert,
  Pressable,
  StyleProp,
  Text,
  TextStyle,
  View,
} from "react-native";
import { Colors } from "../../global/colors";
import { styles } from "./styles";

export type Todo = {
  id: string;
  description: string;
  isCompleted: boolean;
};

interface TodoItemProps {
  data: Todo;
  onCompleteTodo: (todo: Todo) => void;
  onDeleteTodo: (todo: Todo) => void;
}

export function TodoItem({
  data,
  onDeleteTodo,
  onCompleteTodo,
}: TodoItemProps) {
  const { isCompleted, description } = data;

  const isChecked = isCompleted ? (
    <FontAwesome name="check-circle" size={24} color={Colors.PURPLE_100} />
  ) : (
    <Entypo name="circle" size={24} color={Colors.BLUE_100} />
  );

  const onPressCard = () => {
    const modalTitle = isCompleted ? "Progresso" : "Concluir?";
    const modalDescription = isCompleted
      ? "Deseja retornar atividade para status de em progresso?"
      : "Deseja concluir a atividade?";
    return Alert.alert(modalTitle, modalDescription, [
      {
        text: "Sim",
        onPress: () =>
          onCompleteTodo({ ...data, isCompleted: !data.isCompleted }),
      },
      {
        text: "Cancelar",
      },
    ]);
  };

  const onPressTrash = () => {
    return Alert.alert("Remover", "Deseja remover a atividade?", [
      {
        text: "Sim",
        onPress: () => onDeleteTodo(data),
      },
      {
        text: "Cancelar",
      },
    ]);
  };

  const hasLineThrough: StyleProp<TextStyle> = isCompleted
    ? {
        color: Colors.GRAY_300,
        textDecorationLine: "line-through",
      }
    : {
        color: Colors.GRAY_100,
      };

  return (
    <Pressable onPress={onPressCard} style={styles.container}>
      <View>{isChecked}</View>
      <View style={styles.textWrapper}>
        <Text
          style={{
            ...styles.text,
            ...hasLineThrough,
          }}
        >
          {description}
        </Text>
      </View>
      <Pressable
        onPress={onPressTrash}
        style={styles.button}
        pointerEvents="box-only"
      >
        <FontAwesome5 name="trash-alt" size={18} color={Colors.GRAY_300} />
      </Pressable>
    </Pressable>
  );
}
