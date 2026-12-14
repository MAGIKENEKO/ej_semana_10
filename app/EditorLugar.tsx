import { LugarCompleto } from "@/model/Lugar";
import { actualizarLugar, crearLugar } from "@/service/LugarService";
import { GlobalStyles } from "@/styles/GlobalStyles";
import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Alert, ScrollView, StyleSheet, View } from "react-native";
import { Button, Text, TextInput } from "react-native-paper";

type EditorLugarProps = {
  lugar?: string;
};

export default function EditorLugar() {
  const router = useRouter();
  const [nombre, setNombre] = useState("");
  const [pais, setPais] = useState("");
  const [ciudad, SetCiudad] = useState("");
  const [urlFoto, setUrlFoto] = useState("");
  const [descripccion, setDescripccion] = useState("");
  const [lugarEditado, setLugarEditado] = useState<LugarCompleto | undefined>(
    undefined,
  );

  const { lugar } = useLocalSearchParams<EditorLugarProps>();
  console.log(lugar);

  function botonAceptarPulsado() {
    if (lugarEditado === undefined) {
      crearLugar(nombre, pais, ciudad, urlFoto, descripccion)
        .then(() => router.back())
        .catch((error) => Alert.alert("Error", error.message));
    } else {
      actualizarLugar(
        lugarEditado.id,
        nombre,
        pais,
        ciudad,
        urlFoto,
        descripccion,
      )
        .then(() => router.back())
        .catch((error) => Alert.alert("Error", error.message));
    }
  }

  function inicializarLugarEditado() {
    if (lugar === undefined) {
      return;
    }
    const lugarRecuperado: LugarCompleto = JSON.parse(lugar);
    setLugarEditado(lugarRecuperado);
    setNombre(lugarRecuperado.nombre);
    setPais(lugarRecuperado.pais);
    SetCiudad(lugarRecuperado.ciudad);
    setUrlFoto(lugarRecuperado.foto);
    setDescripccion(lugarRecuperado.descripcion);
  }

  useEffect(() => {
    inicializarLugarEditado();
  }, []);

  return (
    <View style={GlobalStyles.contenedor}>
      <ScrollView>
        <Text variant="titleLarge" style={GlobalStyles.titulo}>
          {lugarEditado === undefined ? "Nuevo lugar" : "Editar lugar"}
        </Text>
        <Image
          source={
            urlFoto === ""
              ? require("../assets/sin_imagen.png")
              : { uri: urlFoto }
          }
          style={GlobalStyles.imagen}
        />
        <View style={styles.formulario}>
          <TextInput
            mode="outlined"
            label="Nombre"
            value={nombre}
            onChangeText={setNombre}
          />
          <TextInput
            mode="outlined"
            label="País"
            value={pais}
            onChangeText={setPais}
          />
          <TextInput
            mode="outlined"
            label="Ciudad"
            value={ciudad}
            onChangeText={SetCiudad}
          />
          <TextInput
            mode="outlined"
            label="URL de la foto"
            value={urlFoto}
            onChangeText={setUrlFoto}
          />
          <TextInput
            mode="outlined"
            label="Descripción"
            value={descripccion}
            onChangeText={setDescripccion}
            multiline={true}
            style={styles.descripcion}
          />
        </View>
        <Button mode="contained" onPress={botonAceptarPulsado}>
          Aceptar
        </Button>
        <Button
          mode="contained"
          onPress={() => {
            router.back();
          }}
        >
          Cancelar
        </Button>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  formulario: {
    gap: 12,
  },
  descripcion: {
    minHeight: 120,
  },
});
