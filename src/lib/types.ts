export type Proyecto = {
  id: string;
  titulo: string;
  categoria: string | null;
  /** Giro del negocio del cliente (ej: "Asesoría inmobiliaria") */
  rubro?: string | null;
  descripcion: string | null;
  imagen_url: string | null;
  url_sitio: string | null;
  video_url: string | null;
  orden: number;
  created_at?: string;
  /** Calculado en el servidor: false si el sitio bloquea mostrarse en un iframe */
  embeddable?: boolean;
};

export type Resena = {
  id: string;
  nombre: string;
  calificacion: number;
  comentario: string;
  visible: boolean;
  created_at?: string;
};
