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
  /** Nombre de quien deja la reseña (se guarda igual que `nombre`) */
  cliente_nombre?: string | null;
  nombre: string;
  /** Empresa o sitio web del cliente (opcional) */
  empresa?: string | null;
  calificacion: number;
  comentario: string;
  /** No se pide en la lectura pública (siempre true ahí) */
  visible?: boolean;
  created_at?: string;
};
