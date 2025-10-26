import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Alert, TextInput, TouchableOpacity, View } from "react-native";
import { Colors } from "../../global/colors";
import { styles } from "./styles";
import { Todo } from "../TodoItem";
import { nanoid } from "nanoid";

interface TodoInputProps {
  onAddTodo: (todo: Todo) => void;
  created: number;
}

export function TodoInput({ onAddTodo, created }: TodoInputProps) {
  const [focus, setFocus] = useState(false);
  const focusHandle = () => setFocus((prevState) => !prevState);
  const [inputText, setInputText] = useState("");

  const onPressAdd = () => {
    if (inputText.length > 1) {
      onAddTodo({
        id: `${(created += 1)}`,
        description: inputText,
        isCompleted: false,
      });
      setInputText("");
    } else {
      return Alert.alert(
        "Nome inválido",
        "Forneça um nome válido para atividade."
      );
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={{
          ...styles.input,
          borderColor: focus ? Colors.PURPLE_200 : Colors.GRAY_700,
        }}
        placeholder="Adicione uma nova tarefa"
        placeholderTextColor={Colors.GRAY_300}
        onFocus={focusHandle}
        onBlur={focusHandle}
        onChangeText={setInputText}
        keyboardType="default"
        value={inputText}
      />
      <TouchableOpacity
        onPress={onPressAdd}
        activeOpacity={1}
        style={styles.button}
      >
        <Ionicons name="add-circle-outline" size={24} color="white" />
      </TouchableOpacity>
    </View>
  );
}
