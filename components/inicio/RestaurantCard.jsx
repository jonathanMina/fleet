import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import Entypo from "@expo/vector-icons/Entypo";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { COLORS } from "../../theme";
export const RestaurantCard = ({ restaurant }) => {
  return (
    <TouchableOpacity activeOpacity={0.8} style={styles.card}>
      {/* Imagen del Restaurante */}
      <View style={styles.imageContainer}>
        <Image
          source={{
            uri: restaurant.image,
          }}
          style={styles.image}
        />
        {restaurant.promo && (
          <View style={styles.promoBadge}>
            <Text style={styles.promoText}>{restaurant.promo}</Text>
          </View>
        )}
      </View>

      {/* Detalles */}
      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <Image
            source={{ uri: restaurant.logoRestaurant }}
            style={styles.logoRestaurant}
          />
        </View>
        <View style={styles.detail}>
          <Text style={styles.nameRestaurant}>{restaurant.name}</Text>
          <Text style={styles.minIcon}>
            {restaurant.deliveryTime}min{" "}
            <MaterialCommunityIcons name="bike-fast" size={24} color="black" />
          </Text>
        </View>
        <View style={styles.rating}>
          <Text style={{ fontWeight: "bold" }}>
            {restaurant.rating}

            <Entypo name="star" size={15} color="black" />
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  logoContainer: {
    width: 60,
    height: 60,
    borderRadius: 20,
    backgroundColor: "white",
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",

    // ESTO EVITA QUE EL FLEX PADRE LO ESTIRE:
    alignSelf: "center",

    // Aseguramos que el tamaño sea rígido
    minWidth: 60,
    minHeight: 60,

    borderWidth: 1,
    borderColor: "#eee",
  },
  logoRestaurant: {
    width: "100%",
    height: "100%",
    borderRadius: 10,
    resizeMode: "contain",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 15,
    marginVertical: 10,
    marginHorizontal: 15,
    width: 320,
    /*// Sombras para iOS
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    // Sombra para Android
    elevation: 5,
    overflow: "hidden",*/
  },
  imageContainer: {
    position: "relative",
    width: "100%",
    height: 160,
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
    borderRadius: 15,
  },
  promoBadge: {
    position: "absolute",
    top: 12,
    left: 12,
    backgroundColor: "#2ecc71",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 5,
  },
  promoText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
  },
  content: {
    padding: 12,
    flexDirection: "row",
    justifyContent: "flex-start",
    gap: "10",
    backgroundColor: COLORS.background,
  },
  nameRestaurant: {
    fontWeight: "bold",
    fontSize: 16,
  },
  rating: {
    position: "absolute",
    end: 0,
    top:14
  },
});
