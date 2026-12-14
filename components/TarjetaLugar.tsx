import { Lugar } from "@/model/Lugar";
import { ImageBackground } from "expo-image";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export type TarjetaLugarProps = {
  lugar: Lugar;
};

export default function TarjetaLugar({ lugar }: TarjetaLugarProps) {
  return (
    <View style={styles.contenedor}>
      <ImageBackground
        source={{ uri: lugar.foto }}
        contentFit="cover"
        style={styles.imagen}
      >
        <View style={styles.columna}>
          <Text style={styles.titulo}>{lugar.nombre}</Text>
          <Text style={styles.subtitulo}>
            {lugar.ciudad}, {lugar.pais}
          </Text>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    width: "100%",
    height: 150,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#e8ebf0",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    marginBottom: 12,
  },
  imagen: {
    flex: 1,
    justifyContent: "flex-end",
  },
  columna: {
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: 10,
  },
  titulo: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 4,
    textTransform: "capitalize",
  },
  subtitulo: {
    color: "#d1d5db",
    fontSize: 14,
  },
});
