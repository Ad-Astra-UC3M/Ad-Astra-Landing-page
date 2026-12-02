import policy from "./privacyPolicy.json";

const paragraphClassName = "mt-4 text-base leading-7 text-brand-ink/90 sm:text-lg sm:leading-8";
const listClassName = `${paragraphClassName} grid list-disc gap-2 pl-6`;
const linkClassName =
  "font-bold text-brand-primary underline decoration-brand-soft underline-offset-4 [overflow-wrap:anywhere] transition-colors hover:decoration-brand-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-4 focus-visible:ring-offset-brand-surface";

function PolicySection({ children, number, title }) {
  return (
    <section className="mt-14" aria-labelledby={`section-${number}`}>
      <h2
        className="break-words text-2xl leading-tight text-brand-primary sm:text-3xl"
        id={`section-${number}`}
      >
        {number}. {title}
      </h2>
      <div className="mt-5 h-px w-16 bg-brand-accent" aria-hidden="true" />
      {children}
    </section>
  );
}

function MailLink() {
  return (
    <a className={linkClassName} href={`mailto:${policy.privacyEmail}`}>
      {policy.privacyEmail}
    </a>
  );
}

function ExternalLink({ children, href }) {
  return (
    <a className={linkClassName} href={href}>
      {children}
    </a>
  );
}

