import { FlatList, ScrollView, Text, View } from "react-native";
import { SearchBar } from "../components/inicio/SearchBar";
import { SafeAreaView } from "react-native-safe-area-context";
import { Categories } from "../components/inicio/Categories";
import { RestaurantCard } from "../components/inicio/RestaurantCard";
import { RESTAURANTS } from "../src/constants/restaurantData";
import SectionHeader from "../components/inicio/SectionHeader";
export function InicioScreen() {
  return (
    <SafeAreaView>
      <ScrollView>
        <SearchBar />
        <Categories />

        <View>
          <SectionHeader title="Directo a tu mesa" />
        </View>

        <FlatList
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          data={RESTAURANTS}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <RestaurantCard restaurant={item} />}
        />

        <View>
          <SectionHeader title="Date un gusto sin gastar de más" />
        </View>
        <FlatList
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          data={RESTAURANTS}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <RestaurantCard restaurant={item} />}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
