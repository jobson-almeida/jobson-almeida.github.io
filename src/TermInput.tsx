import { useEffect, useState } from 'react';
import { extractCommand, getColored, getHelp, getStatRepository, GlobalVars, navigateHistory } from './TerminalUtils';
import styles from "./Term.module.css";
import { j_ob } from './thejson';
import Fastfetch from './Fastfetch';

const TermInput = () => {
    const [visname, setVisname] = useState(GlobalVars.visitorname)
    GlobalVars.visnamesetter = setVisname;

    useEffect(() => {
        window.addEventListener("keydown", keyboardListener);
        return () => window.removeEventListener("keydown", keyboardListener);
    }, []);

    return (
        <div className={styles.terminalcontainer}>
            <span style={{ fontWeight: 'bold' }}>
                {getColored(`${visname}@computer`, "#259c66")}
            </span>
            {getColored(":", "#D0CFCC")}
            {getColored("~", "#12488B")}
            {getColored("$ ", "#D0CFCC")}
            <span className={styles.terminput} id='terminput'></span>
            <div className={styles.ekpixel}></div>
        </div>
    )
}

function termbell(e: KeyboardEvent) {
    e.preventDefault();
    const bgelem = document.getElementById("overlaybell") as HTMLDivElement;
    const actions = [
        { opacity: '10%' }
    ];

    const timings = {
        duration: 300,
        iterations: 2,
    }
    bgelem.animate(actions, timings)
}

type CompletionCycleState = {
    candidates: string[];
    index: number;
    lastCompletion: string;
};

let completionState: CompletionCycleState | null = null;
let selectedRepository: string[] = [];

function completeCommand(
    parsed: { commandPrefix: string; repositoryPartial: string },
    currentContent: string,
): string | undefined {
    const repository_names = j_ob.repos.map(element => element.split(":")[0]);

    if (completionState?.lastCompletion === currentContent) {
        completionState.index =
            (completionState.index + 1) % completionState.candidates.length;
    } else {
        const partial = parsed.repositoryPartial;
        const candidates = repository_names.filter(repository =>
            repository.startsWith(partial)
        );

        if (candidates.length === 0) {
            completionState = null;
            selectedRepository = [];
            return;
        }

        completionState = { candidates, index: 0, lastCompletion: "" };
    }

    const state = completionState;
    if (!state) return;

    const selectedName = state.candidates[state.index];
    selectedRepository = j_ob.repos.filter(repository =>
        repository.split(":")[0] === selectedName
    );

    const completion = `${parsed.commandPrefix}${selectedName}`;
    state.lastCompletion = completion;
    return completion;
}

