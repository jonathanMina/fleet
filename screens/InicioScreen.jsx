import { Text, View } from "react-native";
import { SearchBar } from "../components/inicio/SearchBar";
import { SafeAreaView } from "react-native-safe-area-context";
import { Categories } from "../components/inicio/Categories";

export function InicioScreen() {
  return (
    <SafeAreaView>
      <SearchBar />
      <Categories />
    </SafeAreaView>
  );
}
