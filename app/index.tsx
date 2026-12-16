import TarjetaLugar from "@/components/TarjetaLugar";
import { Lugares } from "@/model/Lugar";
import { cargarLugares } from "@/service/LugarService";
import { GlobalStyles } from "@/styles/GlobalStyles";
import { Link, useFocusEffect, useRouter } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import { Alert, FlatList, Pressable, StyleSheet, View } from "react-native";
import { IconButton, Text } from "react-native-paper";

export default function index() {
  const [listaLugares, setListaLugares] = useState<Lugares>([]);
  const router = useRouter();

  function inicializarListaLugares() {
    cargarLugares()
      .then((lista) => setListaLugares(lista))
      .catch((error) => Alert.alert("Error", error.message));
  }

  useEffect(inicializarListaLugares, []);

  useFocusEffect(
    useCallback(() => {
      inicializarListaLugares();
    }, []),
  );
  return (
    <View style={GlobalStyles.contenedor}>
      <Text variant="titleLarge" style={GlobalStyles.titulo}>
        Lugares del Mundo
      </Text>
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
