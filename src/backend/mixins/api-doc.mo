mixin () {
  public query func getApiDoc() : async Text {
    "# Komorebi Aireado — API del backend\n" #
    "\n" #
    "Backend de la pastelería artesanal botánica **Komorebi Aireado**. Expone el catálogo de cinco sabores de verdura de 90 g y tres boxes de regalo, permite crear reservas de pedido con entrega en el sector oriente de Santiago — Providencia, Vitacura y Las Condes — (mínimo 24 horas de anticipación) y publica los datos de reservas a través de OQL.\n" #
    "\n" #
    "## Autenticación\n" #
    "\n" #
    "- `listFlavors`, `getFlavorBySlug`, `listGiftBoxes` y `getApiDoc` son consultas públicas: no requieren sesión.\n" #
    "- `createReservation` y `listMyReservations` usan el principal del llamador (`caller`). Funcionan con cualquier principal, incluido uno anónimo, pero las reservas quedan asociadas a ese principal: un llamador anónimo no podrá recuperar sus reservas después porque cada llamada anónima tiene un principal distinto.\n" #
    "- El frontend fija un *derivation origin* de Internet Identity (publicado en `/.well-known/ii-derivation-origin` cuando está disponible). Un agente que ya tiene la autorización de Internet Identity del usuario deriva el principal correcto contra ese origen (por ejemplo `icp identity link web <name> --app <host>`). Esa delegación actúa con la autoridad completa del usuario en esta app hasta que expire.\n" #
    "- No hay registro previo obligatorio: no existe una puerta de acceso ni roles que bloqueen las llamadas anteriores.\n" #
    "\n" #
    "## Métodos\n" #
    "\n" #
    "### `listFlavors() : async [Flavor]` (query)\n" #
    "Devuelve los cinco sabores de verdura de 90 g ordenados por `displayOrder`: Beterraga y Cacao, Zapallo y Canela, Zanahoria y Naranja, Espinaca y Limón y Remolacha y Frambuesa. Cada `Flavor` incluye `id`, `name`, `slug`, `weightGrams`, `ingredients`, `description`, `imageRef` y `displayOrder`.\n" #
    "\n" #
    "### `getFlavorBySlug(slug : Text) : async ?Flavor` (query)\n" #
    "Devuelve el sabor cuyo `slug` coincide exactamente, o `null` si no existe.\n" #
    "\n" #
    "### `listGiftBoxes() : async [GiftBox]` (query)\n" #
    "Devuelve los tres boxes de regalo ordenados por `displayOrder`: Box Degustación (5 porciones), Box Botánico (9 porciones) y Box Celebración (15 porciones), todos de 90 g con sabores de verdura. Cada `GiftBox` incluye `id`, `name`, `description`, `contents`, `imageRef` y `displayOrder`.\n" #
    "\n" #
    "### `createReservation(request : CreateReservationRequest) : async Result`\n" #
    "Crea una reserva y la asocia al principal del llamador. Devuelve `#ok(Reservation)` o `#err(ReservationError)`.\n" #
    "\n" #
    "`CreateReservationRequest`:\n" #
    "- `customerName : Text` — no puede estar vacío ni solo espacios.\n" #
    "- `phone : Text` — teléfono o WhatsApp; no puede estar vacío.\n" #
    "- `item : ReservationItem` — `#flavor(id)` con `id` de 1 a 5, o `#box(id)` con `id` de 1 a 3.\n" #
    "- `quantity : Nat` — mayor que 0.\n" #
    "- `deliveryDate : Text` — fecha `YYYY-MM-DD` en hora local de Santiago (UTC-3).\n" #
    "- `notes : ?Text` — notas opcionales.\n" #
    "\n" #
    "Errores (`ReservationError`): `#emptyName`, `#emptyPhone`, `#invalidQuantity`, `#invalidDeliveryDate`, `#deliveryTooSoon`, `#unknownItem`.\n" #
    "\n" #
    "### `listMyReservations() : async [Reservation]` (query)\n" #
    "Devuelve las reservas del principal del llamador, ordenadas por `id` descendente (la más reciente primero).\n" #
    "\n" #
    "## Unidades y codificación\n" #
    "\n" #
    "- `createdAt` es un `Int` en **nanosegundos** desde la época Unix (como `Time.now()`).\n" #
    "- `deliveryDate` es texto `YYYY-MM-DD` interpretado como fecha local de Santiago (UTC-3).\n" #
    "- `id` es un `Nat` monotónico que empieza en 0.\n" #
    "- `status` de una reserva nueva es siempre `#pending`.\n" #
    "\n" #
    "## Ciclo de vida y reglas\n" #
    "\n" #
    "- La fecha de entrega debe ser al menos 24 horas posterior al momento de la llamada, medida en hora local de Santiago (UTC-3). El servidor compara la fecha `YYYY-MM-DD` con el día local de `ahora + 24 h`, de modo que una fecha que el formulario ya validó como válida siempre se acepta; si no, se devuelve `#deliveryTooSoon`.\n" #
    "- Las reservas no se pueden modificar ni cancelar desde la API; la confirmación final se coordina por WhatsApp.\n" #
    "\n" #
    "## Reintentos e idempotencia\n" #
    "\n" #
    "`createReservation` **no es idempotente**: cada llamada exitosa crea una reserva nueva con un `id` distinto. Si un reintento ocurre tras un error de red, puede duplicar la reserva; verifica con `listMyReservations` antes de reintentar.\n" #
    "\n" #
    "## OQL\n" #
    "\n" #
    "La tabla `reservation` expone las reservas con autorización `controllerOrScoped`: el controlador lee todas las filas y cada usuario autenticado lee solo las suyas (columna `owner`). Los campos `item` y `status` se exponen como texto (`\"flavor:1\"`, `\"pending\"`).\n" #
    "\n" #
    "## Errores y límites\n" #
    "\n" #
    "- Las entradas inválidas se devuelven como variantes `#err`, no como traps.\n" #
    "- No hay límite explícito de longitud en los textos; mantén los valores razonables."
  };
};
