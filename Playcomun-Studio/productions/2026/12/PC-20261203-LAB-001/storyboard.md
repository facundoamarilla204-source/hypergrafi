# Storyboard — PC-20261203-LAB-001

## Referencia funcional confirmada (FitAdmi)
Inspección directa en `j:\PROYECTOS\FitAdmi\src\`:
- Módulos confirmados (`Dashboard.tsx`): Panel de Control, Socios/Clientes, Asistencia (incluyendo Check-in por DNI), Clases, Membresías/Planes, Caja y Reportes.
- Indicadores confirmados (`DashboardHome.tsx`): total de socios, nuevos socios del mes, membresías activas / por vencer / vencidas, ingresos del mes y actividad reciente.
- Gestión de socios confirmada (`MembersManager.tsx`): buscador, nombre completo, DNI, plan asignado, estado de membresía y ficha/historial.
- Validación por DNI confirmada (`DniCheckInView.tsx`, `attendanceService.ts`): ingreso de DNI -> estado "Verificando estado..." -> resultado **ACCESO PERMITIDO** (muestra socio, plan y hora de ingreso registrada automáticamente) o **ACCESO DENEGADO** (informa falta de membresía activa y no registra asistencia).

> Todos los datos mostrados en pantalla son ilustrativos y ficticios. Toda la interfaz se diseña desde cero con identidad Playcomun Light Mode (`#FFFFFF`, `#F5F3FF`, `#7C3AED`, `#A78BFA`, `#111111`).

## Escenas
1. **Escena 1 (0.0 – 5.0 s) — Hook:** Composición de gimnasio en movimiento (ilustración vectorial limpia en paleta Playcomun), badges cinéticos `SOCIOS · MEMBRESÍAS · ASISTENCIAS · CONTROL` y titular central *"¿Cómo se administra un gimnasio?"*.
2. **Escena 2 (5.0 – 11.5 s) — La complejidad de administrar:** Planillas, cuadernos, fichas sueltas y notas de cobros superponiéndose en desorden, que luego se alinean y se transforman en una ventana de plataforma digital limpia.
3. **Escena 3 (11.5 – 17.5 s) — Panel principal:** Vista de computadora/interfaz SaaS con sidebar lateral, KPIs ilustrativos (socios activos, asistencias hoy, membresías al día, ingresos del mes), gráfico de actividad semanal y zoom suave hacia el panel.
4. **Escena 4 (17.5 – 25.5 s) — Gestión de socios y membresías:** Tabla de socios con buscador, nombre, DNI, plan y etiquetas de estado (`Activa` en violeta, `Por vencer`, `Vencida`). Selección animada de una socia y apertura de su ficha lateral con datos e historial.
5. **Escena 5 (25.5 – 36.5 s) — Control de asistencia por DNI:** Pantalla dedicada de Check-in por DNI. Dos secuencias claras:
   - **Caso A (Membresía activa):** tipeo de DNI `34.812.450` → verificación → tarjeta **ACCESO PERMITIDO**, nombre, plan activo e **Ingreso registrado 18:42 hs**.
   - **Caso B (Sin membresía activa):** tipeo de DNI `38.940.112` → verificación → tarjeta **ACCESO DENEGADO**, aviso **Sin membresía activa** y confirmación **No se registró asistencia**.
6. **Escena 6 (36.5 – 42.5 s) — Todo centralizado:** Composición 2x2 / en capas con profundidad sutil integrando Dashboard, Socios, Membresías y Asistencia conectados a un núcleo central.
7. **Escena 7 (42.5 – 48.0 s) — Cierre Playcomun:** Fondo lavanda-blanco limpio, logo oficial `logo.png`, titular *"Tu negocio necesita herramientas pensadas para funcionar mejor."* y bajada *"Desarrollamos sistemas a medida."*.
