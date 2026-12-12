import { CRM_CASE_PATH } from "../../shared/crm-portfolio.js";
import { portfolioPaths } from "../../shared/portfolio.js";

type Question = { q: string; a: string; link?: [href: string, label: string] };
type Topic = { topic: string; items: Question[] };
const { projects, capabilities, process, contact } = portfolioPaths;
const gym = "/proyectos/gymflow";
const cms = "/proyectos/plataforma-bz";

export const commercialFaq: Record<string, Topic> = {
  "/": {
    topic: "Trabajar con BZ Creators",
    items: [
      {
        q: "¿Qué tipo de software desarrolla BZ Creators?",
        a: "Desarrollamos aplicaciones web a medida, plataformas de gestión y automatizaciones con IA. Por ejemplo, construimos un CRM para equipos que atienden varias marcas y un sistema para controlar el ingreso de socios a un gimnasio.",
        link: [projects, "Explorar los proyectos"],
      },
      {
        q: "¿Pueden conectar las herramientas que ya usa mi equipo?",
        a: "Sí. Revisamos qué datos necesita cada sistema y qué conexiones permite su API. Si hoy copiás datos de una herramienta a otra, ese recorrido es un buen punto de partida.",
        link: [capabilities, "Ver servicios de integración"],
      },
      {
        q: "¿Puedo probar una demo antes de pedir una reunión?",
        a: "Sí, desde el navegador y sin crear una cuenta. En BZ Management podés pasar una conversación automática a un operador y ensayar una respuesta con datos de ejemplo.",
        link: [CRM_CASE_PATH + "#demo", "Probar BZ Management"],
      },
      {
        q: "¿Cómo pido un presupuesto para mi proyecto?",
        a: "Contanos qué tarea querés mejorar, quién la hace y qué herramientas usa. Con esa información podemos definir qué incluir en la primera versión y qué integraciones habría que cotizar.",
        link: [contact, "Consultar por mi proyecto"],
      },
    ],
  },
  [projects]: {
    topic: "Elegir una demo",
    items: [
      {
        q: "¿Qué demo me sirve si atiendo consultas de varias marcas?",
        a: "Probá BZ Management. Cambiá de marca en la bandeja y vas a ver cómo cada una conserva su historial cuando un operador toma la conversación.",
        link: [CRM_CASE_PATH + "#demo", "Probar la bandeja multimarca"],
      },
      {
        q: "¿Dónde puedo probar un sistema de acceso para mi gimnasio?",
        a: "En GymFlow podés verificar la membresía de dos socios de ejemplo y comparar qué ve recepción cuando una cuota está al día o vencida.",
        link: [gym + "#demo", "Verificar un acceso en GymFlow"],
      },
      {
        q: "¿Qué proyecto muestra cómo publicar contenido sin tocar código?",
        a: "Plataforma BZ muestra cómo un equipo editorial puede pasar una nota de borrador a publicada. El caso también explica cómo gestionamos los comentarios y el catálogo de código abierto.",
        link: [cms + "#demo", "Probar la publicación de una nota"],
      },
    ],
  },
  [capabilities]: {
    topic: "Desarrollo e integraciones",
    items: [
      {
        q: "¿Puedo encargar una primera versión de mi aplicación?",
        a: "Sí. Para definir un producto mínimo viable (MVP) elegimos una tarea que el usuario pueda completar de principio a fin. Primero la probamos en un prototipo y después desarrollamos esa versión.",
        link: [process, "Conocer las etapas de desarrollo"],
      },
      {
        q: "¿Se puede automatizar la atención sin perder el trato personal?",
        a: "Sí. Podemos definir qué consultas atiende un agente de IA y cuándo interviene una persona. En la demo del CRM podés tomar un chat automático y continuar con el historial a la vista.",
        link: [CRM_CASE_PATH + "#demo", "Probar el paso a atención manual"],
      },
      {
        q: "¿Qué necesitan para evaluar una integración con mi sistema?",
        a: "El nombre de cada herramienta, qué datos querés mover y cuándo deberían actualizarse. Si tenés documentación pública de la API, compartí el enlace. No hace falta enviar contraseñas ni claves.",
        link: [contact, "Consultar una integración"],
      },
    ],
  },
  [process]: {
    topic: "Alcance y entregas",
    items: [
      {
        q: "¿Podemos empezar si todavía no tengo una especificación técnica?",
        a: "Sí. Traé un ejemplo de cómo trabaja hoy tu equipo y dónde se traba. En la primera conversación definimos el problema, los usuarios y el alcance inicial.",
        link: [contact, "Coordinar una conversación"],
      },
      {
        q: "¿Qué puedo revisar antes de que empiece el desarrollo?",
        a: "Podés recorrer un prototipo con tu equipo y señalar pasos que faltan o sobran. Por ejemplo, para una recepción de gimnasio conviene probar tanto el ingreso válido como la membresía vencida.",
        link: [gym + "#demo", "Comparar los dos recorridos"],
      },
      {
        q: "¿Cuánto tarda desarrollar una plataforma a medida?",
        a: "El plazo depende de las funciones de la primera versión, las integraciones y las pruebas necesarias. Si tenés una fecha objetivo, contanos qué debe funcionar para ese día para evaluar el alcance.",
        link: [contact, "Consultar plazos para mi proyecto"],
      },
    ],
  },
  [contact]: {
    topic: "Presupuesto y primera llamada",
    items: [
      {
        q: "¿Qué escribo para pedir una cotización?",
        a: "Describí el problema con un ejemplo. Podés escribir «Atendemos tres marcas por WhatsApp y queremos que cada operador vea el historial de su marca». Sumá las herramientas que usan y cualquier fecha importante.",
        link: ["#contacto", "Volver al formulario"],
      },
      {
        q: "¿Al completar el formulario ya queda reservada la llamada?",
        a: "El formulario abre WhatsApp con un mensaje preparado. Revisalo y envialo para que podamos acordar un horario. Solo el nombre es obligatorio.",
      },
      {
        q: "¿Cómo pido una demo para mi equipo?",
        a: "Indicá en el mensaje qué producto te interesa y qué tarea quieren probar. También podés recorrer las demos interactivas de los proyectos sin coordinar una llamada.",
        link: [projects, "Elegir un proyecto"],
      },
    ],
  },
  [CRM_CASE_PATH]: {
    topic: "BZ Management",
    items: [
      {
        q: "¿BZ Management sirve para gestionar varias marcas con un solo equipo?",
        a: "Sí. El CRM separa los contactos, las conversaciones y las campañas de cada marca. En la demo podés alternar entre Taller Norte y Patio Estudio para comparar sus bandejas.",
        link: ["#demo", "Probar el cambio de marca"],
      },
      {
        q: "¿Cómo pasa un chat de WhatsApp de la atención automática a una persona?",
        a: "El operador elige «Tomar conversación», lee el historial y responde desde la bandeja de esa marca. En esta demo la respuesta queda en la pantalla y no se envía por WhatsApp.",
      },
      {
        q: "¿Cómo consulto si el CRM se adapta a mi operación?",
        a: "Contanos cuántas marcas atienden, quién responde hoy y en qué momento debería intervenir una persona. Con ese ejemplo podemos revisar qué conexiones necesita tu equipo.",
        link: [contact, "Consultar por BZ Management"],
      },
    ],
  },
  [gym]: {
    topic: "GymFlow",
    items: [
      {
        q: "¿Cómo puede recepción saber si un socio tiene la cuota al día?",
        a: "GymFlow reúne la ficha del socio, el estado de su membresía y el registro de ingresos. En la demo elegí un socio y pulsá «Verificar acceso» para ver si puede pasar o necesita renovar.",
        link: ["#demo", "Probar el control de acceso"],
      },
      {
        q: "¿GymFlow también permite gestionar ventas y reservas?",
        a: "Sí. El sitio de GymFlow muestra las pantallas de punto de venta y reservas. La demo de esta página se concentra en el control de ingreso.",
        link: ["https://gymflow.one/#producto", "Ver las pantallas de GymFlow"],
      },
      {
        q: "¿Qué datos necesitan para evaluar el sistema para mi gimnasio?",
        a: "Contanos cómo registrás las altas, las renovaciones y los ingresos, y si ya usás otro sistema. Para la primera consulta alcanza con describir el proceso sin compartir datos de socios.",
        link: [contact, "Consultar por GymFlow"],
      },
    ],
  },
  [cms]: {
    topic: "Plataforma BZ",
    items: [
      {
        q: "¿Puede mi equipo publicar artículos sin depender de un desarrollador?",
        a: "Sí. Con el gestor de contenidos de Plataforma BZ, el equipo edita y publica notas desde un panel. En la demo podés publicar una nota de ejemplo y devolverla a borrador sin modificar la bitácora real.",
        link: ["#demo", "Probar el flujo editorial"],
      },
      {
        q: "¿Se pueden gestionar los comentarios y el catálogo desde el mismo panel?",
        a: "Sí. En Plataforma BZ moderamos los comentarios de la bitácora y administramos las fichas de OpenSource con su descripción y enlace al repositorio de GitHub.",
        link: ["https://opensource.bzcreators.com.ar", "Visitar OpenSource"],
      },
      {
        q: "¿Cómo pido un sitio con un panel para mis propios contenidos?",
        a: "Compartí un ejemplo del contenido que querés publicar, quién lo va a editar y qué necesita ver el público. Eso nos permite definir qué campos y acciones incluir en el panel.",
        link: [contact, "Consultar por un sitio administrable"],
      },
    ],
  },
};
