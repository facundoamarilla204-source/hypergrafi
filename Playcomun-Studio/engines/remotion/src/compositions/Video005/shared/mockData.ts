export interface ComplexSummary {
  id: string;
  name: string;
  city: string;
  pitchesCount: number;
  publicUrl: string;
  whatsapp: string;
  occupancyPct: number;
  bookingsToday: number;
  depositsToday: string;
  recurringCount: number;
  bars: { day: string; pct: number; peak: boolean }[];
}

export const COMPLEXES: ComplexSummary[] = [
  {
    id: "norte",
    name: "Complejo Norte",
    city: "Zona Norte · 4 canchas",
    pitchesCount: 4,
    publicUrl: "reservas.complejonorte.app",
    whatsapp: "+54 9 11 5500-2200",
    occupancyPct: 86,
    bookingsToday: 24,
    depositsToday: "$412.000",
    recurringCount: 18,
    bars: [
      { day: "Lun", pct: 62, peak: false },
      { day: "Mar", pct: 74, peak: false },
      { day: "Mié", pct: 84, peak: false },
      { day: "Jue", pct: 94, peak: true },
      { day: "Vie", pct: 90, peak: true },
      { day: "Sáb", pct: 78, peak: false },
    ],
  },
  {
    id: "sur",
    name: "Complejo Sur",
    city: "Zona Sur · 3 canchas",
    pitchesCount: 3,
    publicUrl: "reservas.complejosur.app",
    whatsapp: "+54 9 11 5500-3300",
    occupancyPct: 78,
    bookingsToday: 17,
    depositsToday: "$294.000",
    recurringCount: 12,
    bars: [
      { day: "Lun", pct: 54, peak: false },
      { day: "Mar", pct: 68, peak: false },
      { day: "Mié", pct: 76, peak: false },
      { day: "Jue", pct: 85, peak: true },
      { day: "Vie", pct: 88, peak: true },
      { day: "Sáb", pct: 72, peak: false },
    ],
  },
  {
    id: "oeste",
    name: "Complejo Oeste",
    city: "Zona Oeste · 5 canchas",
    pitchesCount: 5,
    publicUrl: "reservas.complejooeste.app",
    whatsapp: "+54 9 11 5500-4400",
    occupancyPct: 91,
    bookingsToday: 31,
    depositsToday: "$538.000",
    recurringCount: 25,
    bars: [
      { day: "Lun", pct: 70, peak: false },
      { day: "Mar", pct: 80, peak: false },
      { day: "Mié", pct: 92, peak: true },
      { day: "Jue", pct: 96, peak: true },
      { day: "Vie", pct: 94, peak: true },
      { day: "Sáb", pct: 86, peak: false },
    ],
  },
];

/**
 * Reserva protagonista que mantiene continuidad exacta entre:
 * Escena 4 (móvil) → Escena 5 (adicionales) → Escena 6 (seña y bloqueo) → Calendario Admin → Escena 8 (WhatsApp).
 */
export const FEATURED_BOOKING = {
  code: "#4821",
  playerName: "Lucas Fernández",
  playerPhone: "+54 9 11 4829-3104",
  complexName: "Complejo Norte",
  complexWhatsapp: "+54 9 11 5500-2200",
  publicUrl: "reservas.complejonorte.app",
  pitchName: "Cancha 3 · Fútbol 7",
  pitchShort: "Cancha 3 (F7)",
  dayLabel: "Jueves",
  timeSlot: "19:00 – 20:00",
  timeShort: "19:00 hs",
  pitchPrice: "$48.000",
  addonName: "Quincho con Parrilla",
  addonPrice: "$18.000",
  totalPrice: "$66.000",
  depositPct: 30,
  depositAmount: "$19.800",
  remainingAmount: "$46.200",
  holdMinutes: 10,
};

export const ADDON_OPTIONS = [
  {
    id: "parrilla",
    name: "Parrilla individual",
    desc: "Espacio cubierto + carbón y utensilios",
    price: "+$10.000",
    selected: false,
  },
  {
    id: "quincho",
    name: "Quincho con Parrilla",
    desc: "Mesas para 16 personas · 2 horas post partido",
    price: "+$18.000",
    selected: true,
  },
];

export const RECURRING_BOOKINGS = [
  {
    id: "tf-1",
    client: "Martín Gómez",
    phone: "+54 9 11 6102-8841",
    schedule: "Todos los Martes · 20:00 hs",
    pitch: "Cancha 1 (F5)",
    deposit: "$12.000",
    deadline: "Plazo de seña: 24 hs",
  },
  {
    id: "tf-2",
    client: "Diego Paredes",
    phone: "+54 9 11 5319-4420",
    schedule: "Todos los Miércoles · 21:00 hs",
    pitch: "Cancha 4 (F7)",
    deposit: "$14.400",
    deadline: "Venció hace 2 hs · Horario liberado",
  },
  {
    id: "tf-3",
    client: "Sofía Herrera",
    phone: "+54 9 11 4970-1129",
    schedule: "Todos los Jueves · 18:00 hs",
    pitch: "Cancha 2 (F5)",
    deposit: "$12.000",
    deadline: "Seña confirmada · Activo",
  },
];

export const ADMIN_NAV = [
  "Panel",
  "Canchas",
  "Reservas",
  "Turnos fijos",
  "Adicionales",
  "Complejos",
];
