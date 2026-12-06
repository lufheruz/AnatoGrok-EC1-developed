// AnatoGrok - Banco de preguntas extraídas del Google Drive
// Generado automáticamente desde los nombres de archivo del Drive.
// Nomenclatura: TEMA_P{num}_{letra}_{color?}_{tipo}_{letra}_{respuesta}.png

export type Topic = "HOMBRO_Y_AXILA" | "BRAZO" | "ANTEBRAZO";

export interface PlatePoint {
  letter: string;       // a, b, a1, a2, b1, b2
  color?: string;       // Rojo, Azul, Celeste, etc.
  tipo: string;         // Nombre, Identifica, Insercion, Origen, etc.
  questionText: string; // Texto de pregunta legible
  answer: string;       // Respuesta correcta
}

export interface Plate {
  id: string;
  topic: Topic;
  num: number;
  filename: string;
  imagePath: string;
  points: PlatePoint[];
}

export const TOPIC_META: Record<
  Topic,
  { label: string; short: string; color: string; description: string }
> = {
  HOMBRO_Y_AXILA: {
    label: "Hombro y Axila",
    short: "Hombro",
    color: "#22d3ee",
    description: "Músculos escapulares, paredes axilares, plexo braquial y arteria axilar.",
  },
  BRAZO: {
    label: "Brazo",
    short: "Brazo",
    color: "#2dd4bf",
    description: "Compartimento anterior y posterior del brazo, nervios y arteria braquial.",
  },
  ANTEBRAZO: {
    label: "Antebrazo",
    short: "Antebrazo",
    color: "#5eead4",
    description: "Compartimentos flexor y extensor, pronadores y nervios del antebrazo.",
  },
};

