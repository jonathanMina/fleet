import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export function PromocionScreen() {
  return (
    <SafeAreaView>
      <View>
        <Text
          style={{
            color: "#fff",
          }}
        >
          Promo
        </Text>
      </View>
    </SafeAreaView>
  );
}
