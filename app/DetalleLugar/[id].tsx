import { LugarCompleto } from "@/model/Lugar";
import { borrarLugar, cargarLugarCompleto } from "@/service/LugarService";
import { GlobalStyles } from "@/styles/GlobalStyles";
import { Image } from "expo-image";
import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import React, { useCallback, useState } from "react";
import { Alert, ScrollView, StyleSheet, View } from "react-native";
import { Button, IconButton, Text } from "react-native-paper";

type DetalleLugarParams = {
  id: string;
};

export default function DetalleLugar() {
  const router = useRouter();
  const [lugar, setLugar] = useState<LugarCompleto | undefined>(undefined);
  const { id } = useLocalSearchParams<DetalleLugarParams>();
  console.log(id);

  function inicializarLugarCompleto() {
    cargarLugarCompleto(id)
      .then((lugarCargado) => setLugar(lugarCargado))
      .catch((error) => Alert.alert("Error", error.message));
  }

  function botonBorrarPulsado() {
    Alert.alert(
      "Se va a borrar el lugar. ¿Desea continuar?",
      "El lugar eliminado no podrá ser recuperado",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Aceptar",
          onPress: () => {
            borrarLugar(id)
              .then(() => router.back())
              .catch((error) => Alert.alert("Error", error.message));
          },
        },
      ],
    );
  }

  function botonEditarPulsado() {
    const lugarSerializado = JSON.stringify(lugar);
    router.push({
      pathname: "/EditorLugar",
      params: { lugar: lugarSerializado },
    });
  }

  useFocusEffect(
    useCallback(() => {
      inicializarLugarCompleto();
    }, []),
  );

  return (
    <View style={GlobalStyles.contenedor}>
      {lugar !== undefined && (
        <ScrollView>
          <Text variant="titleLarge" style={GlobalStyles.titulo}>
            {lugar.nombre}
          </Text>
          <Image
            source={{ uri: lugar.foto }}
            contentFit="cover"
            style={GlobalStyles.imagen}
          />
          <Text variant="bodyMedium">{lugar.descripcion}</Text>
          <Button
            onPress={() => router.back()}
            mode="contained"
            style={styles.salir}
          >
            Salir
          </Button>
          <View style={styles.fila}>
            <IconButton
              icon="delete"
              iconColor="white"
              containerColor="#ef4444"
              size={32}
              onPress={botonBorrarPulsado}
            />
            <IconButton
              icon="pencil"
              iconColor="white"
              containerColor="#10b981"
              size={32}
              onPress={botonEditarPulsado}
            />
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  salir: {
    marginTop: 20,
  },
  fila: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 12,
  },
});
