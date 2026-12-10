import { useLayoutEffect, useState, type JSX } from 'react'
import { GlobalVars } from './TerminalUtils';
import styles from "./Term.module.css";

type TermElementsProps = {
    elems: JSX.Element[];
};

const TermElements = ({ elems }: TermElementsProps) => {
    const [tste, setTste] = useState<JSX.Element[]>(elems);
    GlobalVars.outputsetter = setTste;
    GlobalVars.tte = tste;

    useLayoutEffect(() => {
        const terminal = document.getElementById("termscroller");
        if (terminal) terminal.scrollTop = terminal.scrollHeight;
    }, [tste]);

    // console.log(tste.map(item => item.props.children));

    return (
        <div className={styles.termelements}>
            {tste.map((item, index) => <div key={index}>{item}</div>)}
        </div>
    )
}

export default TermElements;