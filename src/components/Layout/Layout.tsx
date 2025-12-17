import Link from "next/link";
import styles from "./Layout.module.css";

type Props = {
  children: React.ReactNode;
  variant?: "default" | "overlay";
};

export default function Layout({ children, variant = "default" }: Props) {
  const isOverlay = variant === "overlay";

  return (
    <div className={styles.page}>
      <header className={isOverlay ? styles.headerOverlay : styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.logo}>Aurora Trips</div>

          <nav className={styles.nav}>
            <Link href="/">Início</Link>
            <Link href="/destinos">Destinos</Link>
          </nav>
        </div>
      </header>

      <main className={isOverlay ? styles.mainOverlay : styles.main}>
        {children}
      </main>

      {!isOverlay && (
        <footer className={styles.footer}>© 2025 • Portal de Viagens</footer>
      )}
    </div>
  );
}