export const PLATES: Plate[] = [
  {
    id: "ANTEBRAZO_P01_a_AZUL_Nombre_b_CELESTE_Nombre_a_Nervio_mediano_b_Musculo_pronador_redondo.png",
    topic: "ANTEBRAZO",
    num: 1,
    filename: "ANTEBRAZO_P01_a_AZUL_Nombre_b_CELESTE_Nombre_a_Nervio_mediano_b_Musculo_pronador_redondo.png",
    imagePath: "/images/anato/opt/ANTEBRAZO_P01_a_AZUL_Nombre_b_CELESTE_Nombre_a_Nervio_mediano_b_Musculo_pronador_redondo.webp",
    points: [
      {
        letter: "a",
        color: "Azul",
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Nervio mediano",
      },
      {
        letter: "b",
        color: "Celeste",
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Musculo pronador redondo",
      },
    ],
  },
  {
    id: "ANTEBRAZO_P02_a_Rojo_Nombre_b_CELESTE_Nombre_a_Vena_mediana_antebraquial_b_Vena_Cefálica_accesoria.png",
    topic: "ANTEBRAZO",
    num: 2,
    filename: "ANTEBRAZO_P02_a_Rojo_Nombre_b_CELESTE_Nombre_a_Vena_mediana_antebraquial_b_Vena_Cefálica_accesoria.png",
    imagePath: "/images/anato/opt/ANTEBRAZO_P02_a_Rojo_Nombre_b_CELESTE_Nombre_a_Vena_mediana_antebraquial_b_Vena_Cefálica_accesoria.webp",
    points: [
      {
        letter: "a",
        color: "Rojo",
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Vena mediana antebraquial",
      },
      {
        letter: "b",
        color: "Celeste",
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Vena Cefálica accesoria",
      },
    ],
  },
  {
    id: "ANTEBRAZO_P03_a_Identifica_a_Arteria_cubital.png",
    topic: "ANTEBRAZO",
    num: 3,
    filename: "ANTEBRAZO_P03_a_Identifica_a_Arteria_cubital.png",
    imagePath: "/images/anato/opt/ANTEBRAZO_P03_a_Identifica_a_Arteria_cubital.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Identifica",
        questionText: "Identifica:",
        answer: "Arteria cubital",
      },
    ],
  },
  {
    id: "ANTEBRAZO_P04_a_Identifica_a_Musculo_Flexor_largo_del_pulgar.png",
    topic: "ANTEBRAZO",
    num: 4,
    filename: "ANTEBRAZO_P04_a_Identifica_a_Musculo_Flexor_largo_del_pulgar.png",
    imagePath: "/images/anato/opt/ANTEBRAZO_P04_a_Identifica_a_Musculo_Flexor_largo_del_pulgar.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Identifica",
        questionText: "Identifica:",
        answer: "Musculo Flexor largo del pulgar",
      },
    ],
  },
  {
    id: "ANTEBRAZO_P05_a_Identifica_a_Epicondilo_Lateral_del_humero.png",
    topic: "ANTEBRAZO",
    num: 5,
    filename: "ANTEBRAZO_P05_a_Identifica_a_Epicondilo_Lateral_del_humero.png",
    imagePath: "/images/anato/opt/ANTEBRAZO_P05_a_Identifica_a_Epicondilo_Lateral_del_humero.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Identifica",
        questionText: "Identifica:",
        answer: "Epicondilo Lateral del humero",
      },
    ],
  },
  {
    id: "ANTEBRAZO_P06_a_Identifica_a_Tuberosidad_del_radio.png",
    topic: "ANTEBRAZO",
    num: 6,
    filename: "ANTEBRAZO_P06_a_Identifica_a_Tuberosidad_del_radio.png",
    imagePath: "/images/anato/opt/ANTEBRAZO_P06_a_Identifica_a_Tuberosidad_del_radio.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Identifica",
        questionText: "Identifica:",
        answer: "Tuberosidad del radio",
      },
    ],
  },
  {
    id: "ANTEBRAZO_P07_a_Nombre_a_Arteria_Braquial.png",
    topic: "ANTEBRAZO",
    num: 7,
    filename: "ANTEBRAZO_P07_a_Nombre_a_Arteria_Braquial.png",
    imagePath: "/images/anato/opt/ANTEBRAZO_P07_a_Nombre_a_Arteria_Braquial.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Arteria Braquial",
      },
    ],
  },
  {
    id: "ANTEBRAZO_P08_a_Verde_Nombre_b_Azul_Nombre_a_Musculo_flexor_Radial_del_carpo_b_Radio.png",
    topic: "ANTEBRAZO",
    num: 8,
    filename: "ANTEBRAZO_P08_a_Verde_Nombre_b_Azul_Nombre_a_Musculo_flexor_Radial_del_carpo_b_Radio.png",
    imagePath: "/images/anato/opt/ANTEBRAZO_P08_a_Verde_Nombre_b_Azul_Nombre_a_Musculo_flexor_Radial_del_carpo_b_Radio.webp",
    points: [
      {
        letter: "a",
        color: "Verde",
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Musculo flexor Radial del carpo",
      },
      {
        letter: "b",
        color: "Azul",
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Radio",
      },
    ],
  },
  {
    id: "ANTEBRAZO_P09_a_Rojo_Nombre_b_Celeste_Nombre_a_Vena_mediana_del_codo_b_Musculo_extensor_radial_largo_del_carpo.png",
    topic: "ANTEBRAZO",
    num: 9,
    filename: "ANTEBRAZO_P09_a_Rojo_Nombre_b_Celeste_Nombre_a_Vena_mediana_del_codo_b_Musculo_extensor_radial_largo_del_carpo.png",
    imagePath: "/images/anato/opt/ANTEBRAZO_P09_a_Rojo_Nombre_b_Celeste_Nombre_a_Vena_mediana_del_codo_b_Musculo_extensor_radial_largo_del_carpo.webp",
    points: [
      {
        letter: "a",
        color: "Rojo",
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Vena mediana del codo",
      },
      {
        letter: "b",
        color: "Celeste",
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Musculo extensor radial largo del carpo",
      },
    ],
  },
  {
    id: "ANTEBRAZO_P10_a_Rojo_Nombre_b_Celeste_Nombre_a_Musculo_flexor_cubital_del_carpo_b_Musculo_extensor_cubital_del_carpo.png",
    topic: "ANTEBRAZO",
    num: 10,
    filename: "ANTEBRAZO_P10_a_Rojo_Nombre_b_Celeste_Nombre_a_Musculo_flexor_cubital_del_carpo_b_Musculo_extensor_cubital_del_carpo.png",
    imagePath: "/images/anato/opt/ANTEBRAZO_P10_a_Rojo_Nombre_b_Celeste_Nombre_a_Musculo_flexor_cubital_del_carpo_b_Musculo_extensor_cubital_del_carpo.webp",
    points: [
      {
        letter: "a",
        color: "Rojo",
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Musculo flexor cubital del carpo",
      },
      {
        letter: "b",
        color: "Celeste",
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Musculo extensor cubital del carpo",
      },
    ],
  },
  {
    id: "ANTEBRAZO_P11_a_Insercion_a_Musculo_braquial.png",
    topic: "ANTEBRAZO",
    num: 11,
    filename: "ANTEBRAZO_P11_a_Insercion_a_Musculo_braquial.png",
    imagePath: "/images/anato/opt/ANTEBRAZO_P11_a_Insercion_a_Musculo_braquial.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Insercion",
        questionText: "Inserción:",
        answer: "Musculo braquial",
      },
    ],
  },
  {
    id: "ANTEBRAZO_P12_a_Nombre_de_la_estructura_a_Cabeza_del_radio.png",
    topic: "ANTEBRAZO",
    num: 12,
    filename: "ANTEBRAZO_P12_a_Nombre_de_la_estructura_a_Cabeza_del_radio.png",
    imagePath: "/images/anato/opt/ANTEBRAZO_P12_a_Nombre_de_la_estructura_a_Cabeza_del_radio.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Nombre de la estructura",
        questionText: "Nombre de la estructura:",
        answer: "Cabeza del radio",
      },
    ],
  },
  {
    id: "ANTEBRAZO_P13_a_Nombre_a_Olecranon.png",
    topic: "ANTEBRAZO",
    num: 13,
    filename: "ANTEBRAZO_P13_a_Nombre_a_Olecranon.png",
    imagePath: "/images/anato/opt/ANTEBRAZO_P13_a_Nombre_a_Olecranon.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Olecranon",
      },
    ],
  },
  {
    id: "ANTEBRAZO_P14_a_Insercion_a_Musculo_Braquiorradial.png",
    topic: "ANTEBRAZO",
    num: 14,
    filename: "ANTEBRAZO_P14_a_Insercion_a_Musculo_Braquiorradial.png",
    imagePath: "/images/anato/opt/ANTEBRAZO_P14_a_Insercion_a_Musculo_Braquiorradial.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Insercion",
        questionText: "Inserción:",
        answer: "Musculo Braquiorradial",
      },
    ],
  },
  {
    id: "ANTEBRAZO_P15_a_Identifica_a_Apófisis_estiloides_del_cúbito.png",
    topic: "ANTEBRAZO",
    num: 15,
    filename: "ANTEBRAZO_P15_a_Identifica_a_Apófisis_estiloides_del_cúbito.png",
    imagePath: "/images/anato/opt/ANTEBRAZO_P15_a_Identifica_a_Apófisis_estiloides_del_cúbito.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Identifica",
        questionText: "Identifica:",
        answer: "Apófisis estiloides del cúbito",
      },
    ],
  },
  {
    id: "BRAZO_P01_a_Fucsia_Nombre_b_b1_Celeste_Nombre_b2_Celeste_Inervacion_a_Musculo_Pectoral_mayor_b_b1_Cabeza_larga_del_musculo_biceps_braquial_b2_Nervio_musculocutaneo.png",
    topic: "BRAZO",
    num: 1,
    filename: "BRAZO_P01_a_Fucsia_Nombre_b_b1_Celeste_Nombre_b2_Celeste_Inervacion_a_Musculo_Pectoral_mayor_b_b1_Cabeza_larga_del_musculo_biceps_braquial_b2_Nervio_musculocutaneo.png",
    imagePath: "/images/anato/opt/BRAZO_P01_a_Fucsia_Nombre_b_b1_Celeste_Nombre_b2_Celeste_Inervacion_a_Musculo_Pectoral_mayor_b_b1_Cabeza_larga_del_musculo_biceps_braquial_b2_Nervio_musculocutaneo.webp",
    points: [
      {
        letter: "a",
        color: "Fucsia",
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Musculo Pectoral mayor",
      },
      {
        letter: "b1",
        color: "Celeste",
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Cabeza larga del musculo biceps braquial",
      },
      {
        letter: "b2",
        color: "Celeste",
        tipo: "Inervacion",
        questionText: "Inervación:",
        answer: "Nervio musculocutaneo",
      },
    ],
  },
  {
    id: "BRAZO_P02_a_a1_Rosado_Nombre_a2_Celeste_Funcion_b_Azul_Nombre_a_a1_Porcion_espinal_del_musculo_Deltoides_a2_Abduce_el_brazo_a_nivel_del_hombro_b_Cabeza_larga_del_musculo_triceps_braquial.png",
    topic: "BRAZO",
    num: 2,
    filename: "BRAZO_P02_a_a1_Rosado_Nombre_a2_Celeste_Funcion_b_Azul_Nombre_a_a1_Porcion_espinal_del_musculo_Deltoides_a2_Abduce_el_brazo_a_nivel_del_hombro_b_Cabeza_larga_del_musculo_triceps_braquial.png",
    imagePath: "/images/anato/opt/BRAZO_P02_a_a1_Rosado_Nombre_a2_Celeste_Funcion_b_Azul_Nombre_a_a1_Porcion_espinal_del_musculo_Deltoides_a2_Abduce_el_brazo_a_nivel_del_hombro_b_Cabeza_larga_del_musculo_triceps_braquial.webp",
    points: [
      {
        letter: "a1",
        color: "Rosado",
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Porcion espinal del musculo Deltoides",
      },
      {
        letter: "a2",
        color: "Rosado",
        tipo: "Funcion",
        questionText: "Función:",
        answer: "Abduce el brazo a nivel del hombro",
      },
      {
        letter: "b",
        color: "Azul",
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Cabeza larga del musculo triceps braquial",
      },
    ],
  },
  {
    id: "BRAZO_P03_a_Nombre_a_Surco_del_nervio_cubital.png",
    topic: "BRAZO",
    num: 3,
    filename: "BRAZO_P03_a_Nombre_a_Surco_del_nervio_cubital.png",
    imagePath: "/images/anato/opt/BRAZO_P03_a_Nombre_a_Surco_del_nervio_cubital.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Surco del nervio cubital",
      },
    ],
  },
  {
    id: "BRAZO_P04_a_Nombre_de_la_estructura_a_Fosa_Radial.png",
    topic: "BRAZO",
    num: 4,
    filename: "BRAZO_P04_a_Nombre_de_la_estructura_a_Fosa_Radial.png",
    imagePath: "/images/anato/opt/BRAZO_P04_a_Nombre_de_la_estructura_a_Fosa_Radial.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Nombre de la estructura",
        questionText: "Nombre de la estructura:",
        answer: "Fosa Radial",
      },
    ],
  },
  {
    id: "BRAZO_P05_a_Verde_Nombre_b_Verde_Donde_se_inserta_a_Musculo_Supraespinoso_b_Tuberculo_mayor_del_humero.png",
    topic: "BRAZO",
    num: 5,
    filename: "BRAZO_P05_a_Verde_Nombre_b_Verde_Donde_se_inserta_a_Musculo_Supraespinoso_b_Tuberculo_mayor_del_humero.png",
    imagePath: "/images/anato/opt/BRAZO_P05_a_Verde_Nombre_b_Verde_Donde_se_inserta_a_Musculo_Supraespinoso_b_Tuberculo_mayor_del_humero.webp",
    points: [
      {
        letter: "a",
        color: "Verde",
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Musculo Supraespinoso",
      },
      {
        letter: "b",
        color: "Verde",
        tipo: "Donde se inserta",
        questionText: "¿Dónde se inserta?:",
        answer: "Tuberculo mayor del humero",
      },
    ],
  },
  {
    id: "BRAZO_P06_a_Rosado_Nombre_b_Rosado_Origen_a_Nervio_cubital_b_Fasciculo_medial_del_plexo_braquial_C7_T1.png",
    topic: "BRAZO",
    num: 6,
    filename: "BRAZO_P06_a_Rosado_Nombre_b_Rosado_Origen_a_Nervio_cubital_b_Fasciculo_medial_del_plexo_braquial_C7_T1.png",
    imagePath: "/images/anato/opt/BRAZO_P06_a_Rosado_Nombre_b_Rosado_Origen_a_Nervio_cubital_b_Fasciculo_medial_del_plexo_braquial_C7_T1.webp",
    points: [
      {
        letter: "a",
        color: "Rosado",
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Nervio cubital",
      },
      {
        letter: "b",
        color: "Rosado",
        tipo: "Origen",
        questionText: "Origen:",
        answer: "Fasciculo medial del plexo braquial C7 T1",
      },
    ],
  },
  {
    id: "BRAZO_P07_a_Nombre_a_Cabeza_larga_del_musculo_biceps_braquial.png",
    topic: "BRAZO",
    num: 7,
    filename: "BRAZO_P07_a_Nombre_a_Cabeza_larga_del_musculo_biceps_braquial.png",
    imagePath: "/images/anato/opt/BRAZO_P07_a_Nombre_a_Cabeza_larga_del_musculo_biceps_braquial.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Cabeza larga del musculo biceps braquial",
      },
    ],
  },
  {
    id: "BRAZO_P08_a_Nombre_a_Cabeza_corta_del_musculo_biceps_braquial.png",
    topic: "BRAZO",
    num: 8,
    filename: "BRAZO_P08_a_Nombre_a_Cabeza_corta_del_musculo_biceps_braquial.png",
    imagePath: "/images/anato/opt/BRAZO_P08_a_Nombre_a_Cabeza_corta_del_musculo_biceps_braquial.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Cabeza corta del musculo biceps braquial",
      },
    ],
  },
  {
    id: "BRAZO_P09_a_Nombre_b_Quien_se_inserta_ahi_a_Olecranon_b_Tendon_del_triceps_braquial.png",
    topic: "BRAZO",
    num: 9,
    filename: "BRAZO_P09_a_Nombre_b_Quien_se_inserta_ahi_a_Olecranon_b_Tendon_del_triceps_braquial.png",
    imagePath: "/images/anato/opt/BRAZO_P09_a_Nombre_b_Quien_se_inserta_ahi_a_Olecranon_b_Tendon_del_triceps_braquial.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Olecranon",
      },
      {
        letter: "b",
        color: undefined,
        tipo: "Quien se inserta ahi",
        questionText: "¿Quién se inserta ahí?:",
        answer: "Tendon del triceps braquial",
      },
    ],
  },
  {
    id: "BRAZO_P10_a_Nombre_b_Funcion_de_los_musculos_que_se_origina_ahi_a_Epicondilo_Lateral_del_humero_b_Extension_de_la_mano.png",
    topic: "BRAZO",
    num: 10,
    filename: "BRAZO_P10_a_Nombre_b_Funcion_de_los_musculos_que_se_origina_ahi_a_Epicondilo_Lateral_del_humero_b_Extension_de_la_mano.png",
    imagePath: "/images/anato/opt/BRAZO_P10_a_Nombre_b_Funcion_de_los_musculos_que_se_origina_ahi_a_Epicondilo_Lateral_del_humero_b_Extension_de_la_mano.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Epicondilo Lateral del humero",
      },
      {
        letter: "b",
        color: undefined,
        tipo: "Funcion de los musculos que se origina ahi",
        questionText: "Función de los músculos que se origina ahí:",
        answer: "Extension de la mano",
      },
    ],
  },
  {
    id: "BRAZO_P11_a_Nombre_b_Donde_drena_a_Vena_Cefálica_b_Vena_Axilar.png",
    topic: "BRAZO",
    num: 11,
    filename: "BRAZO_P11_a_Nombre_b_Donde_drena_a_Vena_Cefálica_b_Vena_Axilar.png",
    imagePath: "/images/anato/opt/BRAZO_P11_a_Nombre_b_Donde_drena_a_Vena_Cefálica_b_Vena_Axilar.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Vena Cefálica",
      },
      {
        letter: "b",
        color: undefined,
        tipo: "Donde drena",
        questionText: "¿Dónde drena?:",
        answer: "Vena Axilar",
      },
    ],
  },
  {
    id: "BRAZO_P12_a_Nombre_b_Insercion_a_Musculo_Braquial_b_Apofisis_coronoides_y_tuberosidad_del_cubito.png",
    topic: "BRAZO",
    num: 12,
    filename: "BRAZO_P12_a_Nombre_b_Insercion_a_Musculo_Braquial_b_Apofisis_coronoides_y_tuberosidad_del_cubito.png",
    imagePath: "/images/anato/opt/BRAZO_P12_a_Nombre_b_Insercion_a_Musculo_Braquial_b_Apofisis_coronoides_y_tuberosidad_del_cubito.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Musculo Braquial",
      },
      {
        letter: "b",
        color: undefined,
        tipo: "Insercion",
        questionText: "Inserción:",
        answer: "Apofisis coronoides y tuberosidad del cubito",
      },
    ],
  },
  {
    id: "BRAZO_P13_a_Nombre_b_Insercion_a_Musculo_Redondo_mayor_b_Cresta_del_Tuberculo_mayor_del_humero.png",
    topic: "BRAZO",
    num: 13,
    filename: "BRAZO_P13_a_Nombre_b_Insercion_a_Musculo_Redondo_mayor_b_Cresta_del_Tuberculo_mayor_del_humero.png",
    imagePath: "/images/anato/opt/BRAZO_P13_a_Nombre_b_Insercion_a_Musculo_Redondo_mayor_b_Cresta_del_Tuberculo_mayor_del_humero.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Musculo Redondo mayor",
      },
      {
        letter: "b",
        color: undefined,
        tipo: "Insercion",
        questionText: "Inserción:",
        answer: "Cresta del Tuberculo mayor del humero",
      },
    ],
  },
  {
    id: "BRAZO_P14_a_Nombre_b_Origen_a_Arteria_circunfleja_humeral_anterior_b_Arteria_Axilar.png",
    topic: "BRAZO",
    num: 14,
    filename: "BRAZO_P14_a_Nombre_b_Origen_a_Arteria_circunfleja_humeral_anterior_b_Arteria_Axilar.png",
    imagePath: "/images/anato/opt/BRAZO_P14_a_Nombre_b_Origen_a_Arteria_circunfleja_humeral_anterior_b_Arteria_Axilar.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Arteria circunfleja humeral anterior",
      },
      {
        letter: "b",
        color: undefined,
        tipo: "Origen",
        questionText: "Origen:",
        answer: "Arteria Axilar",
      },
    ],
  },
  {
    id: "BRAZO_P15_a_Nombre_b_Donde_drena_a_Vena_Basilica_b_Vena_Axilar.png",
    topic: "BRAZO",
    num: 15,
    filename: "BRAZO_P15_a_Nombre_b_Donde_drena_a_Vena_Basilica_b_Vena_Axilar.png",
    imagePath: "/images/anato/opt/BRAZO_P15_a_Nombre_b_Donde_drena_a_Vena_Basilica_b_Vena_Axilar.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Vena Basilica",
      },
      {
        letter: "b",
        color: undefined,
        tipo: "Donde drena",
        questionText: "¿Dónde drena?:",
        answer: "Vena Axilar",
      },
    ],
  },
  {
    id: "HOMBRO_Y_AXILA_P01_a_Nombre_b_Funcion_a_Musculo_supraespinoso_b_Abduccion_del_brazo.png",
    topic: "HOMBRO_Y_AXILA",
    num: 1,
    filename: "HOMBRO_Y_AXILA_P01_a_Nombre_b_Funcion_a_Musculo_supraespinoso_b_Abduccion_del_brazo.png",
    imagePath: "/images/anato/opt/HOMBRO_Y_AXILA_P01_a_Nombre_b_Funcion_a_Musculo_supraespinoso_b_Abduccion_del_brazo.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Musculo supraespinoso",
      },
      {
        letter: "b",
        color: undefined,
        tipo: "Funcion",
        questionText: "Función:",
        answer: "Abduccion del brazo",
      },
    ],
  },
  {
    id: "HOMBRO_Y_AXILA_P02_a_Nombre_b_Inervacion_a_Cabeza_larga_del_musculo_triceps_braquial_b.png",
    topic: "HOMBRO_Y_AXILA",
    num: 2,
    filename: "HOMBRO_Y_AXILA_P02_a_Nombre_b_Inervacion_a_Cabeza_larga_del_musculo_triceps_braquial_b.png",
    imagePath: "/images/anato/opt/HOMBRO_Y_AXILA_P02_a_Nombre_b_Inervacion_a_Cabeza_larga_del_musculo_triceps_braquial_b.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Cabeza larga del musculo triceps braquial",
      },
    ],
  },
  {
    id: "HOMBRO_Y_AXILA_P03_a_Identifica_a_Tronco_superior_del_plexo_braquial.png",
    topic: "HOMBRO_Y_AXILA",
    num: 3,
    filename: "HOMBRO_Y_AXILA_P03_a_Identifica_a_Tronco_superior_del_plexo_braquial.png",
    imagePath: "/images/anato/opt/HOMBRO_Y_AXILA_P03_a_Identifica_a_Tronco_superior_del_plexo_braquial.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Identifica",
        questionText: "Identifica:",
        answer: "Tronco superior del plexo braquial",
      },
    ],
  },
  {
    id: "HOMBRO_Y_AXILA_P04_a_Identifica_a_Apofisis_coracoides_de_la_escapula.jpg",
    topic: "HOMBRO_Y_AXILA",
    num: 4,
    filename: "HOMBRO_Y_AXILA_P04_a_Identifica_a_Apofisis_coracoides_de_la_escapula.jpg",
    imagePath: "/images/anato/opt/HOMBRO_Y_AXILA_P04_a_Identifica_a_Apofisis_coracoides_de_la_escapula.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Identifica",
        questionText: "Identifica:",
        answer: "Apofisis coracoides de la escapula",
      },
    ],
  },
  {
    id: "HOMBRO_Y_AXILA_P05_a_Nombre_b_Origen_a_Cabeza_larga_del_musculo_biceps_braquial_b_Tuberculo_supraglenoideo_de_la_escapula.png",
    topic: "HOMBRO_Y_AXILA",
    num: 5,
    filename: "HOMBRO_Y_AXILA_P05_a_Nombre_b_Origen_a_Cabeza_larga_del_musculo_biceps_braquial_b_Tuberculo_supraglenoideo_de_la_escapula.png",
    imagePath: "/images/anato/opt/HOMBRO_Y_AXILA_P05_a_Nombre_b_Origen_a_Cabeza_larga_del_musculo_biceps_braquial_b_Tuberculo_supraglenoideo_de_la_escapula.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Cabeza larga del musculo biceps braquial",
      },
      {
        letter: "b",
        color: undefined,
        tipo: "Origen",
        questionText: "Origen:",
        answer: "Tuberculo supraglenoideo de la escapula",
      },
    ],
  },
  {
    id: "HOMBRO_Y_AXILA_P06_a_Nombre_b_Donde_desemboca_a_Vena_cefálica_b_Vena_Axilar.png",
    topic: "HOMBRO_Y_AXILA",
    num: 6,
    filename: "HOMBRO_Y_AXILA_P06_a_Nombre_b_Donde_desemboca_a_Vena_cefálica_b_Vena_Axilar.png",
    imagePath: "/images/anato/opt/HOMBRO_Y_AXILA_P06_a_Nombre_b_Donde_desemboca_a_Vena_cefálica_b_Vena_Axilar.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Vena cefálica",
      },
      {
        letter: "b",
        color: undefined,
        tipo: "Donde desemboca",
        questionText: "¿Dónde desemboca?:",
        answer: "Vena Axilar",
      },
    ],
  },
  {
    id: "HOMBRO_Y_AXILA_P07_a_Nombre_ESPECIFIQUE_b_Inervacion_a_Porcion_espinal_del_musculo_deltoides_b_Nervio_Axilar.png",
    topic: "HOMBRO_Y_AXILA",
    num: 7,
    filename: "HOMBRO_Y_AXILA_P07_a_Nombre_ESPECIFIQUE_b_Inervacion_a_Porcion_espinal_del_musculo_deltoides_b_Nervio_Axilar.png",
    imagePath: "/images/anato/opt/HOMBRO_Y_AXILA_P07_a_Nombre_ESPECIFIQUE_b_Inervacion_a_Porcion_espinal_del_musculo_deltoides_b_Nervio_Axilar.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Nombre ESPECIFIQUE",
        questionText: "Nombre:",
        answer: "Porcion espinal del musculo deltoides",
      },
      {
        letter: "b",
        color: undefined,
        tipo: "Inervacion",
        questionText: "Inervación:",
        answer: "Nervio Axilar",
      },
    ],
  },
  {
    id: "HOMBRO_Y_AXILA_P08_a_Inervacion_b_Origen_fascicular_a_Nervio_musculocutaneo_b_Fasciculo_lateral_del_plexo_braquial.png",
    topic: "HOMBRO_Y_AXILA",
    num: 8,
    filename: "HOMBRO_Y_AXILA_P08_a_Inervacion_b_Origen_fascicular_a_Nervio_musculocutaneo_b_Fasciculo_lateral_del_plexo_braquial.png",
    imagePath: "/images/anato/opt/HOMBRO_Y_AXILA_P08_a_Inervacion_b_Origen_fascicular_a_Nervio_musculocutaneo_b_Fasciculo_lateral_del_plexo_braquial.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Inervacion",
        questionText: "Inervación:",
        answer: "Nervio musculocutaneo",
      },
      {
        letter: "b",
        color: undefined,
        tipo: "Origen fascicular",
        questionText: "Origen fascicular:",
        answer: "Fasciculo lateral del plexo braquial",
      },
    ],
  },
  {
    id: "HOMBRO_Y_AXILA_P09_a_Nombre_a_Arteria_toracoacromial.png",
    topic: "HOMBRO_Y_AXILA",
    num: 9,
    filename: "HOMBRO_Y_AXILA_P09_a_Nombre_a_Arteria_toracoacromial.png",
    imagePath: "/images/anato/opt/HOMBRO_Y_AXILA_P09_a_Nombre_a_Arteria_toracoacromial.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Arteria toracoacromial",
      },
    ],
  },
  {
    id: "HOMBRO_Y_AXILA_P10_a_Identifica_b_Inervacion_a_Musculo_Supraespinoso_b_Nervio_supraescapular.png",
    topic: "HOMBRO_Y_AXILA",
    num: 10,
    filename: "HOMBRO_Y_AXILA_P10_a_Identifica_b_Inervacion_a_Musculo_Supraespinoso_b_Nervio_supraescapular.png",
    imagePath: "/images/anato/opt/HOMBRO_Y_AXILA_P10_a_Identifica_b_Inervacion_a_Musculo_Supraespinoso_b_Nervio_supraescapular.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Identifica",
        questionText: "Identifica:",
        answer: "Musculo Supraespinoso",
      },
      {
        letter: "b",
        color: undefined,
        tipo: "Inervacion",
        questionText: "Inervación:",
        answer: "Nervio supraescapular",
      },
    ],
  },
  {
    id: "HOMBRO_Y_AXILA_P11_a_Identifica_a_Musculo_Redondo_Mayor.png",
    topic: "HOMBRO_Y_AXILA",
    num: 11,
    filename: "HOMBRO_Y_AXILA_P11_a_Identifica_a_Musculo_Redondo_Mayor.png",
    imagePath: "/images/anato/opt/HOMBRO_Y_AXILA_P11_a_Identifica_a_Musculo_Redondo_Mayor.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Identifica",
        questionText: "Identifica:",
        answer: "Musculo Redondo Mayor",
      },
    ],
  },
  {
    id: "HOMBRO_Y_AXILA_P12_a_Nombre_b_Ramas_a_Tronco_superior_del_plexo_braquial_b_Nervio_supraescapular_y_nervio_subclavio.png",
    topic: "HOMBRO_Y_AXILA",
    num: 12,
    filename: "HOMBRO_Y_AXILA_P12_a_Nombre_b_Ramas_a_Tronco_superior_del_plexo_braquial_b_Nervio_supraescapular_y_nervio_subclavio.png",
    imagePath: "/images/anato/opt/HOMBRO_Y_AXILA_P12_a_Nombre_b_Ramas_a_Tronco_superior_del_plexo_braquial_b_Nervio_supraescapular_y_nervio_subclavio.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Tronco superior del plexo braquial",
      },
      {
        letter: "b",
        color: undefined,
        tipo: "Ramas",
        questionText: "Ramas:",
        answer: "Nervio supraescapular y nervio subclavio",
      },
    ],
  },
  {
    id: "HOMBRO_Y_AXILA_P13_a_Nombre_b_Insercion_a_Musculo_redondo_menor_b_Tuberculo_Mayor_del_humero.png",
    topic: "HOMBRO_Y_AXILA",
    num: 13,
    filename: "HOMBRO_Y_AXILA_P13_a_Nombre_b_Insercion_a_Musculo_redondo_menor_b_Tuberculo_Mayor_del_humero.png",
    imagePath: "/images/anato/opt/HOMBRO_Y_AXILA_P13_a_Nombre_b_Insercion_a_Musculo_redondo_menor_b_Tuberculo_Mayor_del_humero.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Musculo redondo menor",
      },
      {
        letter: "b",
        color: undefined,
        tipo: "Insercion",
        questionText: "Inserción:",
        answer: "Tuberculo Mayor del humero",
      },
    ],
  },
  {
    id: "HOMBRO_Y_AXILA_P14_a_ROJO_Nombre_b_CELESTE_Que_musculos_se_origina_ahi_a_Tuberculo_Infraglenoideo_de_la_escapula_b_Cabeza_corta_del_musculo_biceps_braquial_y_musculo_coracobraquial.png",
    topic: "HOMBRO_Y_AXILA",
    num: 14,
    filename: "HOMBRO_Y_AXILA_P14_a_ROJO_Nombre_b_CELESTE_Que_musculos_se_origina_ahi_a_Tuberculo_Infraglenoideo_de_la_escapula_b_Cabeza_corta_del_musculo_biceps_braquial_y_musculo_coracobraquial.png",
    imagePath: "/images/anato/opt/HOMBRO_Y_AXILA_P14_a_ROJO_Nombre_b_CELESTE_Que_musculos_se_origina_ahi_a_Tuberculo_Infraglenoideo_de_la_escapula_b_Cabeza_corta_del_musculo_biceps_braquial_y_musculo_coracobraquial.webp",
    points: [
      {
        letter: "a",
        color: "Rojo",
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Tuberculo Infraglenoideo de la escapula",
      },
      {
        letter: "b",
        color: "Celeste",
        tipo: "Que musculos se origina ahi",
        questionText: "Que musculos se origina ahi:",
        answer: "Cabeza corta del musculo biceps braquial y musculo coracobraquial",
      },
    ],
  },
  {
    id: "HOMBRO_Y_AXILA_P15_a_Nombre_b_Origen_a_Arteria_braquial_b_Arteria_Axilar.png",
    topic: "HOMBRO_Y_AXILA",
    num: 15,
    filename: "HOMBRO_Y_AXILA_P15_a_Nombre_b_Origen_a_Arteria_braquial_b_Arteria_Axilar.png",
    imagePath: "/images/anato/opt/HOMBRO_Y_AXILA_P15_a_Nombre_b_Origen_a_Arteria_braquial_b_Arteria_Axilar.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Arteria braquial",
      },
      {
        letter: "b",
        color: undefined,
        tipo: "Origen",
        questionText: "Origen:",
        answer: "Arteria Axilar",
      },
    ],
  },
  {
    id: "HOMBRO_Y_AXILA_P16_a_Nombre_b_Insercion_a_Musculo_Trapecio_b_Cara_posterior_del_tercio_lateral_de_la_clavicula_y_acromion_de_la_escapula.png",
    topic: "HOMBRO_Y_AXILA",
    num: 16,
    filename: "HOMBRO_Y_AXILA_P16_a_Nombre_b_Insercion_a_Musculo_Trapecio_b_Cara_posterior_del_tercio_lateral_de_la_clavicula_y_acromion_de_la_escapula.png",
    imagePath: "/images/anato/opt/HOMBRO_Y_AXILA_P16_a_Nombre_b_Insercion_a_Musculo_Trapecio_b_Cara_posterior_del_tercio_lateral_de_la_clavicula_y_acromion_de_la_escapula.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Musculo Trapecio",
      },
      {
        letter: "b",
        color: undefined,
        tipo: "Insercion",
        questionText: "Inserción:",
        answer: "Cara posterior del tercio lateral de la clavicula y acromion de la escapula",
      },
    ],
  },
  {
    id: "HOMBRO_Y_AXILA_P17_a_Nombre_tipo_y_genero_a_Articulacion_esternoclavicular_b_sinovial_silla_de_montar.png",
    topic: "HOMBRO_Y_AXILA",
    num: 17,
    filename: "HOMBRO_Y_AXILA_P17_a_Nombre_tipo_y_genero_a_Articulacion_esternoclavicular_b_sinovial_silla_de_montar.png",
    imagePath: "/images/anato/opt/HOMBRO_Y_AXILA_P17_a_Nombre_tipo_y_genero_a_Articulacion_esternoclavicular_b_sinovial_silla_de_montar.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Nombre tipo y genero",
        questionText: "Nombre, tipo y género:",
        answer: "Articulacion esternoclavicular",
      },
      {
        letter: "b",
        color: undefined,
        tipo: "Nombre tipo y genero",
        questionText: "Nombre, tipo y género:",
        answer: "sinovial silla de montar",
      },
    ],
  },
  {
    id: "HOMBRO_Y_AXILA_P18_a_Nombre_tipo_y_genero_ROJO_b_Nombre_Tipo_y_genero_CELESTE_a_Articulacion_glenohumeral_sinovial_esferoidea_b_Articulacion_Acromioclavicular_sinovial_plana.png",
    topic: "HOMBRO_Y_AXILA",
    num: 18,
    filename: "HOMBRO_Y_AXILA_P18_a_Nombre_tipo_y_genero_ROJO_b_Nombre_Tipo_y_genero_CELESTE_a_Articulacion_glenohumeral_sinovial_esferoidea_b_Articulacion_Acromioclavicular_sinovial_plana.png",
    imagePath: "/images/anato/opt/HOMBRO_Y_AXILA_P18_a_Nombre_tipo_y_genero_ROJO_b_Nombre_Tipo_y_genero_CELESTE_a_Articulacion_glenohumeral_sinovial_esferoidea_b_Articulacion_Acromioclavicular_sinovial_plana.webp",
    points: [
      {
        letter: "a",
        color: "Rojo",
        tipo: "Nombre tipo y genero",
        questionText: "Nombre, tipo y género:",
        answer: "Articulacion glenohumeral sinovial esferoidea",
      },
      {
        letter: "b",
        color: "Celeste",
        tipo: "Nombre Tipo y genero",
        questionText: "Nombre, tipo y género:",
        answer: "Articulacion Acromioclavicular sinovial plana",
      },
    ],
  },
  {
    id: "HOMBRO_Y_AXILA_P19_a_Rojo_Nombre_b_Azul_Nombre_a_Musculo_Infraespinoso_b_Musculo_Redondo_menor.png",
    topic: "HOMBRO_Y_AXILA",
    num: 19,
    filename: "HOMBRO_Y_AXILA_P19_a_Rojo_Nombre_b_Azul_Nombre_a_Musculo_Infraespinoso_b_Musculo_Redondo_menor.png",
    imagePath: "/images/anato/opt/HOMBRO_Y_AXILA_P19_a_Rojo_Nombre_b_Azul_Nombre_a_Musculo_Infraespinoso_b_Musculo_Redondo_menor.webp",
    points: [
      {
        letter: "a",
        color: "Rojo",
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Musculo Infraespinoso",
      },
      {
        letter: "b",
        color: "Azul",
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Musculo Redondo menor",
      },
    ],
  },
  {
    id: "HOMBRO_Y_AXILA_P20_a_Morado_Nombre_a_Cabeza_larga_del_musculo_Triceps_braquial.png",
    topic: "HOMBRO_Y_AXILA",
    num: 20,
    filename: "HOMBRO_Y_AXILA_P20_a_Morado_Nombre_a_Cabeza_larga_del_musculo_Triceps_braquial.png",
    imagePath: "/images/anato/opt/HOMBRO_Y_AXILA_P20_a_Morado_Nombre_a_Cabeza_larga_del_musculo_Triceps_braquial.webp",
    points: [
      {
        letter: "a",
        color: "Morado",
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Cabeza larga del musculo Triceps braquial",
      },
    ],
  },
  {
    id: "HOMBRO_Y_AXILA_P21_a_Azul_Nombre_b_b1_Verde_Nombre_b2_Verde_Insercion_distal_a_Arteria_Braquial_b_b1_Pectoral_mayor_b2_Cresta_del_Tuberculo_mayor_del_humero.png",
    topic: "HOMBRO_Y_AXILA",
    num: 21,
    filename: "HOMBRO_Y_AXILA_P21_a_Azul_Nombre_b_b1_Verde_Nombre_b2_Verde_Insercion_distal_a_Arteria_Braquial_b_b1_Pectoral_mayor_b2_Cresta_del_Tuberculo_mayor_del_humero.png",
    imagePath: "/images/anato/opt/HOMBRO_Y_AXILA_P21_a_Azul_Nombre_b_b1_Verde_Nombre_b2_Verde_Insercion_distal_a_Arteria_Braquial_b_b1_Pectoral_mayor_b2_Cresta_del_Tuberculo_mayor_del_humero.webp",
    points: [
      {
        letter: "a",
        color: "Azul",
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Arteria Braquial",
      },
      {
        letter: "b1",
        color: "Verde",
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Pectoral mayor",
      },
      {
        letter: "b2",
        color: "Verde",
        tipo: "Insercion distal",
        questionText: "Inserción:",
        answer: "Cresta del Tuberculo mayor del humero",
      },
    ],
  },
  {
    id: "HOMBRO_Y_AXILA_P22_a_Quien_lo_cubre_a_Musculo_Subescapular.png",
    topic: "HOMBRO_Y_AXILA",
    num: 22,
    filename: "HOMBRO_Y_AXILA_P22_a_Quien_lo_cubre_a_Musculo_Subescapular.png",
    imagePath: "/images/anato/opt/HOMBRO_Y_AXILA_P22_a_Quien_lo_cubre_a_Musculo_Subescapular.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Quien lo cubre",
        questionText: "¿Quién lo cubre?:",
        answer: "Musculo Subescapular",
      },
    ],
  },
  {
    id: "HOMBRO_Y_AXILA_P23_a_Rojo_Donde_desemboca_a_Vena_Axilar.png",
    topic: "HOMBRO_Y_AXILA",
    num: 23,
    filename: "HOMBRO_Y_AXILA_P23_a_Rojo_Donde_desemboca_a_Vena_Axilar.png",
    imagePath: "/images/anato/opt/HOMBRO_Y_AXILA_P23_a_Rojo_Donde_desemboca_a_Vena_Axilar.webp",
    points: [
      {
        letter: "a",
        color: "Rojo",
        tipo: "Donde desemboca",
        questionText: "¿Dónde desemboca?:",
        answer: "Vena Axilar",
      },
    ],
  },
  {
    id: "HOMBRO_Y_AXILA_P24_a_Verde_Insercion_a_Cresta_del_Tuberculo_mayor_del_humero.png",
    topic: "HOMBRO_Y_AXILA",
    num: 24,
    filename: "HOMBRO_Y_AXILA_P24_a_Verde_Insercion_a_Cresta_del_Tuberculo_mayor_del_humero.png",
    imagePath: "/images/anato/opt/HOMBRO_Y_AXILA_P24_a_Verde_Insercion_a_Cresta_del_Tuberculo_mayor_del_humero.webp",
    points: [
      {
        letter: "a",
        color: "Verde",
        tipo: "Insercion",
        questionText: "Inserción:",
        answer: "Cresta del Tuberculo mayor del humero",
      },
    ],
  },
  {
    id: "HOMBRO_Y_AXILA_P25_a_Azul_Insercion_a_Pectoral_menor.png",
    topic: "HOMBRO_Y_AXILA",
    num: 25,
    filename: "HOMBRO_Y_AXILA_P25_a_Azul_Insercion_a_Pectoral_menor.png",
    imagePath: "/images/anato/opt/HOMBRO_Y_AXILA_P25_a_Azul_Insercion_a_Pectoral_menor.webp",
    points: [
      {
        letter: "a",
        color: "Azul",
        tipo: "Insercion",
        questionText: "Inserción:",
        answer: "Pectoral menor",
      },
    ],
  },
  {
    id: "HOMBRO_Y_AXILA_P26_a_Nombre_b_Funcion_a_Musculo_Subescapular_b_Rota_medialmente_el_brazo.png",
    topic: "HOMBRO_Y_AXILA",
    num: 26,
    filename: "HOMBRO_Y_AXILA_P26_a_Nombre_b_Funcion_a_Musculo_Subescapular_b_Rota_medialmente_el_brazo.png",
    imagePath: "/images/anato/opt/HOMBRO_Y_AXILA_P26_a_Nombre_b_Funcion_a_Musculo_Subescapular_b_Rota_medialmente_el_brazo.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Musculo Subescapular",
      },
      {
        letter: "b",
        color: undefined,
        tipo: "Funcion",
        questionText: "Función:",
        answer: "Rota medialmente el brazo",
      },
    ],
  },
  {
    id: "HOMBRO_Y_AXILA_P27_a_Morado_Nombre_b_Rojo_Identifica_a_Arteria_Subclavia_b_Nervio_musculo_cutaneo.png",
    topic: "HOMBRO_Y_AXILA",
    num: 27,
    filename: "HOMBRO_Y_AXILA_P27_a_Morado_Nombre_b_Rojo_Identifica_a_Arteria_Subclavia_b_Nervio_musculo_cutaneo.png",
    imagePath: "/images/anato/opt/HOMBRO_Y_AXILA_P27_a_Morado_Nombre_b_Rojo_Identifica_a_Arteria_Subclavia_b_Nervio_musculo_cutaneo.webp",
    points: [
      {
        letter: "a",
        color: "Morado",
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Arteria Subclavia",
      },
      {
        letter: "b",
        color: "Rojo",
        tipo: "Identifica",
        questionText: "Identifica:",
        answer: "Nervio musculo cutaneo",
      },
    ],
  },
  {
    id: "HOMBRO_Y_AXILA_P28_a_Azul_Que_se_origina_b_Blanco_Que_se_inserta_a_Cabeza_larga_del_musculo_biceps_braquial_b_Musculo_Supraespinoso_infraespinoso_y_redondo_menor.png",
    topic: "HOMBRO_Y_AXILA",
    num: 28,
    filename: "HOMBRO_Y_AXILA_P28_a_Azul_Que_se_origina_b_Blanco_Que_se_inserta_a_Cabeza_larga_del_musculo_biceps_braquial_b_Musculo_Supraespinoso_infraespinoso_y_redondo_menor.png",
    imagePath: "/images/anato/opt/HOMBRO_Y_AXILA_P28_a_Azul_Que_se_origina_b_Blanco_Que_se_inserta_a_Cabeza_larga_del_musculo_biceps_braquial_b_Musculo_Supraespinoso_infraespinoso_y_redondo_menor.webp",
    points: [
      {
        letter: "a",
        color: "Azul",
        tipo: "Que se origina",
        questionText: "¿Qué se origina ahí?:",
        answer: "Cabeza larga del musculo biceps braquial",
      },
      {
        letter: "b",
        color: "Blanco",
        tipo: "Que se inserta",
        questionText: "¿Qué se inserta ahí?:",
        answer: "Musculo Supraespinoso infraespinoso y redondo menor",
      },
    ],
  },
  {
    id: "HOMBRO_Y_AXILA_P29_a_a1_Rojo_Nombre_a2_Azul_Insercion_distal_b_Azul_Nombre_a_a1_Musculo_subescapular_a2_Tuberculo_menor_del_humero_b_Arteria_cubital.png",
    topic: "HOMBRO_Y_AXILA",
    num: 29,
    filename: "HOMBRO_Y_AXILA_P29_a_a1_Rojo_Nombre_a2_Azul_Insercion_distal_b_Azul_Nombre_a_a1_Musculo_subescapular_a2_Tuberculo_menor_del_humero_b_Arteria_cubital.png",
    imagePath: "/images/anato/opt/HOMBRO_Y_AXILA_P29_a_a1_Rojo_Nombre_a2_Azul_Insercion_distal_b_Azul_Nombre_a_a1_Musculo_subescapular_a2_Tuberculo_menor_del_humero_b_Arteria_cubital.webp",
    points: [
      {
        letter: "a1",
        color: "Rojo",
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Musculo subescapular",
      },
      {
        letter: "a2",
        color: "Azul",
        tipo: "Insercion distal",
        questionText: "Inserción:",
        answer: "Tuberculo menor del humero",
      },
      {
        letter: "b",
        color: "Azul",
        tipo: "Nombre",
        questionText: "Nombre:",
        answer: "Arteria cubital",
      },
    ],
  },
  {
    id: "HOMBRO_Y_AXILA_P30_a_Insercion_a_Esternocleidomastoideo.png",
    topic: "HOMBRO_Y_AXILA",
    num: 30,
    filename: "HOMBRO_Y_AXILA_P30_a_Insercion_a_Esternocleidomastoideo.png",
    imagePath: "/images/anato/opt/HOMBRO_Y_AXILA_P30_a_Insercion_a_Esternocleidomastoideo.webp",
    points: [
      {
        letter: "a",
        color: undefined,
        tipo: "Insercion",
        questionText: "Inserción:",
        answer: "Esternocleidomastoideo",
      },
    ],
  },
];