export default function ActivitiesPrivacyPolicyPage() {
  return (
    <div className="min-h-dvh bg-brand-surface text-brand-ink">
      <article className="mx-auto max-w-3xl px-6 pb-24 pt-32 sm:px-8 sm:pt-36">
        <h1 className="max-w-3xl break-words text-3xl leading-[1.08] text-brand-primary sm:text-4xl">
          Política de privacidad de actividades
        </h1>
        <p className={paragraphClassName}>Inscripciones y participación en actividades de Ad Astra UC3M.</p>

        <div className="mt-7 grid gap-2 text-base font-bold text-brand-ink/80 sm:text-lg">
          <p>Versión {policy.version}</p>
          <p>Última actualización: {policy.lastUpdated}</p>
        </div>

        <PolicySection number="1" title="¿Quién es responsable de tus datos?">
          <p className={paragraphClassName}>
            <strong>Responsable:</strong> {policy.controller}.
            <br />
            <strong>Dirección:</strong> {policy.address}.
            <br />
            <strong>Contacto de privacidad:</strong> <MailLink />.
            <br />
            <strong>Contacto adicional:</strong>{" "}
            <a className={linkClassName} href={"mailto:" + policy.additionalEmail}>{policy.additionalEmail}</a>.
          </p>
          <p className={paragraphClassName}>
            Ad Astra decide para qué se utilizan los datos del formulario, quién puede consultarlos y durante
            cuánto tiempo se conservan. La Universidad Carlos III de Madrid apoya la actividad y mantiene su
            registro de asociaciones, pero no organiza este tratamiento ni decide sobre las respuestas del
            formulario.
          </p>
          <p className={paragraphClassName}>
            Esta versión del formulario y de las actividades está dirigida exclusivamente a personas de{" "}
            <strong>18 años o más</strong>.
          </p>
        </PolicySection>

        <PolicySection number="2" title="¿Para qué utilizaremos tus datos?">
          <p className={paragraphClassName}>Los utilizaremos para:</p>
          <ul className={listClassName}>
            <li>Recibir y tramitar tu inscripción a las actividades organizadas por Ad Astra.</li>
            <li>Comprobar los requisitos de participación y gestionar las plazas disponibles.</li>
            <li>Organizar las actividades, sesiones y turnos que hayas elegido.</li>
            <li>Enviarte confirmaciones, horarios, cambios e información práctica de esas actividades.</li>
            <li>Gestionar tu asistencia y participación.</li>
            <li>Elaborar estadísticas internas de participación y compartir resultados agregados o anonimizados.</li>
            <li>Publicar fotografías de las actividades cuando lo autorices por separado.</li>
            <li>Atender tus consultas sobre la inscripción, las actividades y la privacidad.</li>
            <li>Cumplir las obligaciones legales aplicables y atender posibles reclamaciones.</li>
          </ul>
        </PolicySection>

        <PolicySection number="3" title="¿Por qué podemos utilizar los datos?">
          <p className={paragraphClassName}>
            El tratamiento de los datos necesarios para tramitar tu inscripción, organizar la actividad y
            gestionar tu participación se basa en el{" "}
            <strong>artículo 6.1.b del Reglamento General de Protección de Datos (RGPD)</strong>.
            Al enviar el formulario, solicitas participar en las actividades que elijas.
          </p>
          <p className={paragraphClassName}>
            Las respuestas a preguntas opcionales se tratarán con tu consentimiento, conforme al{" "}
            <strong>artículo 6.1.a del RGPD</strong>. La publicación de fotografías también requerirá
            una autorización independiente, voluntaria y no premarcada. Podrás retirar cada consentimiento
            en cualquier momento sin que ello afecte a tu participación en las actividades.
          </p>
          <p className={paragraphClassName}>
            La autorización de fotografías se concede además conforme a la <strong>Ley Orgánica 1/1982</strong>,
            que protege el derecho a la propia imagen.
          </p>
          <p className={paragraphClassName}>
            Cuando necesitemos tratar información para cumplir una obligación legal, la base será el{" "}
            <strong>artículo 6.1.c del RGPD</strong>. La conservación mínima necesaria para formular, ejercer o
            defender reclamaciones se basará en el interés legítimo previsto en el{" "}
            <strong>artículo 6.1.f del RGPD</strong>.
          </p>
        </PolicySection>

        <PolicySection number="4" title="¿Qué datos utilizaremos?">
          <p className={paragraphClassName}>
            Trataremos los datos que solicite el formulario y que sean necesarios para la actividad elegida:
          </p>
          <ul className={listClassName}>
            <li>Tu nombre y apellidos.</li>
            <li>
              Tu Número de Identificación del Alumno (<strong>NIA</strong>), cuando se solicite para verificar
              tu condición de estudiante y obtener o verificar el correo institucional.
            </li>
            <li>Tu correo electrónico de contacto.</li>
            <li>Tu carrera y curso, cuando se soliciten para comprobar requisitos u organizar la actividad.</li>
            <li>Las actividades, sesiones o turnos que elijas.</li>
            <li>La información necesaria para gestionar tu asistencia y participación.</li>
            <li>Las respuestas opcionales que decidas facilitar en el formulario de la actividad.</li>
            <li>
              La fecha, hora, identificador de envío y versión de los avisos mostrados, cuando sean necesarios
              para acreditar la información facilitada y tus decisiones sobre las autorizaciones.
            </li>
            <li>Si das permiso, tu imagen en fotografías de las actividades.</li>
          </ul>
          <p className={paragraphClassName}>
            Los campos obligatorios se identificarán en el formulario. Si no facilitas los datos indispensables,
            no podremos gestionar tu inscripción. Las preguntas opcionales pueden dejarse en blanco.
          </p>
        </PolicySection>

        <PolicySection number="5" title="¿Quién podrá consultar los datos?">
          <p className={paragraphClassName}>
            Solo accederán las personas autorizadas de Ad Astra que los necesiten para organizar las actividades
            y gestionar las inscripciones. Cada equipo recibirá únicamente la información necesaria para la
            actividad de la que se encargue.
          </p>
          <p className={paragraphClassName}>
            También utilizamos proveedores tecnológicos para poder prestar el servicio:
          </p>
          <ul className={listClassName}>
            <li>
              <strong>Tally BV</strong>, con sede en Bélgica, para recoger y almacenar las respuestas del
              formulario.
            </li>
            <li>
              <strong>Airtable, operado por Formagrid Inc.,</strong> para almacenar y gestionar las respuestas del
              formulario de inscripción y la participación en las actividades.
            </li>
            <li>
              <strong>Google Workspace</strong>, para gestionar las comunicaciones por correo electrónico. La
              cuenta utilizada pertenece al entorno institucional de UC3M y está administrada por la Universidad.
            </li>
            <li>
              <strong>Vercel</strong>, para alojar la página web y sus recursos y procesar los datos técnicos
              necesarios para mostrarla.
            </li>
            <li>
              <strong>ImageKit Private Limited</strong>, para almacenar, optimizar y servir las fotografías
              autorizadas que publiquemos en la web. Cuando el navegador cargue estas imágenes, ImageKit podrá
              tratar los datos técnicos necesarios para entregarlas, como la dirección IP, la URL solicitada y
              datos del navegador.
            </li>
            <li>
              <strong>Meta Platforms Ireland Limited</strong>, cuando publiquemos una fotografía autorizada en
              Instagram <ExternalLink href={policy.instagramUrl}>{policy.instagramHandle}</ExternalLink>.
            </li>
            <li>
              <strong>LinkedIn Ireland Unlimited Company</strong>, cuando publiquemos una fotografía autorizada
              en la página de <ExternalLink href={policy.linkedinUrl}>LinkedIn de Ad Astra UC3M</ExternalLink>.
            </li>
            <li>
              <strong>TikTok Technology Limited y TikTok Information Technologies UK Limited</strong>, que TikTok
              identifica como corresponsables del tratamiento de la plataforma, cuando publiquemos una fotografía
              autorizada en la cuenta de TikTok de Ad Astra UC3M{" "}
              <ExternalLink href={policy.tiktokUrl}>{policy.tiktokHandle}</ExternalLink>.
            </li>
          </ul>
          <p className={paragraphClassName}>
            Ad Astra no entregará las respuestas a UC3M para que la Universidad las utilice con fines propios.
            No obstante, la cuenta de Google Workspace utilizada pertenece al entorno institucional administrado
            por UC3M, por lo que sus administradores autorizados pueden disponer de capacidades técnicas de
            administración conforme a las políticas de la Universidad.
          </p>
          <p className={paragraphClassName}>
            Las fotografías publicadas en la web, Instagram, LinkedIn o TikTok serán visibles públicamente. Otras
            personas podrán verlas, compartirlas o conservar copias fuera del control de Ad Astra.
          </p>
          <p className={paragraphClassName}>
            No comunicaremos tus datos a otras entidades salvo que sea necesario para prestar los servicios
            descritos, exista una obligación legal o nos hayas autorizado expresamente.
          </p>
        </PolicySection>

        <PolicySection number="6" title="Transferencias internacionales">
          <p className={paragraphClassName}>
            Algunos proveedores, como Airtable, Google, Vercel, ImageKit, Meta, LinkedIn y TikTok, utilizan
            infraestructura internacional que puede implicar el tratamiento de datos fuera del Espacio
            Económico Europeo.
          </p>
          <p className={paragraphClassName}>
            Cuando esto ocurra, las transferencias deberán contar con las garantías reconocidas por el RGPD
            que correspondan, como una decisión de adecuación o las cláusulas contractuales tipo aprobadas
            por la Comisión Europea. El Marco de Privacidad de Datos UE–EE. UU. será aplicable únicamente
            cuando la entidad destinataria esté adherida y el tratamiento esté cubierto por su certificación.
          </p>
          <p className={paragraphClassName}>
            Puedes solicitar información sobre los destinatarios, las ubicaciones de tratamiento y una copia
            o referencia de las garantías aplicables escribiendo a <MailLink />.
          </p>
        </PolicySection>

        <PolicySection number="7" title="¿Durante cuánto tiempo conservaremos los datos?">
          <ul className={listClassName}>
            <li>
              <strong>Inscripciones y participación.</strong> Conservaremos los datos mientras sean necesarios
              para gestionar las actividades elegidas y, como máximo, durante 12 meses desde la finalización
              de la última actividad a la que te hayas inscrito.
            </li>
            <li>
              <strong>NIA y datos académicos.</strong> Se eliminarán cuando dejen de ser necesarios para
              identificarte, comprobar los requisitos o gestionar tu participación, dentro del plazo anterior.
            </li>
            <li>
              <strong>Fotografías autorizadas.</strong> Podrán permanecer publicadas mientras sigan sirviendo
              para documentar y difundir las actividades y no retires tu autorización. No tienen una fecha
              automática de retirada. Si la retiras, eliminaremos la fotografía de ImageKit, solicitaremos
              la purga de sus copias en caché y la retiraremos de la web y de las cuentas oficiales que
              controlemos.
            </li>
            <li>
              <strong>Pruebas de información y consentimiento.</strong> Podremos conservar la evidencia mínima
              necesaria, con acceso restringido, durante los plazos en los que puedan surgir responsabilidades
              legales.
            </li>
          </ul>
          <p className={paragraphClassName}>
            Los resultados estadísticos anonimizados de forma irreversible podrán conservarse durante más
            tiempo porque ya no permitirán identificar a ninguna persona.
          </p>
          <p className={paragraphClassName}>
            La eliminación se aplicará a las copias controladas por Ad Astra en Tally, Airtable, Google Workspace
            y los demás sistemas utilizados. Los datos que deban conservarse por obligaciones legales o para
            atender reclamaciones tendrán acceso restringido y se utilizarán únicamente para esas finalidades.
          </p>
        </PolicySection>

        <PolicySection number="8" title="Fotografías de las actividades">
          <p className={paragraphClassName}>
            Durante las actividades podremos hacer fotografías para documentarlas y compartir lo que hacemos como asociación. Solo publicaremos imágenes en las que seas
            identificable si has marcado una autorización separada, voluntaria y no premarcada.
          </p>
          <p className={paragraphClassName}>Las publicaciones podrán aparecer en:</p>
          <ul className={listClassName}>
            <li><ExternalLink href={policy.websiteUrl}>{policy.websiteLabel}</ExternalLink>.</li>
            <li>Instagram <ExternalLink href={policy.instagramUrl}>{policy.instagramHandle}</ExternalLink>.</li>
            <li>
              Página de LinkedIn de Ad Astra UC3M:{" "}
              <ExternalLink href={policy.linkedinUrl}>{policy.linkedinLabel}</ExternalLink>.
            </li>
            <li>
              Cuenta de TikTok de Ad Astra UC3M:{" "}
              <ExternalLink href={policy.tiktokUrl}>{policy.tiktokLabel}</ExternalLink>.
            </li>
          </ul>
          <p className={paragraphClassName}>
            No vincularemos tu nombre a la fotografía salvo que te pidamos otra autorización específica. Antes
            de publicar, comprobaremos las autorizaciones y evitaremos que quienes no hayan dado permiso aparezcan
            como protagonistas o sean identificables.
          </p>
          <p className={paragraphClassName}>
            Las imágenes originales y las copias aprobadas para publicación se mantendrán separadas. Las
            fotografías publicadas serán visibles públicamente y terceras personas podrán conservar o compartir
            copias fuera del control de Ad Astra.
          </p>
          <p className={paragraphClassName}>
            Puedes retirar la autorización cuando quieras escribiendo a <MailLink />. Si puedes, indícanos el
            evento, el enlace o una descripción que nos ayude a localizar la imagen.
          </p>
          <p className={paragraphClassName}>Cuando recibamos la solicitud:</p>
          <ul className={listClassName}>
            <li>Dejaremos de hacer nuevos usos de esa fotografía.</li>
            <li>
              Eliminaremos la fotografía del proveedor de almacenamiento de imágenes.
            </li>
            <li>
              La retiraremos de la web y de las cuentas oficiales que controlemos, o recortaremos o difuminaremos
              la imagen para que dejes de ser identificable, sin dilación indebida.
            </li>
          </ul>
          <p className={paragraphClassName}>
            La retirada no convierte en ilícitos los usos realizados antes de recibirla. Tampoco podemos
            garantizar que desaparezcan las copias guardadas o publicadas por terceras personas fuera de nuestro
            control.
          </p>
        </PolicySection>

        <PolicySection number="9" title="¿Se tomarán decisiones automáticas?">
          <p className={paragraphClassName}>
            No se tomarán decisiones basadas únicamente en tratamientos automatizados ni se elaborarán perfiles
            automatizados. La gestión de las inscripciones y la participación estará a cargo de personas
            autorizadas de Ad Astra.
          </p>
        </PolicySection>

        <PolicySection number="10" title="Tus derechos">
          <p className={paragraphClassName}>Puedes pedirnos:</p>
          <ul className={listClassName}>
            <li>Acceso a los datos que tenemos sobre ti.</li>
            <li>Rectificación de datos incorrectos.</li>
            <li>Supresión de los datos cuando corresponda.</li>
            <li>Limitación u oposición al tratamiento en los casos previstos legalmente.</li>
            <li>Portabilidad cuando resulte aplicable.</li>
            <li>Retirada del consentimiento para fotografías o cualquier otra opción voluntaria.</li>
          </ul>
          <p className={paragraphClassName}>
            Para ejercerlos, escribe a <MailLink /> y dinos qué necesitas. Solo solicitaremos información
            adicional para confirmar tu identidad cuando sea razonablemente necesario. Como regla general,
            responderemos en el plazo máximo de un mes.
          </p>
          <p className={paragraphClassName}>
            También puedes presentar una reclamación ante la{" "}
            <ExternalLink href="https://www.aepd.es">Agencia Española de Protección de Datos</ExternalLink>.
          </p>
          <p className={paragraphClassName}>
            Cuando el tratamiento se base en tu consentimiento, podrás retirarlo en cualquier momento. La retirada
            no afectará a la licitud del tratamiento realizado anteriormente.
          </p>
        </PolicySection>

        <PolicySection number="11" title="Cómo protegemos la información">
          <p className={paragraphClassName}>
            El acceso a Airtable, Google Workspace e ImageKit estará limitado a las personas autorizadas.
            La cuenta de ImageKit estará controlada por Ad Astra. Utilizaremos autenticación en dos pasos siempre
            que esté disponible y revisaremos los permisos cuando cambien los responsables de la asociación. Las
            fotografías originales estarán separadas de las copias aprobadas para publicación. No compartiremos
            bases completas ni datos de participantes a través de canales no autorizados.
          </p>
        </PolicySection>

        <PolicySection number="12" title="Cambios en esta política">
          <p className={paragraphClassName}>
            Actualizaremos esta política si cambian el formulario, las finalidades, los proveedores o el
            funcionamiento de las actividades. La versión vigente estará disponible en{" "}
            <ExternalLink href={policy.privacyPolicyUrl}>{policy.privacyPolicyLabel}</ExternalLink>.
          </p>
        </PolicySection>
      </article>
    </div>
  );
}
