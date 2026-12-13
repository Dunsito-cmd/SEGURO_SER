# ROADMAP — SEGURO SER (gimnasio)

Plan de trabajo. Cada turno de trabajo (cada ~20 min) toma la **primera tarea pendiente**,
la implementa, la prueba (`npm run build` y `npm run lint`), la marca como hecha y hace commit + push.

Stack: Next.js 15 (App Router) + TypeScript + Tailwind 4. Datos: Drizzle ORM + libSQL/SQLite (archivo local en `data/`, Turso o Postgres en producción).

Pagos: proveedor simulado detrás de una interfaz (`PaymentProvider`), listo para conectar Stripe / Mercado Pago / Wompi cuando el dueño lo decida.

## Fase 1 — Landing
- [x] Landing: hero, app, clases, planes, FAQ, CTA (`/`)
- [x] Revisión visual en móvil y escritorio (capturas) y ajustes

## Fase 2 — Base de la app
- [x] Drizzle + SQLite: modelos User, Plan, Membership, Payment, Checkin, GymClass, ClassSession, Booking, Exercise, Routine, RoutineExercise, WorkoutLog
- [ ] Seed con planes, clases, ejercicios y usuarios demo (socio y admin)
- [ ] Autenticación (email + contraseña, sesión con cookie firmada, roles socio/admin/recepción)
- [ ] Registro `/registro?plan=` y login `/login`

## Fase 3 — Socio
- [ ] Panel del socio `/app`: estado de la mensualidad, días restantes, próxima clase
- [ ] QR de ingreso firmado y rotativo (token con expiración corta)
- [ ] Pagar mensualidad / renovar (proveedor simulado) y historial de pagos
- [ ] Avisos de vencimiento (banner en la app; email más adelante)
- [ ] Clases: calendario semanal, reservar / cancelar, cupos en tiempo real
- [ ] Rutinas: plantillas por objetivo, crear rutina propia, registrar series/pesos
- [ ] Progreso: historial de entrenos y asistencias

## Fase 4 — Recepción y administración
- [ ] Escáner QR `/recepcion` (cámara) que valida membresía y registra el ingreso
- [ ] Admin `/admin`: socios, membresías, pagos, vencimientos, ingresos del día
- [ ] Admin: gestionar planes, clases y horarios
- [ ] Congelar membresía (plan anual)

## Fase 5 — Producción
- [ ] Conectar pasarela de pago real (decisión del dueño: Stripe / Mercado Pago / Wompi)
- [ ] Base de datos en la nube (Postgres/Supabase) y despliegue
- [ ] PWA instalable (manifest + íconos) para que funcione como app en el celular
- [ ] Pruebas end-to-end con Playwright de los flujos principales

## Decisiones pendientes del dueño
- Nombre/marca final, logo, colores, ciudad y moneda (hoy: SEGURO SER, USD, en `src/lib/brand.ts`)
- Precios reales de los planes
- Pasarela de pago y dónde publicar la app
