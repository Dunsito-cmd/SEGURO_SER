// Configuración central de la marca del gimnasio.
// Cambia estos valores para adaptar la landing y la app a tu gimnasio.
export const brand = {
  name: "SEGURO SER",
  short: "SER",
  tagline: "Entrena sin límites. Sin filas, sin papeles, sin excusas.",
  currency: "USD",
  currencySymbol: "$",
  whatsapp: "", // ej. "573001234567"
  email: "hola@seguroser.fit",
  city: "Tu ciudad",
};

export type Plan = {
  id: string;
  name: string;
  price: number;
  period: string;
  highlight?: boolean;
  features: string[];
};

export const plans: Plan[] = [
  {
    id: "basico",
    name: "Básico",
    price: 19,
    period: "mes",
    features: [
      "Acceso ilimitado a tu sede",
      "Zona de pesas y cardio",
      "Ingreso con código QR",
      "Rutinas en la app",
    ],
  },
  {
    id: "plus",
    name: "Plus",
    price: 29,
    period: "mes",
    highlight: true,
    features: [
      "Todo lo del plan Básico",
      "Clases grupales ilimitadas",
      "Reserva de clases desde la app",
      "Seguimiento de progreso",
      "1 invitado al mes",
    ],
  },
  {
    id: "anual",
    name: "Anual",
    price: 249,
    period: "año",
    features: [
      "Todo lo del plan Plus",
      "Paga 12 meses, ahorra ~28%",
      "Evaluación física trimestral",
      "Congela tu plan hasta 30 días",
    ],
  },
];

export const classes = [
  { name: "Spinning", day: "Lun · Mié · Vie", time: "06:00", coach: "Andrea", spots: 20 },
  { name: "Funcional", day: "Lun · Jue", time: "07:00", coach: "Mateo", spots: 16 },
  { name: "Yoga", day: "Mar · Jue", time: "18:30", coach: "Lucía", spots: 18 },
  { name: "HIIT", day: "Mar · Vie", time: "19:30", coach: "Diego", spots: 15 },
  { name: "Baile", day: "Sáb", time: "09:00", coach: "Camila", spots: 25 },
  { name: "Boxeo", day: "Mié · Sáb", time: "10:30", coach: "Tomás", spots: 12 },
];
