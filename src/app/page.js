import Image from "next/image";
import styles from "./page.module.css";
import Header from "@/components/HeaderVisitor";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className={styles.page}>
      <Header
        user={{
          name: "Max Sanchez",
          avatar: "https://ui-avatars.com/api?name=Max+Sanchez",
        }}
      />
      
      <main>
        <div className={styles.heroSection}>
          <Image
            src = "https://amnoticias.com.mx/images/0hjbsdunras.gif"
            fill
            style = {{ objectFit: "cover" }}
            className = {styles.bgGif}
            unoptimized
            />
          <h1>Ambulante</h1>
          <p>
            Apoyamos el cine documental como un dispositivo de transformación social.
          </p>
          <button className={styles.readMoreButton}>Leer más</button>
        </div>

        {/* Sección Noticias */}
        <div className={styles.advicesContainer}>
          <div className={styles.infoContainer}>
            <h2>Ahora en Ambulante</h2>
            <p>Descubre nuestras últimas noticias, textos y contenidos.</p>
          </div>
          
          <div className={styles.gridContainer}>
            {/* Noticia Grande 1 */}
            <div className={styles.bigGridContainer}>
              <div className={styles.headerAdvice}></div>
              <div className={styles.infoNew}>
                <h1>Convocatoria 2025</h1>
              </div>
              <div>
                <h1 className={styles.exploreButton}>Ir a la publicación</h1>
              </div>
            </div>

            {/* Noticia Grande 2 */}
            <div className={styles.bigGridContainer}>
              <div className={styles.headerAdvice}></div>
              <div className={styles.infoNew}>
                <h1>Resultados Vivero</h1>
              </div>
              <div>
                <h1 className={styles.exploreButton}>Ir a la publicación</h1>
              </div>
            </div>

            {/* Noticias Pequeñas */}
            <div className={styles.smallGridContainer}>
              <div className={styles.footerNew}></div>
              <div>
                <h1 className={styles.exploreButton}>Ir a la publicación</h1>
              </div>
            </div>
            <div className={styles.smallGridContainer}>
               <div className={styles.footerNew}></div>
               {/* Contenido extra */}
            </div>
            <div className={styles.smallGridContainer}>
               <div className={styles.footerNew}></div>
               {/* Contenido extra */}
            </div>
          </div>
        </div>

        {/* Sección Programas */}
        <div className={styles.scheduleContainer}>
          <div className={styles.infoContainer}>
            <h1>Nuestros programas</h1>
            <p>
              Nuestra misión es movilizar espacios de encuentro y acción colectiva para construir otros mundos a través del documental.
            </p>
          </div>
          
          <div className={styles.selectorsContainer}>
            {/* Tarjeta Gira */}
            <div className={styles.selectorContainer}>
              <div>
                <h1>Ambulante</h1>
                <p className={styles.titleWithColour}>Gira</p>
              </div>
              <div>
                <p className={styles.selectorInfo}>Conoce más de nuestra Gira de cine itinerante.</p>
              </div>
              <div className={styles.exploreButton}>
                <p>Explora</p>
              </div>
            </div>

            {/* Tarjeta Presenta */}
            <div className={styles.selectorContainer}>
              <div>
                <h1>Ambulante</h1>
                <p className={styles.titleWithColour}>Presenta</p>
              </div>
              <div>
                <p className={styles.selectorInfo}>Circuito de exhibición de cine documental.</p>
              </div>
              <div className={styles.exploreButton}>
                <p>Explora</p>
              </div>
            </div>

            {/* Tarjeta Más Allá */}
            <div className={styles.selectorContainer}>
              <div>
                <h1>Ambulante</h1>
                <p className={styles.titleWithColour}>Más Allá</p>
              </div>
              <div>
                <p className={styles.selectorInfo}>Capacitación en producción documental.</p>
              </div>
              <div className={styles.exploreButton}>
                <p>Explora</p>
              </div>
            </div>
            
            {/* Tarjeta Ediciones */}
            <div className={styles.selectorContainer}>
               <div>
                <h1>Ambulante</h1>
                <p className={styles.titleWithColour}>Ediciones</p>
              </div>
               <div>
                  <p className={styles.selectorInfo}>Obras fundamentales.</p>
               </div>
               <div className={styles.exploreButton}>
                  <p>Explora</p>
               </div>
            </div>
          </div>
        </div>

        {/* Sección Catálogo */}
        <div className={styles.catalogContainer}>
          <div className={styles.catalogImage}>
            <div>
              <div className={styles.infoContainer} style={{border: 'none'}}>
                <p>
                  Conoce las películas que han pasado por Ambulante. Descubre por temáticas, años, países y más.
                </p>
              </div>
              <div className={styles.catalogButton}>
                <button className={styles.readMoreButton}>Explorar catálogo</button>
              </div>
            </div>
          </div>
        </div>

      </main>
      <Footer />
    </div>
  );
}
