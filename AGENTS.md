# Project Guidance

## User Preferences

- Idioma español en toda la interfaz
- Estética botánica cálida y minimalista con titulares serif
- Paleta off-white, verde salvia/verde bosque y beige cálido
- Botones tipo píldora verde oscuro, iconos de línea fina y mucho aire
- Las preparaciones de 90 g están enfocadas en verduras como beterraga, zapallo, zanahoria y otras verduras
- La cobertura de entrega es el sector oriente de Santiago: Providencia, Vitacura y Las Condes

## Accepted Requirements

- Las preparaciones de 90 g están enfocadas en verduras como beterraga, zapallo, zanahoria y otras verduras
- El eyebrow del hero queda solo como «Pastelería botánica», sin ciudad
- Imágenes de sabores y cajas regeneradas fieles a sus descripciones
- Cobertura de entrega en el sector oriente de Santiago: Providencia, Vitacura y Las Condes
- Corregir que una reserva válida no se completa con su confirmación

## Verified Commands

- **typecheck**: `pnpm typecheck`
- **fix**: `pnpm fix`
- **build**: `pnpm build`

## Learnings

- TanStack Router v1.131: useParams({ from: '/sabores/$slug' }) types the slug param; routes registered via createRoute + addChildren.
- Navigation scrolls to home section ids colecciones, sobre-komorebi, filosofia, como-funciona, faq, reservar and contacto; sections use scroll-mt-24 for the fixed nav.
- createReservation returns {__kind__:'ok'|'err'}; map ReservationError variants to Spanish messages and build the WhatsApp link from formatReservationSummary.
- A mixin's top-level let is stable state; mark static catalog arrays `transient let` to avoid persistence.
- Motoko variant tag args must be parenthesized, e.g. trim(#predicate(Char.isWhitespace)); chaining .size() directly after trim is a syntax error.
- OQL Entity.manual needs an explicit .payload(name, extract) per column; .toEntity auto-derives but manual does not.
- A disabled TanStack Query reports isLoading=false with undefined data; gate loading UI on isPending to avoid a flash of the not-found state.
- Backend catalog imageRef paths (/assets/flavors/*.jpg, /assets/boxes/*.jpg) do not exist under public/; resolve card images by slug to /assets/generated/flavor-*.dim_900x900.jpg and fall back to /assets/images/placeholder.svg with an onError handler.
- Native date inputs can receive malformed segment-typed values in automation; normalize onChange to strict YYYY-MM-DD and discard invalid calendar dates.
- El número de WhatsApp del negocio vive solo en WHATSAPP_NUMBER (src/frontend/src/lib/reservation.ts); Footer y FinalCta derivan los dígitos con replace(/[^\d]/g,'') para armar https://wa.me/<digits>.
- buildWhatsAppLink elimina los caracteres no numéricos, así que un número formateado como '+56 9 5260 8723' produce wa.me/56952608723.
- FlavorDetail.tsx FLAVOR_IMAGES keys must match backend slugs exactly (matcha-y-yuzu, frutos-rojos-y-rosas, citricos-y-amapola, chocolate-y-avellana, pistacho-y-frambuesa); a one-character drift silently falls back to a single image for every flavor.
- The e2e tester keeps saved flow specs across drafts; a saved flow that asserts old catalog copy (for example 'Matcha y Yuzu') fails on strict replay after a content change, so restate that flow's steps and checks in the next localQa contract.
- ReservationForm: the date input must store the raw value and normalize only at submit; normalizing on every onChange wipes the value mid-typing and the form then rejects a valid date.
- minDate must be computed per render and reused for both the date input's min and validate(), so the advertised minimum and the submit check never diverge.
- The backend compares the delivery date against the local (UTC-3) day of now+24h; the form must use the same frame.
- CollectionGrid and FlavorDetail share the same 900x900 flavor-*.jpg files; keys stay the backend slugs, only the path values change.
- Delivery coverage copy lives in three places: HowItWorks INFO, FaqSection FAQS and ReservationForm bullet list; keep them in sync.
- The e2e tester's clock can differ from the real date, so a flow that types 'two days from today' may submit a past date and be rejected by the 24h rule.
