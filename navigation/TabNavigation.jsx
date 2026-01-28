import { View, Text, Settings } from "react-native";
import { COLORS } from "../theme";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { PromocionScreen } from "../screens/PromocionScreen";
import { ConfiguracionScreen } from "../screens/ConfiguracionScreen";
import { InicioScreen } from "../screens/InicioScreen";
import { Octicons } from "@expo/vector-icons";
import { FontAwesome6 } from "@expo/vector-icons";
import { Ionicons } from "@expo/vector-icons";

const Tab = createBottomTabNavigator();

const TabNavigation = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarInactiveTintColor: "#808283",
        tabBarActiveTintColor: COLORS.BlueIcon,
        tabBarStyle: {
          backgroundColor: "#FEFFFF",
          elevation: 0, // Android
          borderTopWidth: 0, // iOS
          borderTopWidth: 0.5,
          borderColor: "#ADADB8",
        },
      }}
    >
      <Tab.Screen
        name="Inicio"
        component={InicioScreen}
        options={{
          tabBarLabel: ({ focused }) => (
            <Text
              style={{
                fontSize: 12,
                fontWeight: focused ? "bold" : "normal",
                color: focused ? COLORS.BlueIcon : "#808283",
              }}
            >
              Inicio
            </Text>
          ),
          tabBarIcon: ({ focused, color, size }) => (
            <Octicons
              name={focused ? "home-fill" : "home"}
              size={size}
              color={color}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Promociones"
        component={PromocionScreen}
        options={{
          tabBarLabel: ({ focused }) => (
            <Text
              style={{
                fontSize: 12,
                fontWeight: focused ? "bold" : "normal",
                color: focused ?COLORS.BlueIcon: "#808283",
              }}
            >
              Promo
            </Text>
          ),

          tabBarIcon: ({ focused, color, size }) => (
            <FontAwesome6
              name={focused ? "percent" : "percentage"}
              size={size}
              color={color}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Mis pedidos"
        component={ConfiguracionScreen}
        options={{
          tabBarLabel: ({ focused }) => (
            <Text
              style={{
                fontSize: 12,
                fontWeight: focused ? "bold" : "normal",
                color: focused ? COLORS.BlueIcon: "#808283",
              }}
            >
              Mis pedidos
            </Text>
          ),

          tabBarIcon: ({ focused, color, size }) => (
            <Octicons
              name={focused ? "checklist" : "checklist"}
              size={size}
              color={color}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Configuración"
        component={ConfiguracionScreen}
        options={{
          tabBarLabel: ({ focused }) => (
            <Text
              style={{
                fontSize: 12,
                fontWeight: focused ? "bold" : "normal",
                color: focused ? "#4A94C5" : "#808283",
              }}
            >
              Ajustes
            </Text>
          ),

          tabBarIcon: ({ focused, color, size }) => (
            <Ionicons
              name={focused ? "settings" : "settings-outline"}
              size={size}
              color={color}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default TabNavigation;
