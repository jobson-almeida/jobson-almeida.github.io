# Termfolio

Termfolio é um portfólio web apresentado como um terminal interativo. Em vez de navegar por páginas convencionais, a pessoa visitante explora projetos e informações usando comandos. Esta versão é baseada no [Termfolio de Anindya Prithvi](https://github.com/Anindya-Prithvi/termfolio) e adapta a experiência com comandos e recursos próprios.

## Funcionalidades

- `help` lista os comandos disponíveis; `COMANDO --help` mostra a descrição e o uso de um comando.
- `ls` lista os repositórios cadastrados.
- `cd REPOSITÓRIO` abre o repositório correspondente no GitHub.
- `stat REPOSITÓRIO` mostra informações do repositório selecionado.
- `Tab` completa nomes de repositórios nos comandos `cd` e `stat`. Quando há mais de uma correspondência, pressione `Tab` novamente para percorrer as opções.
- `fastfetch` exibe uma apresentação visual com informações do navegador, da sessão e do currículo. Os dados de sistema são simulados ou obtidos pelas APIs do navegador; não representam uma leitura de um sistema operacional real.
- `curriculum` abre a página do currículo em formato PDF.
- `rename NOME` altera o nome exibido no prompt.
- `feedback` abre uma mensagem no cliente de e-mail padrão; `donation` abre a página de doação.
- `Ctrl+L` limpa o terminal. A saída também rola automaticamente conforme novos comandos são executados.

### O que foi alterado em relação ao projeto de referência

- Adoção do Vite para desenvolvimento e build.
- Remoção da navegação lateral e simplificação das informações exibidas pelo comando `help`.
- Remoção dos comandos `echo` e `edit`.
- Adição dos comandos `curriculum`, `stat` e `fastfetch` simulado, além da ajuda individual com `--help`.
- Adição de autocompletar para `cd` e `stat` e do atalho `Ctrl+L`.
- Ajustes na disponibilidade dos dados dos repositórios, no espaçamento do terminal, na rolagem automática e na paleta escura inspirada no perfil GNOME Dark.

## Tecnologias

- React
- TypeScript
- Vite
- CSS Modules

## Pré-requisitos

- Node.js `^20.19.0` ou `>=22.12.0` (requisito do Vite 8).
- npm.

Não é necessário configurar variáveis de ambiente para executar o projeto.

## Executar localmente

Na raiz do projeto, instale as dependências e inicie o servidor de desenvolvimento:

```bash
npm install
npm run dev
```

Abra no navegador o endereço informado pelo Vite no terminal. Por padrão, ele é `http://localhost:5173`. Para encerrar o servidor, pressione `Ctrl+C` no terminal em que ele está rodando.

Para gerar e visualizar a versão de produção:

```bash
npm run build
npm run preview
```

O build é gerado no diretório `dist/`; o comando `preview` inicia um servidor local para conferir esse build.

## Usar o terminal

Digite os comandos no prompt da página e pressione `Enter`. Por exemplo:

```text
help
ls
cd fterceira
stat fterceira
fastfetch
curriculum
```

Nos comandos `cd` e `stat`, pressione `Tab` para completar o prefixo do repositório. Se houver várias correspondências, continue pressionando `Tab` até aparecer a opção desejada e então pressione `Enter`. Para consultar a ajuda de um comando, use, por exemplo, `cd --help` ou `stat --help`.

Os repositórios e os dados apresentados por `stat` são mantidos em `src/thejson.tsx`. O comando `cd` abre os projetos no GitHub.

## Créditos e licença

Este projeto é baseado no [Termfolio original, criado por Anindya Prithvi](https://github.com/Anindya-Prithvi/termfolio). A versão de referência e sua autoria são creditadas também na interface do projeto. As alterações específicas desta versão estão resumidas acima.

O repositório inclui a licença **GNU General Public License, versão 3 (GPL-3.0)**. Consulte o arquivo [`LICENSE`](./LICENSE) para os termos completos.
