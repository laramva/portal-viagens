import Link from "next/link";
import styles from "./CardDestino.module.css";
import type { Destino } from "@/data/destinos";

type Props = {
  destino: Destino;
};

export default function CardDestino({ destino }: Props) {
  return (
    <Link href={`/destinos/${destino.id}`} className={styles.card}>
      <div className={styles.media}>
        <img className={styles.img} src={destino.imagem} alt={destino.nome} />
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{destino.nome}</h3>
        <p className={styles.resumo}>{destino.resumo}</p>

        <div className={styles.meta}>
          <span>{destino.duracaoDias} dias</span>
          <span>{destino.nivel}</span>
          <span>R$ {destino.preco}</span>
        </div>
      </div>
    </Link>
  );
}
