import styles from "./Term.module.css";
import TermElements from './TermElements';
import TermInput from './TermInput';
import { GlobalVars } from './TerminalUtils';

export default function App() {
  return (
    <div>
      <div className={styles.container}>
        <div className={styles.terminal} id='termscroller'>
          <TermElements elems={GlobalVars.tte} />
          <TermInput />
        </div>
      </div>
      <div className={styles.creditroll}>
        Baseado no Termfolio, por <a href="https://github.com/Anindya-Prithvi/termfolio" target="_blank">Anindya Prithvi</a>
      </div>
    </div>
  );
}
