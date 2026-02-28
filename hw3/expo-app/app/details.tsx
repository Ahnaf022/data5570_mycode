import { View, Text } from "react-native";
import { Link } from "expo-router";
import { useSelector } from "react-redux";
import type { RootState } from "../store/store";

export default function Details() {
  const reduxCount = useSelector((state: RootState) => state.counter.value);

  return (
    <View style={{ padding: 20, gap: 12 }}>
      <Text style={{ fontSize: 22, fontWeight: "700" }}>Details</Text>
      <Text>Redux Count (shared): {reduxCount}</Text>

      <Link href="/">Back Home</Link>
    </View>
  );
}