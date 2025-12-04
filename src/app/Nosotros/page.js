import Image from "next/image";
//import styles from "./page.module.css";
import Header from "@/components/HeaderVisitor";
//import Escudo from "@/components/iconos/escudo";
import Footer from "@/components/footer";
export default function Home() {
  return (
  
    <>
      <Header
      
        user={{
          name: "Max Sanchez",
          avatar: "https://ui-avatars.com/api?name=Max+Sanchez",
        }}
      //  onLogout={() => alert("Cerrar sesión")}
      />
      <main>
       
        <div >
          <div className="ImagenNosotros">
            <Image src="/next.svg"
            alt="Next.js logo"
            width={100}
            height={20}
            priority/>
          </div>
          <div className="sobreNosotros">
            SobreNosotros
            <div>
              <div>
              <p>facebook</p>
              <p>insta</p>
              <p>x</p>
              </div>
        
          </div>
          </div>
          <div className="descripcion">
            <p>
            Ambulante es una organización sin fines de lucro dedicada a apoyar y difundir el cine documental como dispositivo de transformación cultural y social en México y Centroamérica. Fundada en 2005 por Gael García Bernal, Diego Luna y Elena Fortes, y dirigida actualmente por Itzel Martínez del Cañizo, Ambulante busca crear espacios colectivos de encuentro y de acción para construir alternativas de mundo a través del documental.

Entre sus diversas labores, Ambulante identifica y viaja a lugares con ofertas limitadas de exhibición y formación en cine documental, donde impulsa el intercambio cultural, promueve la participación y la actitud crítica e informada, y abre nuevos caminos de reflexión.
</p>
<h4>MISIÓN</h4>
<p>Movilizamos espacios de encuentro y acción colectiva para construir otros mundos a través del documental.
</p>
<h4>VISIÓN</h4>
<p>Construir juntos una sociedad más crítica, empática, abierta y comprometida.</p>

<h4>NUESTRO OBJETIVO</h4>
<p>Las expresiones documentales, a través de voces diversas, estrategias de acompañamiento y espacios de encuentro estimulan cambios culturales a favor de la construcción de una sociedad más justa y plural.

Ambulante es: una Gira, un circuito de exhibición, una escuela, una editorial y más.</p>

<Image src="/next.svg"
            alt="Next.js logo"
            width={100}
            height={20}
            priority/>

<p>Ambulante Gira de Documentales: La Gira es nuestro proyecto más icónico, un espacio de exhibición único en el mundo.

Ambulante Presenta: Circuito de exhibición de cine documental desde el quehacer colaborativo.

Ambulante Más Allá: Escuela de cine itinerante. Programa de capacitación en producción documental que tiene como objetivo formar nuevos realizadores provenientes de diversos rincones de México y América Latina.

Ambulante Ediciones: Obras para expandir la cultura del cine. Una constelación de temas, viajes y diálogos que la Gira Ambulante ya creó.
            </p>
           
            <h1>

            </h1>
          </div>

         
        </div>
        <div >
          
        </div>
      </main>
      <Footer>

      </Footer>
    </>
  );
}
