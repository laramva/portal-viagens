import { useState } from "react";
import Layout from "@/components/Layout/Layout";
import CardDestino from "@/components/CardDestino/CardDestino";
import { destinos } from "@/data/destinos";
import styles from "./Destinos.module.css";

export default function DestinosPage() {
  const [busca, setBusca] = useState("");

  const destinosFiltrados = destinos.filter((destino) => {
    const termo = busca.toLowerCase();

    return (
      destino.nome.toLowerCase().includes(termo) ||
      destino.resumo.toLowerCase().includes(termo) ||
      destino.descricao.toLowerCase().includes(termo)
    );
  });

  return (
    <Layout>
      <section className={styles.page}>
        <div className={styles.container}>
          <header className={styles.header}>
            <h1 className={styles.title}>Destinos</h1>
            <p className={styles.subtitle}>
              Encontre roteiros pelo destino, estilo de viagem ou paisagem.
            </p>

            <form
              className={styles.form}
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="text"
                placeholder="Buscar destino"
                className={styles.input}
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
              />
            </form>
          </header>

          <div className={styles.grid}>
            {destinosFiltrados.length > 0 ? (
              destinosFiltrados.map((destino) => (
                <CardDestino key={destino.id} destino={destino} />
              ))
            ) : (
              <p className={styles.empty}>
                Nenhum destino encontrado para sua busca.
              </p>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
}
