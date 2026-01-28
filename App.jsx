import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer , DefaultTheme} from "@react-navigation/native";
import TabNavigation from "./navigation/TabNavigation";
import { SafeAreaView } from "react-native-safe-area-context";
const MyTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: "#EFF3F9"
  }
};

export default function App() {
  return (
    
      <NavigationContainer theme={MyTheme}>
        <StatusBar
        backgroundColor="#F8F9FA"
        barStyle = "dark-content"
        translucent = {true}
        />
        <TabNavigation/>
      </NavigationContainer>


  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
