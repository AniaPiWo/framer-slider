import Hero from "./components/Hero";
import styles from "./App.module.scss";

const App = () => {
  return (
    <main className={styles.container}  >
      <Hero />
    </main>
  );
};

export default App;