// Pregunta individual (un punto de una placa) — usada por examen y práctica
export interface Question {
  plateId: string;
  topic: Topic;
  plateNum: number;
  filename: string;
  imagePath: string;
  letter: string;
  color?: string;
  tipo: string;
  questionText: string;
  answer: string;
}

// Aplana todas las placas en una lista de preguntas individuales
export const QUESTIONS: Question[] = PLATES.flatMap((plate) =>
  plate.points.map((pt) => ({
    plateId: plate.id,
    topic: plate.topic,
    plateNum: plate.num,
    filename: plate.filename,
    imagePath: plate.imagePath,
    letter: pt.letter,
    color: pt.color,
    tipo: pt.tipo,
    questionText: pt.questionText,
    answer: pt.answer,
  }))
);

export function getQuestionsByTopic(topic: Topic): Question[] {
  return QUESTIONS.filter((q) => q.topic === topic);
}

export function getPlatesByTopic(topic: Topic): Plate[] {
  return PLATES.filter((p) => p.topic === topic);
}

/** Selecciona aleatoriamente 10 placas: 4 Hombro, 3 Brazo, 3 Antebrazo.
 *  Cada placa agrupa TODOS sus puntos (a, b, a1, a2…) como una sola pregunta. */
export function selectExamPlates(): Plate[] {
  const pick = <T,>(arr: T[], n: number): T[] => {
    const copy = [...arr];
    const out: T[] = [];
    for (let i = 0; i < n && copy.length; i++) {
      const idx = Math.floor(Math.random() * copy.length);
      out.push(copy.splice(idx, 1)[0]);
    }
    return out;
  };
  const hombro = pick(getPlatesByTopic("HOMBRO_Y_AXILA"), 4);
  const brazo = pick(getPlatesByTopic("BRAZO"), 3);
  const antebrazo = pick(getPlatesByTopic("ANTEBRAZO"), 3);
  return [...hombro, ...brazo, ...antebrazo];
}
