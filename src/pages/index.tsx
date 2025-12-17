import Link from "next/link";
import Layout from "@/components/Layout/Layout";
import styles from "./Home.module.css";

export default function Home() {
  return (
    <Layout variant="overlay">
      <section className={styles.hero}>
        <div className={styles.overlay} />

        <div className={styles.inner}>
          <div className={styles.content}>
            <h2 className={styles.title}>Roteiros cuidadosamente planejados</h2>

            <p className={styles.subtitle}>
              Viagens com valores claros, experiências selecionadas e destinos memoráveis.
            </p>

            <div className={styles.actions}>
              <Link href="/destinos" className={styles.button}>
                Destinos
              </Link>

              <Link href="/destinos#roteiros" className={styles.buttonSecondary}>
                Ver roteiros
              </Link>
            </div>
          </div>

          <div className={styles.glassBar}>
            <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
              <div className={styles.field}>
                <div className={styles.label}>Destino</div>
                <input className={styles.input} placeholder="Kyoto, Paris, Patagônia" />
              </div>

              <div className={styles.field}>
                <div className={styles.label}>Orçamento</div>
                <input className={styles.input} placeholder="Ex: 5000" />
              </div>

              <div className={styles.field}>
                <div className={styles.label}>Estilo</div>
                <input className={styles.input} placeholder="Natureza, cultura, praia" />
              </div>

              <button className={styles.submit} type="submit">
                Buscar
              </button>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
}