function invokeParser(content: string) {
    if (content === "clear") {
        GlobalVars.outputsetter([]);
    } else {
        // console.log(GlobalVars.tte);
        var curr = GlobalVars.tte.slice();
        curr.push(
            <div>
                <span style={{ fontWeight: 'bold' }}>
                    {
                        getColored(`${GlobalVars.visitorname}@computer`, "#26A269")
                    }
                </span>
                {getColored(":", "#D0CFCC")}
                {getColored("~", "#12488B")}
                {getColored("$ ", "#D0CFCC")}
                <span>{content}</span>
            </div>
        )

        if (content === "rename") {
            curr.push(<div>rename: uso: rename [argumento]</div>);

        } else if (content.match(/^rename\s+[^-\r]*$/)) {
            let thename: string = content.substring(7);
            GlobalVars.visnamesetter(thename);
            GlobalVars.visitorname = thename;

        } else if (content === "fastfetch") {
            curr.push(<Fastfetch onlineUser={`${GlobalVars.visitorname}`} />);

        } else if (content === "ls") {
            j_ob.repos.forEach(element => {
                const [name] = element.split(":")
                curr.push(<div>{getColored(name, "#D0CFCC")}</div>)
            });

        } else if (content === "help") {
            curr.push(getHelp())

        } else if (content === "cd") {
            curr.push(<div>cd: uso: cd [repositório]</div>);

        } else if (content.endsWith(" --help")) {
            const match = content.trim().match(/^([a-z]+)(?:\s+([a-z-]*))?$/);
            if (match) {
                const candidates = j_ob.help.filter(help =>
                    help.match(match[1])
                );

                if (candidates.length === 0) curr.push(<div>bash: {match[1]}: comando não encontrado</div>)

                candidates.forEach(element => {
                    const [_, description, usage] = element.split("|")
                    curr.push(<div>{usage && getColored(usage, "#D0CFCC")}</div>)
                    curr.push(<div>{description && getColored(description, "#D0CFCC")}</div>)
                });
            } else {
                curr.push(<div>bash: {content}: comando não encontrado</div>)
            }

        } else if (/^cd\s+[a-zA-Z0-9._-]+$/i.test(content)) {
            let repository = content.slice(2).trim();
            if (repository === "termfolio") repository = "jobson-almeida.github.io"
            window.open(`https://github.com/jobson-almeida/${repository}`);

        } else if (content === "stat") {
            curr.push(<div>stat: uso: stat [repositório]</div>);

        } else if (/^stat\s+[a-zA-Z0-9._-]+$/i.test(content)) {
            curr.push(getStatRepository(selectedRepository));

        } else if (content === "feedback") {
            curr.push(<div>{`Por favor, escreva seu feedback para jobson.ra@outlook.com`}</div>);
            window.open(`mailto:jobson.ra@outlook.com`);

        } else if (content === "donation") {
            window.open("https://publishers.basicattentiontoken.org/en/c/8eqs6LztpH");

        } else if (content === "curriculum") {
            window.open('./curriculum.html');

        } else if (content.trim().length === 0) {
            curr.push(<div></div>)
        } else {
            curr.push(<div>bash: {content}: comando não encontrado</div>)
        }
        GlobalVars.outputsetter(curr);
    }
}

function keyboardListener(e: KeyboardEvent) {
    const spanelem = document.getElementById("terminput");
    if (!spanelem) return;

    if (e.key !== "Tab") completionState = null;

    const ctrlOrCmd = e.ctrlKey || e.metaKey;
    if (ctrlOrCmd && e.code === 'KeyL') {
        e.preventDefault();
        GlobalVars.outputsetter([]);
        return;
    }
    if (ctrlOrCmd) return;

    const currentcontent = spanelem.textContent ?? "";
    if (e.key === "Enter") {
        e.preventDefault();
        const command = currentcontent;

        if (command.trim().length > 0) {
            GlobalVars.historyCmdList.push(command);

            if (GlobalVars.historyCmdList.length > 100) {
                GlobalVars.historyCmdList.shift();
            }
        }

        GlobalVars.historyCmdIndex = GlobalVars.historyCmdList.length;
        spanelem.textContent = "";
        invokeParser(command);

    } else if (e.key === "Tab") {
        const parsed = extractCommand(currentcontent);

        if (!parsed) return;

        e.preventDefault();
        const completion = completeCommand(parsed, currentcontent);
        if (completion) spanelem.textContent = completion;

    } else if (e.key === "ArrowUp") {
        e.preventDefault();
        navigateHistory("up");
    }

    else if (e.key === "ArrowDown") {
        e.preventDefault();
        navigateHistory("down");

    } else if (e.key === 'Backspace' && currentcontent!.length > 0) {
        if (spanelem.textContent!.length === 0) termbell(e);
        else spanelem.textContent = currentcontent!.slice(0, -1);

    } else if (e.key.length !== 1) {
        e.preventDefault();

    } else if (e.key.length === 1 && currentcontent!.length < 30) {
        spanelem.textContent = currentcontent + e.key;

    } else if (currentcontent!.length >= 30) {
        termbell(e);
    }
};


export default TermInput;
