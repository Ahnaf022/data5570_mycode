import { View, Text, TextInput, Button } from "react-native";
import { Link, router } from "expo-router";
import { useState } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../store/store";
import { addTask } from "../store/counterSlice";

export default function Details() {
  const [title, setTitle] = useState("");
  const dispatch = useDispatch<AppDispatch>();

  const handleAddTask = async () => {
    if (!title.trim()) return;

    await dispatch(addTask(title));
    setTitle("");
    router.push("/");
  };

  return (
    <View style={{ flex: 1, padding: 20, gap: 12 }}>
      <Text style={{ fontSize: 24, fontWeight: "700" }}>Add Task</Text>

      <TextInput
        placeholder="Enter a task"
        value={title}
        onChangeText={setTitle}
        style={{ borderWidth: 1, padding: 10 }}
      />

      <Button title="Add Task" onPress={handleAddTask} />

      <Link href="/">Back Home</Link>
    </View>
  );
}
