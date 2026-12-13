import { sql } from "drizzle-orm";
import { sqliteTable, text, integer, real, index, uniqueIndex } from "drizzle-orm/sqlite-core";

const id = () => text("id").primaryKey().$defaultFn(() => crypto.randomUUID());
const createdAt = () =>
  integer("created_at", { mode: "timestamp" }).notNull().default(sql`(unixepoch())`);

/** Socios, recepcionistas y administradores. */
export const users = sqliteTable(
  "users",
  {
    id: id(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    phone: text("phone"),
    passwordHash: text("password_hash").notNull(),
    role: text("role", { enum: ["member", "staff", "admin"] }).notNull().default("member"),
    // Secreto por usuario para firmar el QR rotativo de ingreso.
    qrSecret: text("qr_secret").notNull().$defaultFn(() => crypto.randomUUID()),
    createdAt: createdAt(),
  },
  (t) => [uniqueIndex("users_email_idx").on(t.email)],
);

/** Planes que vende el gimnasio. */
export const plans = sqliteTable("plans", {
  id: text("id").primaryKey(), // slug: basico, plus, anual
  name: text("name").notNull(),
  priceCents: integer("price_cents").notNull(),
  durationDays: integer("duration_days").notNull(),
  includesClasses: integer("includes_classes", { mode: "boolean" }).notNull().default(false),
  freezeDaysAllowed: integer("freeze_days_allowed").notNull().default(0),
  active: integer("active", { mode: "boolean" }).notNull().default(true),
});

/** Periodo de membresía de un socio. Cada renovación crea un periodo nuevo. */
export const memberships = sqliteTable(
  "memberships",
  {
    id: id(),
    userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    planId: text("plan_id").notNull().references(() => plans.id),
    status: text("status", { enum: ["pending", "active", "frozen", "expired", "cancelled"] })
      .notNull()
      .default("pending"),
    startsAt: integer("starts_at", { mode: "timestamp" }),
    endsAt: integer("ends_at", { mode: "timestamp" }),
    frozenDaysUsed: integer("frozen_days_used").notNull().default(0),
    createdAt: createdAt(),
  },
  (t) => [index("memberships_user_idx").on(t.userId), index("memberships_ends_idx").on(t.endsAt)],
);

/** Pagos (mensualidades, renovaciones). provider = "mock" hasta conectar una pasarela real. */
export const payments = sqliteTable(
  "payments",
  {
    id: id(),
    userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    membershipId: text("membership_id").references(() => memberships.id),
    amountCents: integer("amount_cents").notNull(),
    currency: text("currency").notNull(),
    status: text("status", { enum: ["pending", "paid", "failed", "refunded"] }).notNull().default("pending"),
    provider: text("provider").notNull().default("mock"),
    providerRef: text("provider_ref"),
    paidAt: integer("paid_at", { mode: "timestamp" }),
    createdAt: createdAt(),
  },
  (t) => [index("payments_user_idx").on(t.userId)],
);

/** Registro de cada ingreso por QR (permitido o rechazado). */
export const checkins = sqliteTable(
  "checkins",
  {
    id: id(),
    userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    allowed: integer("allowed", { mode: "boolean" }).notNull(),
    reason: text("reason"),
    scannedBy: text("scanned_by").references(() => users.id),
    createdAt: createdAt(),
  },
  (t) => [index("checkins_user_idx").on(t.userId), index("checkins_created_idx").on(t.createdAt)],
);

/** Tipo de clase (Spinning, Yoga...). */
export const gymClasses = sqliteTable("gym_classes", {
  id: id(),
  name: text("name").notNull(),
  description: text("description"),
  coach: text("coach").notNull(),
  capacity: integer("capacity").notNull(),
  durationMin: integer("duration_min").notNull().default(50),
  // Horario recurrente: días ISO (1=lunes ... 7=domingo) separados por coma, y hora "HH:MM".
  weekdays: text("weekdays").notNull(),
  startTime: text("start_time").notNull(),
  active: integer("active", { mode: "boolean" }).notNull().default(true),
});

/** Reserva de un socio para una fecha concreta de una clase. */
export const bookings = sqliteTable(
  "bookings",
  {
    id: id(),
    classId: text("class_id").notNull().references(() => gymClasses.id, { onDelete: "cascade" }),
    userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    date: text("date").notNull(), // YYYY-MM-DD
    status: text("status", { enum: ["booked", "cancelled", "attended"] }).notNull().default("booked"),
    createdAt: createdAt(),
  },
  (t) => [
    index("bookings_class_date_idx").on(t.classId, t.date),
    uniqueIndex("bookings_unique_idx").on(t.classId, t.userId, t.date),
  ],
);

/** Catálogo de ejercicios. */
export const exercises = sqliteTable("exercises", {
  id: id(),
  name: text("name").notNull(),
  muscleGroup: text("muscle_group").notNull(),
  equipment: text("equipment"),
  instructions: text("instructions"),
});

/** Rutina: plantilla del gimnasio (userId null) o creada por un socio. */
export const routines = sqliteTable(
  "routines",
  {
    id: id(),
    userId: text("user_id").references(() => users.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    goal: text("goal", { enum: ["fuerza", "hipertrofia", "perdida_grasa", "resistencia", "principiante"] }).notNull(),
    level: text("level", { enum: ["principiante", "intermedio", "avanzado"] }).notNull().default("principiante"),
    daysPerWeek: integer("days_per_week").notNull().default(3),
    createdAt: createdAt(),
  },
  (t) => [index("routines_user_idx").on(t.userId)],
);

export const routineExercises = sqliteTable(
  "routine_exercises",
  {
    id: id(),
    routineId: text("routine_id").notNull().references(() => routines.id, { onDelete: "cascade" }),
    exerciseId: text("exercise_id").notNull().references(() => exercises.id),
    day: integer("day").notNull().default(1), // día de la rutina (1..daysPerWeek)
    position: integer("position").notNull(),
    sets: integer("sets").notNull(),
    reps: text("reps").notNull(), // "8-12", "30s"
    restSec: integer("rest_sec").notNull().default(90),
  },
  (t) => [index("routine_ex_routine_idx").on(t.routineId)],
);

/** Registro de series realizadas por el socio. */
export const workoutLogs = sqliteTable(
  "workout_logs",
  {
    id: id(),
    userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    routineId: text("routine_id").references(() => routines.id, { onDelete: "set null" }),
    exerciseId: text("exercise_id").notNull().references(() => exercises.id),
    setNumber: integer("set_number").notNull(),
    reps: integer("reps").notNull(),
    weightKg: real("weight_kg"),
    performedAt: integer("performed_at", { mode: "timestamp" }).notNull().default(sql`(unixepoch())`),
  },
  (t) => [index("workout_logs_user_idx").on(t.userId, t.performedAt)],
);
