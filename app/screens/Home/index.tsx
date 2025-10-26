import { FlatList, StyleProp, Text, View, ViewStyle } from "react-native";
import { Image } from "expo-image";
import { styles } from "./styles";
import { Count } from "../../components/Count";
import { type Todo, TodoItem } from "../../components/TodoItem";
import { TodoInput } from "../../components/TodoInput";
import { EmptyList } from "../../components/EmptyList";
import { useState } from "react";

export function Home() {
  const [data, setData] = useState<{
    created: number;
    list: Todo[];
    completed: number;
  }>({
    completed: 0,
    created: 0,
    list: [],
  });

  const onAddTodo = (todo: Todo) =>
    setData((prevState) => ({
      ...prevState,
      list: [todo, ...prevState.list],
      created: (prevState.created += 1),
    }));

  const onCompleteTodo = (todo: Todo) => {
    setData((prevState) => ({
      ...prevState,
      list: updateTodoStatus(todo, prevState.list),
      completed: updateCompletedCount(todo, prevState.completed),
    }));
  };

  const updateTodoStatus = (todo: Todo, todoList: Todo[]) => {
    return todoList.map((todoItem) => {
      if (todo.id === todoItem.id) {
        return {
          ...todo,
        };
      }
      return todoItem;
    });
  };

  const updateCompletedCount = (todo: Todo, currentState: number) => {
    if (todo.isCompleted) {
      return (currentState += 1);
    }
    return (currentState -= 1);
  };

  const onDeleteTodo = (todo: Todo) => {
    setData((prevState) => ({
      ...prevState,
      list: prevState.list.filter((todoItem) => todo.id !== todoItem.id),
    }));
  };

  const hasDivider: StyleProp<ViewStyle> =
    data.list.length === 0 && styles.divider;

  return (
    <View style={styles.container}>
      {/** Header  */}
      <View style={styles.header}>
        <View>
          <Image
            style={styles.logo}
            contentFit="contain"
            source={require("../../../assets/logo.svg")}
          />
        </View>
        <View style={styles.wrapperInput}>
          <TodoInput onAddTodo={onAddTodo} created={data.created} />
        </View>
      </View>

      {/** Counter Display */}
      <View style={styles.containerCount}>
        <Count title="Criadas" value={data.created} />
        <Count title="Concluídas" color="purple" value={data.completed} />
      </View>

      {/** ToDo  List */}
      <FlatList
        style={styles.todoList}
        data={data.list}
        keyExtractor={(item, index) => `${item.description}_${index}`}
        renderItem={({ item }) => (
          <TodoItem
            data={item}
            onCompleteTodo={onCompleteTodo}
            onDeleteTodo={onDeleteTodo}
          />
        )}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={hasDivider}>
            <EmptyList />
          </View>
        }
      />
    </View>
  );
}
