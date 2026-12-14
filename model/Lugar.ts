export type Lugar = {
  id: string;
  nombre: string;
  pais: string;
  ciudad: string;
  foto: string;
};

export type LugarCompleto = Lugar & {
  descripcion: string;
};

export type Lugares = Array<Lugar>;
