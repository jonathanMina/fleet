import { View, TextInput, StyleSheet, TouchableOpacity } from "react-native";
import { Octicons } from "@expo/vector-icons";
import {COLORS} from "../../theme"

export const SearchBar = () => {
  return (
    <View style={styles.container}>
      {/* El buscador blanco */}
      <View style={styles.searchSection}>
        <Octicons name="search" size={20} color="#ADADB8" />
        <TextInput
          style={styles.input}
          placeholder="¿Qué se te antoja hoy?"
          placeholderTextColor="#ADADB8"
        />
      </View>

      {/* El botón naranja de filtros */}
      <TouchableOpacity style={styles.filterButton}>
        <Octicons name="sliders" size={20} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    marginVertical: 15,
  },
  searchSection: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    height: 55,
    paddingHorizontal: 15,
    elevation: 2, // Sombra para Android
  },
  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
  },
  filterButton: {
    backgroundColor: "#FF4C29" , // Tu naranja vibrante
    width: 55,
    height: 55,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
  },
});
