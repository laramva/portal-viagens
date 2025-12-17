import { useRouter } from "next/router";
import Layout from "@/components/Layout/Layout";
import { destinos } from "@/data/destinos";
import styles from "./Destino.module.css";

export default function DestinoDetalhe() {
  const router = useRouter();
  const { id } = router.query;

  const destino = destinos.find((d) => d.id === id);

  if (!destino) {
    return (
      <Layout>
        <div className={styles.page}>
          <div className={styles.container}>
            <h2 className={styles.title}>Destino não encontrado</h2>
            <p className={styles.lead}>
              Volte para a página de destinos e selecione um item válido.
            </p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className={styles.page}>
        <div className={styles.container}>
          <section className={styles.hero}>
            <div className={styles.textCard}>
              <h1 className={styles.title}>{destino.nome}</h1>
              <p className={styles.lead}>{destino.descricao}</p>
            </div>

            <aside className={styles.heroCard}>
              <img
                className={styles.heroImage}
                src={destino.imagem}
                alt={destino.nome}
              />

              <div className={styles.heroMeta}>
                <div className={styles.badges}>
                  <span className={styles.badge}>{destino.duracaoDias} dias</span>
                  <span className={styles.badge}>{destino.nivel}</span>
                  <span className={styles.badge}>{destino.melhorEpoca}</span>
                </div>

                <div className={styles.price}>R$ {destino.preco}</div>
              </div>
            </aside>
          </section>

          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>Destaques</h3>
            <div className={styles.glass}>
              <ul className={styles.list}>
                {destino.destaques.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>Roteiro por dias</h3>
            <div className={styles.days}>
              {destino.roteiro.map((dia) => (
                <div key={dia.titulo} className={styles.glass}>
                  <div className={styles.dayTitle}>{dia.titulo}</div>
                  <ul className={styles.list}>
                    {dia.atividades.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>Informações</h3>

            <div className={styles.grid2}>
              <div className={styles.glass}>
                <h4 className={styles.sectionTitle} style={{ fontSize: 16 }}>
                  Inclusos
                </h4>
                <ul className={styles.list}>
                  {destino.inclusos.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>

              <div className={styles.glass}>
                <h4 className={styles.sectionTitle} style={{ fontSize: 16 }}>
                  Não inclusos
                </h4>
                <ul className={styles.list}>
                  {destino.naoInclusos.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
}
