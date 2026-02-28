import { View, Text } from "react-native";
import { useState } from "react";
import { Link } from "expo-router";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../store/store";
import { increment } from "../store/counterSlice";
import CounterButtons from "../components/CounterButtons";

export default function Home() {
  const [localCount, setLocalCount] = useState(0);

  const dispatch = useDispatch<AppDispatch>();
  const reduxCount = useSelector((state: RootState) => state.counter.value);

  return (
    <View style={{ padding: 20, gap: 12 }}>
      <Text style={{ fontSize: 22, fontWeight: "700" }}>Home</Text>

      <Text>Local Count: {localCount}</Text>
      <Text>Redux Count: {reduxCount}</Text>

      <CounterButtons
        onLocal={() => setLocalCount((c) => c + 1)}
        onRedux={() => dispatch(increment())}
      />

      <Link href="/details" style={{ marginTop: 12 }}>
        Go to Details Page
      </Link>
    </View>
  );
}