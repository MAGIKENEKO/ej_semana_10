import { Lugar, LugarCompleto, Lugares } from "@/model/Lugar";
import axios from "axios";
import { Platform } from "react-native";

const IP = Platform.OS === "android" ? "10.0.2.2" : "localhost";
const URL_API = `http://${IP}:3000`;

export async function cargarLugares(): Promise<Lugares> {
  const respuesta = await axios.get<Lugares>(`${URL_API}/lugares`);
  return respuesta.data;
}

export async function crearLugar(
  nombre: string,
  pais: string,
  ciudad: string,
  foto: string,
  descripcion: string,
): Promise<Lugar> {
  const respuesta = await axios.post<Lugar>(`${URL_API}/lugares`, {
    nombre,
    pais,
    ciudad,
    foto,
    descripcion,
  });
  return respuesta.data;
}

export async function cargarLugarCompleto(id: string): Promise<LugarCompleto> {
  const respuesta = await axios.get<LugarCompleto>(`${URL_API}/lugares/${id}`);
  return respuesta.data;
}

export async function borrarLugar(id: string): Promise<void> {
  await axios.delete(`${URL_API}/lugares/${id}`);
}

export async function actualizarLugar(
  id: string,
  nombreN: string,
  paisN: string,
  ciudadN: string,
  urlN: string,
  descripcionN: string,
): Promise<LugarCompleto> {
  const respuesta = await axios.put<LugarCompleto>(`${URL_API}/lugares/${id}`, {
    nombre: nombreN,
    pais: paisN,
    ciudad: ciudadN,
    foto: urlN,
    descripcion: descripcionN,
  });
  return respuesta.data;
}
