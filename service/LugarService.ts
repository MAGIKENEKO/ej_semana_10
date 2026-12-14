import { Lugar, LugarCompleto, Lugares } from "@/model/Lugar";
import * as LugarRepository from "@/repository/LugarRepository";

export async function cargarLugares(): Promise<Lugares> {
  return await LugarRepository.cargarLugares();
}

export async function crearLugar(
  nombre: string,
  pais: string,
  ciudad: string,
  foto: string,
  descripcion: string,
): Promise<Lugar> {
  if (nombre.trim() === "") {
    throw new Error("El nombre no puede dejarse vacío");
  }
  return await LugarRepository.crearLugar(
    nombre,
    pais,
    ciudad,
    foto,
    descripcion,
  );
}

export async function cargarLugarCompleto(id: string): Promise<LugarCompleto> {
  return await LugarRepository.cargarLugarCompleto(id);
}

export async function borrarLugar(id: string): Promise<void> {
  return await LugarRepository.borrarLugar(id);
}

export async function actualizarLugar(
  id: string,
  nombreN: string,
  paisN: string,
  ciudadN: string,
  urlN: string,
  descripcionN: string,
): Promise<LugarCompleto> {
  return await LugarRepository.actualizarLugar(
    id,
    nombreN,
    paisN,
    ciudadN,
    urlN,
    descripcionN,
  );
}
