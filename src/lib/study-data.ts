// AnatoGrok - Datos de la Zona de Estudio (tablas de músculos, mnemotécnicas)

export interface MuscleRow {
  name: string;
  origin: string;
  insertion: string;
  innervation: string;
  action: string;
}

export interface MuscleTable {
  region: string;
  color: string;
  muscles: MuscleRow[];
}

export const MUSCLE_TABLES: MuscleTable[] = [
  {
    region: "Hombro y Axila",
    color: "oklch(0.85 0.17 190)",
    muscles: [
      { name: "Deltoides", origin: "Clavícula, acromion y espina escapular", insertion: "Tuberosidad deltoidea (húmero)", innervation: "Nervio axilar", action: "Abducción (porción media); flexión (ant.) y extensión (post.)" },
      { name: "Supraespinoso", origin: "Fosa supraespinosa", insertion: "Faceta superior del troquínter", innervation: "Nervio supraescapular", action: "Inicia la abducción (0-15°)" },
      { name: "Infraespinoso", origin: "Fosa infraespinosa", insertion: "Faceta media del troquínter", innervation: "Nervio supraescapular", action: "Rotación externa del hombro" },
      { name: "Redondo menor", origin: "Borde lateral de la escápula", insertion: "Faceta inferior del troquínter", innervation: "Nervio axilar", action: "Rotación externa del hombro" },
      { name: "Subescapular", origin: "Fosa subescapular", insertion: "Troquín (tubérculo menor)", innervation: "Nervios subescapulares", action: "Rotación interna del hombro" },
      { name: "Redondo mayor", origin: "Borde inferior de la escápula", insertion: "Cresta del troquín", innervation: "N. subescapular inferior", action: "Rotación interna y aducción" },
      { name: "Pectoral mayor", origin: "Clavícula, esternón y cartílagos costales", insertion: "Cresta del troquínter (labio lateral surco intertubercular)", innervation: "Nn. pectorales medial y lateral", action: "Aducción y flexión del brazo" },
      { name: "Pectoral menor", origin: "Costillas 3ª a 5ª", insertion: "Apófisis coracoides", innervation: "N. pectoral medial", action: "Estabiliza y deprime la escápula" },
      { name: "Serrato anterior", origin: "Caras laterales de las costillas 1ª a 9ª", insertion: "Borde medial de la escápula", innervation: "Nervio torácico largo (de Bell)", action: "Protracción y rotación superior de la escápula" },
      { name: "Subclavio", origin: "Costilla 1ª", insertion: "Surco subclavio de la clavícula", innervation: "N. subclavio", action: "Estabiliza la clavícula" },
      { name: "Coracobraquial", origin: "Apófisis coracoides", insertion: "Cara medial del húmero", innervation: "Nervio musculocutáneo", action: "Flexión y aducción del brazo" },
      { name: "Dorsal ancho", origin: "Espinosas T7-T12, cresta ilíaca, costillas", insertion: "Cresta del troquín (labio medial)", innervation: "Nervio toracodorsal", action: "Extensión, aducción y rotación interna" },
    ],
  },
  {
    region: "Brazo",
    color: "oklch(0.8 0.16 165)",
    muscles: [
      { name: "Bíceps braquial", origin: "Cabeza larga: tuberosidad supraglenoidea · Cabeza corta: apófisis coracoides", insertion: "Tuberosidad del radio y aponeurosis bicipital", innervation: "Nervio musculocutáneo", action: "Flexión del codo y supinación del antebrazo" },
      { name: "Coracobraquial", origin: "Apófisis coracoides", insertion: "Cara medial del húmero", innervation: "Nervio musculocutáneo", action: "Flexión y aducción del brazo" },
      { name: "Braquial", origin: "Caras anterolaterales del húmero", insertion: "Tuberosidad del cúbito y apófisis coronoides", innervation: "Nervio musculocutáneo (y radial)", action: "Flexión del codo" },
      { name: "Tríceps braquial", origin: "Cabeza larga: infraglenoidea · Lateral: cresta supracondílea lateral · Medial: húmero posterior", insertion: "Olécranon del cúbito", innervation: "Nervio radial", action: "Extensión del codo (CL también extiende y aduce el hombro)" },
      { name: "Anconeo", origin: "Epicóndilo lateral del húmero", insertion: "Olécranon y cara posterior del cúbito", innervation: "Nervio radial", action: "Extensión del codo" },
    ],
  },
  {
    region: "Antebrazo — Compartimento anterior",
    color: "oklch(0.82 0.15 200)",
    muscles: [
      { name: "Pronador redondo", origin: "Epitróclea y apófisis coronoides", insertion: "Cara lateral del radio", innervation: "Nervio mediano", action: "Pronación y flexión débil del codo" },
      { name: "Flexor radial del carpo", origin: "Epitróclea", insertion: "Base del 2º metacarpiano", innervation: "Nervio mediano", action: "Flexión y abducción de la muñeca" },
      { name: "Palmar mayor", origin: "Epitróclea", insertion: "Eminencia tenar / retináculo flexor", innervation: "Nervio mediano", action: "Flexión de la muñeca" },
      { name: "Palmar menor", origin: "Epitróclea", insertion: "Retináculo flexor y aponeurosis palmar", innervation: "Nervio mediano", action: "Tensa la aponeurosis palmar" },
      { name: "Flexor común superficial", origin: "Epitróclea, cúbito y radio", insertion: "Cuerpos de las falanges medias (II-V)", innervation: "Nervio mediano", action: "Flexión de falange media" },
      { name: "Flexor común profundo", origin: "Cúbito y membrana interósea", insertion: "Base de falanges distales (II-V)", innervation: "N. mediano y N. ulnar", action: "Flexión de falange distal" },
      { name: "Flexor largo del pulgar", origin: "Cara anterior del radio y membrana", insertion: "Base de la falange distal del pulgar", innervation: "N. interóseo anterior (mediano)", action: "Flexión del pulgar" },
      { name: "Pronador cuadrado", origin: "Cara anterior del cúbito", insertion: "Cara anterior del radio", innervation: "N. interóseo anterior (mediano)", action: "Pronación del antebrazo" },
    ],
  },
  {
    region: "Antebrazo — Compartimento posterior",
    color: "oklch(0.82 0.15 200)",
    muscles: [
      { name: "Braquiorradial", origin: "Borde lateral del húmero (supracondíleo)", insertion: "Proceso estiloides del radio", innervation: "Nervio radial", action: "Flexión del codo en semipronación" },
      { name: "Extensor radial largo del carpo", origin: "Cresta supracondílea lateral", insertion: "Base del 2º metacarpiano", innervation: "Nervio radial", action: "Extensión y abducción de la muñeca" },
      { name: "Extensor radial corto del carpo", origin: "Epicóndilo lateral", insertion: "Base del 3º metacarpiano", innervation: "Nervio radial (PIN)", action: "Extensión de la muñeca" },
      { name: "Extensor común de los dedos", origin: "Epicóndilo lateral", insertion: "Expansiones extensoras (II-V)", innervation: "N. interóseo posterior (radial)", action: "Extensión de los dedos" },
      { name: "Extensor del meñique", origin: "Epicóndilo lateral", insertion: "Expansiones del 5º dedo", innervation: "N. interóseo posterior", action: "Extensión del meñique" },
      { name: "Cubital del carpo (extensor)", origin: "Epicóndilo lateral", insertion: "Base del 5º metacarpiano", innervation: "N. interóseo posterior", action: "Extensión y aducción de la muñeca" },
      { name: "Supinador", origin: "Epicóndilo lateral y cúbito", insertion: "Cara lateral del radio", innervation: "Nervio radial (PIN)", action: "Supinación del antebrazo" },
      { name: "Extensor propio del índice", origin: "Cúbito y membrana interósea", insertion: "Expansiones del 2º dedo", innervation: "N. interóseo posterior", action: "Extensión del índice" },
      { name: "Extensor largo del pulgar", origin: "Cúbito y membrana interósea", insertion: "Base de la falange distal del pulgar", innervation: "N. interóseo posterior", action: "Extensión del pulgar" },
    ],
  },
];

