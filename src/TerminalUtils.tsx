import Fastfetch from "./Fastfetch";

export function getColored(s: string, colorg: string) {
  const colorgiven = { color: colorg };
  return (<span style={colorgiven}>{s}</span>)
}

export class GlobalVars {
  public static outputsetter: any = undefined;
  public static visitorname: string = "user";
  public static visnamesetter: any = undefined;
  public static historyCmdList: string[] = [];
  public static historyCmdIndex: number = 0;
  public static tte = [<div>{<Fastfetch onlineUser="user" />}</div>];
}

// function listItem(command: string, item: string, padness: number = 14) {
//   const spaced = " ";
//   return (
//     <div>
//       {getColored(command + spaced.repeat(padness - command.length) + "-", "#D0CFCC")} {item}
//     </div>
//   )
// }

// export function getHelp() {
//   return (
//     <div>
//       <div>{getColored("Termfolio Web Shell", "#D0CFCC")}</div>
//       <div>{getColored("Esses comandos que simulam comandos shell foram definidos internamente.", "#D0CFCC")}</div>
//       <div>{getColored("Os comandos ls, cd e stat aceitam a tecla Tab para autocompletar.", "#D0CFCC")}</div>
//       <div>{getColored("O atalho Ctrl+L também é aceito para limpar a tela.", "#D0CFCC")}</div>
//       <div> </div>
//       {listItem("ls", "Lista os repositórios.")}
//       {listItem("cd", "Abre um repositório em uma nova aba. Uso: cd [REPOSITÓRIO]")}
//       {listItem("rename", "Altera o nome de usuário do prompt. Uso: rename [USUÁRIO]")}
//       {listItem("stat", "Exibe informações de um repositório específico. Uso: stat [REPOSITÓRIO]")}
//       {listItem("fastfetch", "Exibe um resumo do sistema, do terminal e do currículo.")}
//       {listItem("curriculum", "Abre o PDF do currículo em uma nova aba")}
//       {listItem("donation", "Abre a página de doação para apoiar o desenvolvimento em uma nova aba")}
//       {listItem("feedback", "Abre seu cliente de email padrão para enviar feedback")}
//       {listItem("clear", "Limpa a tela")}
//     </div>
//   )
// }

export function getHelp() {
  return (
    <div>
      <div>{getColored("Termfolio Web Shell", "#D0CFCC")}</div>
      <div>{getColored("Esses comandos que simulam comandos shell foram definidos internamente.", "#D0CFCC")}</div>
      <div>{getColored("Digite NOME --help para descobrir mais sobre o comando NOME.", "#D0CFCC")}</div>
      <div>{getColored("Os comandos ls, cd e stat aceitam a tecla Tab para autocompletar.", "#D0CFCC")}</div>
      <div>{getColored("O atalho Ctrl+L também é aceito para limpar a tela.", "#D0CFCC")}</div>
      <div> </div>
      <div>{getColored("ls", "#D0CFCC")}</div>
      <div>{getColored("cd [REPOSITÓRIO]", "#D0CFCC")}</div>
      <div>{getColored("rename [USUÁRIO]", "#D0CFCC")}</div>
      <div>{getColored("stat [REPOSITÓRIO]", "#D0CFCC")}</div>
      <div>{getColored("fastfetch", "#D0CFCC")}</div>
      <div>{getColored("curriculum", "#D0CFCC")}</div>
      <div>{getColored("donation", "#D0CFCC")}</div>
      <div>{getColored("feedback", "#D0CFCC")}</div>
      <div>{getColored("clear", "#D0CFCC")}</div>
    </div>
  )
}

export function getStatRepository(repository: string[]) {
  const spaced = " ";
  const padness = 19;

  const name = repository.map(element => element.split(":")[0].trim());
  const description = repository.map(element => element.split(":")[1].trim());
  const created_on = repository.map(element => element.split(":")[2].trim());
  const main_language = repository.map(element => element.split(":")[3].trim());

  return (
    <div>
      <div>{getColored(spaced.repeat(padness - "Nome".length) + "Nome" + ":", "#D0CFCC")} {name}</div>
      <div>{getColored(spaced.repeat(padness - "Descrição".length) + "Descrição" + ":", "#D0CFCC")} {description}</div>
      <div>{getColored(spaced.repeat(padness - "Criado em".length) + "Criado em" + ":", "#D0CFCC")} {created_on}</div>
      <div>{getColored(spaced.repeat(padness - "Linguagem Principal".length) + "Linguagem Principal" + ":", "#D0CFCC")} {main_language}</div>
    </div>
  )
}

export function extractCommand(valor: string) {
  const match = valor.match(/^(cd|stat)(?:\s+([a-zA-Z0-9._-]*))?$/i);
  if (!match) return null;

  return {
    commandPrefix: `${match[1]} `,
    repositoryPartial: match[2] ?? "",
  };
}

export function navigateHistory(direction: "up" | "down") {
  const spanelem = document.getElementById("terminput");

  if (!spanelem) return;

  const history = GlobalVars.historyCmdList;

  if (history.length === 0) return;

  let index = GlobalVars.historyCmdIndex;
  if (direction === "up") {
    if (index > 0) {
      index--;
    }
  } else {
    if (index < history.length) {
      index++;
    }
  }

  GlobalVars.historyCmdIndex = index;
  spanelem.textContent =
    index === history.length
      ? ""
      : history[index];
}