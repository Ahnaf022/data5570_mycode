import { View, Button } from "react-native";

type Props = {
  onLocal: () => void;
  onRedux: () => void;
};

export default function CounterButtons({ onLocal, onRedux }: Props) {
  return (
    <View style={{ gap: 10 }}>
      <Button title="INCREASE LOCAL" onPress={onLocal} />
      <Button title="INCREASE REDUX" onPress={onRedux} />
    </View>
  );
}