export interface Mnemonic {
  title: string;
  mnemonic: string;
  meaning: string;
  topic: string;
  color: string;
}

export const MNEMONICS: Mnemonic[] = [
  {
    title: "Organización del plexo braquial",
    mnemonic: "Read That Damn Book",
    meaning: "Raíces → Troncos → Divisiones → Cordones → Ramas (Branches)",
    topic: "Plexo braquial",
    color: "oklch(0.85 0.17 190)",
  },
  {
    title: "Músculos del compartimento anterior del brazo",
    mnemonic: "BBC",
    meaning: "Bíceps, Braquial, Coracobraquial (los tres inervados por el musculocutáneo)",
    topic: "Brazo",
    color: "oklch(0.8 0.16 165)",
  },
  {
    title: "Inserción en la apófisis coracoides",
    mnemonic: "Peco corto, Bíceps corto, Coraco",
    meaning: "Pectoral menor, cabeza corta del bíceps y coracobraquial se insertan en el coracoides",
    topic: "Hombro y Axila",
    color: "oklch(0.85 0.17 190)",
  },
  {
    title: "Rotadores externos del hombro",
    mnemonic: "SIR",
    meaning: "Supraespinoso (abductor), Infraespinoso, Redondo menor (rotadores externos del manguito)",
    topic: "Hombro y Axila",
    color: "oklch(0.85 0.17 190)",
  },
  {
    title: "Manguito rotador",
    mnemonic: "SITS",
    meaning: "Supraespinoso, Infraespinoso, Redondo menor (Teres minor), Subescapular",
    topic: "Hombro y Axila",
    color: "oklch(0.85 0.17 190)",
  },
  {
    title: "Origen común flexores superficiales",
    mnemonic: "Epitróclea = flexores",
    meaning: "Todos los flexores superficiales del antebrazo se originan en la epitróclea (medial)",
    topic: "Antebrazo",
    color: "oklch(0.82 0.15 200)",
  },
  {
    title: "Origen común extensores",
    mnemonic: "Epicóndilo lateral = extensores",
    meaning: "Los extensores del antebrazo se originan en el epicóndilo lateral del húmero",
    topic: "Antebrazo",
    color: "oklch(0.82 0.15 200)",
  },
  {
    title: "Nervios principales del brazo",
    mnemonic: "MUSCULOCUTÁNEO = músculos anteriores",
    meaning: "El musculocutáneo inerva el compartimento anterior del brazo; el radial el posterior",
    topic: "Brazo",
    color: "oklch(0.8 0.16 165)",
  },
  {
    title: "Cordones del plexo braquial",
    mnemonic: "Lado-Medio-Posterior según división anterior",
    meaning: "Cordón lateral (divisiones anteriores de troncos sup.+medio), medial (tronco inf.), posterior (las 3 posteriores)",
    topic: "Plexo braquial",
    color: "oklch(0.85 0.17 190)",
  },
  {
    title: "Lesión del nervio axilar",
    mnemonic: "Cuadrilátero humeral → deltoides flácido",
    meaning: "Lesión del axilar en el cuadrilátero humeral: déficit de abducción >90° y anestesia en 'charretera'",
    topic: "Hombro y Axila",
    color: "oklch(0.85 0.17 190)",
  },
  {
    title: "Lesión del nervio torácico largo",
    mnemonic: "Escápula alada",
    meaning: "Lesión del nervio de Bell: parálisis del serrato anterior → escápula alada al empujar la pared",
    topic: "Hombro y Axila",
    color: "oklch(0.85 0.17 190)",
  },
  {
    title: "Arteria braquial y sus ramas",
    mnemonic: "Profunda, Colaterales, Nutricia, Cubital",
    meaning: "Ramas: arteria humeral profunda, colaterales radial/ulnar, nutricia y cubital inferior/superior",
    topic: "Arterias",
    color: "oklch(0.78 0.18 25)",
  },
];
