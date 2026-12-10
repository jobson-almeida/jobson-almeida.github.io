import styles from "./Term.module.css";

interface FetchEntry {
  index: number;
  label: string;
  value: string;
}

const fastfetchJ = [
  "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⣠⡤⠶⠶⠶⣶⣤⣀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
  "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⣴⠞⠋⠀⠀⠀⠀⠀⠀⠹⣿⣷⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
  "⠀⠀⠀⠀⠀⠀⠀⠀⢀⡼⠋⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢹⣿⣷⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
  "⠀⠀⠀⠀⠀⠀⠀⢠⡟⠁⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢸⣿⣿⡇⠀⠀⠀⠀⠀⠀⠀⣤⡄⠀",
  "⠀⠀⠀⠀⠀⠀⢀⡟⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢸⣿⣿⡇⠀⠀⠀⠀⠀⠀⠀⣿⡇⠀",
  "⠀⠀⠀⠀⠀⠀⠸⡇⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢸⣿⣿⡇⠀⠀⠀⠀⠀⠀⣸⡿⠀⠀",
  "⠀⠀⠀⠀⠀⠀⠀⠣⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣼⣿⣿⡇⠀⠀⠀⠀⢀⣼⠏⠀⠀⠀",
  "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣿⣿⣿⠁⠀⠀⢀⡴⠛⠁⠀⠀⠀⠀",
  "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢸⣿⣿⡿⠀⣠⠖⠋⠀⠀⠀⠀⠀⠀⠀",
  "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣾⣿⣿⠷⠋⠁⠀⠀⠀⠀⠀⠀⠀⠀⠀",
  "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⣰⣿⣿⡿⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
  "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⡠⠖⠉⣿⣿⣿⠃⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
  "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⡠⠖⠉⠀⠀⢸⣿⣿⡏⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
  "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣠⠔⠉⠀⠀⠀⠀⢀⣿⣿⡿⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
  "⠀⠀⠀⠀⠀⠀⠀⠀⡠⠚⠁⠀⠀⠀⠀⠀⠀⣼⣿⡿⠁⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
  "⠀⠀⠀⠀⠀⠀⣠⠎⠀⠀⠀⠀⠀⠀⠀⠀⣼⣿⡿⠁⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
  "⠀⠀⠀⠀⢀⡞⠁⠀⠀⠀⠀⠀⠀⠀⠀⣼⣿⡿⠁⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
  "⠀⠀⠀⠀⡞⠀⠀⠀⠀⠀⠀⠀⠀⢀⣼⣿⠟⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
  "⠀⠀⠀⢸⠁⠀⠀⠀⠀⠀⠀⠀⣠⣿⡿⠃⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
  "⠀⠀⠀⠈⢧⡀⠀⠀⠀⣀⣴⡾⠟⠁⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
  "⠀⠀⠀⠀⠀⠉⠙⠛⠋⠉⠁⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
].join("\n");


function buildSimulatedFastfetch(): FetchEntry[] {
  const elapsedSeconds = Math.floor(performance.now() / 1000);
  const uptime = `${Math.floor(elapsedSeconds / 60)}m ${elapsedSeconds % 60}s (page session)`;
  const pixelRatio = window.devicePixelRatio || 1;
  const cpu = navigator.hardwareConcurrency
    ? `${navigator.hardwareConcurrency} logical threads (browser)`
    : "Web CPU (simulated)";

  return [
    { index: 0, label: "OS", value: navigator.platform || "Unknown OS (simulated)" },
    { index: 1, label: "Uptime", value: uptime },
    {
      index: 2,
      label: "Display",
      value: `${window.screen.width}x${window.screen.height} @ ${pixelRatio}x`,
    },
    { index: 3, label: "Theme", value: "Dark (GNOME)" },
    { index: 4, label: "Locale", value: (navigator.language || "pt-BR") },
    { index: 5, label: "Terminal", value: "Termfolio Web Shell" },
    { index: 6, label: "Terminal Font", value: "Monospace (11pt)" },
    { index: 7, label: "CPU", value: cpu },
    { index: 8, label: "", value: "" },
    { index: 9, label: "Comandos disponíveis", value: "help, ls, cd, rename, stat, fastfetch, curriculum, donation, feedback, clear" },
    { index: 10, label: "", value: "" },
    { index: 11, label: "Nome", value: "Jobson Ressurreição de Almeida" },
    { index: 12, label: "Experiência", value: "TI, Suporte técnico e infraestrutura" },
    { index: 13, label: "Graduação", value: "Sistemas de Informação e Administração" },
    { index: 14, label: "Objetivo", value: "Transição para desenvolvimento backend" },
    { index: 15, label: "Conhecimentos", value: "Go, Node.js, TypeScript, bancos de dados, APIs REST e sistemas distribuídos" },
  ];
}

type FastfetchProps = {
  onlineUser: string;
};

export default function Fastfetch({ onlineUser }: FastfetchProps) {
  const entries = buildSimulatedFastfetch();

  return (
    <section className={styles.fastfetch} aria-label="Fastfetch Information">
      <pre className={styles.fastfetchLogo} aria-hidden="true">
        {fastfetchJ}
      </pre>
      <div className={styles.fastfetchInfo}>
        <div className={styles.fastfetchTitle}>{onlineUser}<span style={{ color: '#D0CFCC' }}>@</span>computer</div>
        <dl className={styles.fastfetchDetails}>
          {entries.map(({ index, label, value }) => (
            <div className={styles.fastfetchRow} key={index}>
              <dt className={styles.fastfetchLabel}>{label}<span style={{ color: '#D0CFCC' }}>{label ? ":" : <br />}</span></dt>
              <dd className={styles.fastfetchValue}>{value}</dd>
            </div>
          ))}
        </dl>
      </div >
    </section >
  );
}
