import TarjetaLugar from "@/components/TarjetaLugar";
import { Lugares } from "@/model/Lugar";
import { cargarLugares } from "@/service/LugarService";
import { GlobalStyles } from "@/styles/GlobalStyles";
import { Link, router, useFocusEffect } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import { Alert, FlatList, Pressable, StyleSheet, View } from "react-native";
import { IconButton } from "react-native-paper";

export default function index() {
  const [listaLugares, setListaLugares] = useState<Lugares>([]);

  async function inicializarListaLugares() {
    try {
      const lista = await cargarLugares();
      setListaLugares(lista);
    } catch (error) {
      Alert.alert("Error", (error as Error).message);
    }
  }

  useEffect(() => {
    inicializarListaLugares();
  }, []);

  useFocusEffect(
    useCallback(() => {
      inicializarListaLugares();
    }, []),
  );
  return (
    <View style={GlobalStyles.contenedor}>
      <FlatList
        data={listaLugares}
        keyExtractor={(lugar) => lugar.id.toString()}
        renderItem={({ item }) => (
          <Link href={`/DetalleLugar/${item.id}`} asChild>
            <Pressable style={{ marginBottom: 12 }}>
              <TarjetaLugar lugar={item} />
            </Pressable>
          </Link>
        )}
      />
      <IconButton
        icon={"plus"}
        iconColor="white"
        containerColor="#2196F3"
        size={32}
        style={{
          backgroundColor: "#2196F3",
          bottom: 20,
          right: 20,
          position: "absolute",
        }}
        onPress={() => router.push("/EditorLugar")}
      />
    </View>
  );
}

const styles = StyleSheet.create({});
