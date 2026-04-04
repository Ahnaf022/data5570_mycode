import { View, Text, Button, FlatList } from "react-native";
import { Link } from "expo-router";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../store/store";
import { fetchTasks } from "../store/counterSlice";

export default function Home() {
  const dispatch = useDispatch<AppDispatch>();
  const tasks = useSelector((state: RootState) => state.counter.tasks);
  const loading = useSelector((state: RootState) => state.counter.loading);

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  return (
    <View style={{ flex: 1, padding: 20, gap: 12 }}>
      <Text style={{ fontSize: 24, fontWeight: "700" }}>Task List</Text>

      <Link href="/details" asChild>
        <Button title="Go to Add Task Page" onPress={() => {}} />
      </Link>

      {loading ? (
        <Text>Loading...</Text>
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={{ padding: 10, borderWidth: 1, marginTop: 10 }}>
              <Text>{item.title}</Text>
            </View>
          )}
          ListEmptyComponent={<Text>No tasks yet.</Text>}
        />
      )}
    </View>
  );
}
