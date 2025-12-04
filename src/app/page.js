import Image from "next/image";
import styles from "./page.module.css";
import Header from "@/components/HeaderVisitor";
import Footer from "@/components/footer";
//import Escudo from "@/components/iconos/escudo";

export default function Home() {
  return (
    
    
    
    <div className="page">
      <Header
       user={{
        name: "Max Sanchez",
        avatar: "https://ui-avatars.com/api?name=Max+Sanchez",
      }}
//  onLogout={() => alert("Cerrar sesión")}
      />
      <main>
       
        <div >
          
          <h1>Ambulante</h1>
          <p>
        
              Apoyamos el cine documental como un dispositivo de transformación social.
          </p>
              <button label="Leer más" className="readMoreButton"/>
          <p>
          Ambulante
          </p>
          <p>
          Apoyamos el cine documental como un dispositivo de transformación social.
          </p>

        </div>
      
        <div className="advicesContainer">
          <div className="infoContainer">
            Ahora en Ambulante
            Descubre nuestras últimas noticias, textos y contenidos.
          </div>
          <div className="gridContainer">
              <div className="bigGridContainer">
              <div className="headerAdvice "></div>
              <div className="infoNew">
                <h1>Texto de prueba</h1>
              </div>
              <div>
                  <h1 className="exploreButton">Ir a la publicación</h1>
              </div>
              </div>
              <div className="bigGridContainer">
              <div className="headerAdvice "></div>
              <div className="infoNew">
                <h1>Texto de prueba</h1>
              </div>
              <div>
                  
                  <h1 className="exploreButton">Ir a la publicación</h1>
              </div>
              </div>
              <div className="smallGridContainer">

              <div className="footerNew"></div>
              <div>
                  
                  <h1 className="exploreButton">Ir a la publicación</h1>
              </div>
              </div>
              <div className="smallGridContainer">
                
              </div>
              <div className="smallGridContainer">
                
              </div>
              <div className="smallGridContainer">
                
              </div>
          </div>

        </div>
        <div className="scheduleContainer">
          <div className="infoContainer">
            <h1>Nuestros programas</h1>
            <p>
              
              Nuestra misión es movilizar espacios de encuentro y acción colectiva para construir otros mundos a través del documental. Conoce cómo lo hacemos.
            </p>
          </div>
          <div className="selectorsContainer">
            <div className="selectorContainer">
                <div>
                  <h1> Ambulante</h1>
                  <p className="titleWithColour">Gira</p>
                </div>
                <div>
                  <p className="selectorInfo">Conoce más de nuestra Gira de cine itinerante.</p>
                </div>
                <div className="exploreButton">
                  <p>Explora</p>
                </div>
            </div>
            <div className="selectorContainer">
                <div>
                  <h1> Ambulante</h1>
                  <p className="titleWithColour">Presenta</p>
                </div>
                <div>
                  <p className="selectorInfo">Circuito de exhibición de cine documental desde el quehacer colaborativo</p>
                </div>
                <div className="exploreButton">
                  <p>Explora</p>
                </div>
            </div>
            <div className="selectorContainer">
                <div>
                  <h1> Ambulante</h1>
                  <p className="titleWithColour">Más Allá</p>
                </div>
                <div>
                  <p className="selectorInfo">
                    Proyecto de capacitación en producción documental
                  </p>
                </div>
                <div className="exploreButton">
                  <p>Explora</p>
                </div>
            </div>
            <div className="selectorContainer">
                <div>
                  <h1> Ambulante</h1>
                  <p className="titleWithColour">Ediciones</p>
                </div>
                <div>
                  <p className="selectorInfo">
                    Obras fundamentales para expandir la cultura del cine
                  </p>
                </div>
                <div className="exploreButton">
                  <p>Explora</p>
                </div>
            </div>
            <div className="selectorContainer">
                <div>
                  <h1> Ambulante</h1>
                  <p className="titleWithColour">Vivero</p>
                </div>
                <div>
                  <p className="selectorInfo">
                    Formación en prácticas documentales audiovisuales
                  </p>
                </div>
                <div className="exploreButton">
                  <p>Explora</p>
                </div>
            </div>
          </div>

        </div>
        <div className="catalogContainer">
          <div className="catalogImage">
            <div>
              <div className="infoContainer">
              <p>
              Conoce las películas que han pasado por Ambulante
                Descrubre por temáticas, años, países y más
              </p>
              </div>
              <div className="catalogButton">
              <button label="Explorar catálogo"className="readMoreButton"/>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer/>
    </div>
  
  );
}
