# Portfólio Profissional — Pedro Miguel

Portfólio profissional estático desenvolvido em **HTML5, CSS3 e JavaScript puro**, focado no posicionamento de **Pedro Miguel** nas áreas de **Eletroeletrônica, Automação Industrial e Tecnologias Aplicadas**.

O site é 100% estático, responsivo, bilíngue (**Português Brasileiro e Inglês**) e preparado para hospedagem contínua e gratuita no **GitHub Pages**, sem depender de servidor local ou computador ligado.

---

## Estrutura do Projeto

```text
Portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml          # Publicação automática no GitHub Pages via GitHub Actions
├── assets/
│   ├── css/
│   │   ├── variables.css       # Tokens de design e paleta oficial (#17191D, #292D33, #F5F5F5, #EED202, #A5AAB2)
│   │   ├── base.css            # Reset, acessibilidade, grade de circuito e animações
│   │   ├── layout.css          # Estrutura de cabeçalho, seções, grids e responsividade
│   │   └── components.css      # Cards, timeline, filtros, badges, diagrama SVG e botões
│   ├── img/
│   │   └── favicon.svg         # Ícone vetorial personalizado (PM)
│   └── js/
│       ├── i18n.js             # Dicionário bilíngue PT-BR e EN
│       ├── data.js             # Dados estruturados (competências, projetos, cursos e tecnologias)
│       └── main.js             # Seletor de idioma, filtros, menu mobile, scroll spy e animações
├── skills/                     # Documentos de referência do projeto
├── .nojekyll                   # Garante entrega direta de arquivos estáticos no GitHub Pages
├── 404.html                    # Página personalizada de erro 404
├── index.html                  # Página principal do portfólio
├── robots.txt                  # Diretivas de indexação para mecanismos de busca
├── sitemap.xml                 # Mapa do site para SEO
└── README.md                   # Documentação de uso e publicação
```

---

## Links de Contato Configurados

Os links oficiais já estão configurados em `index.html` (`#contato`):

- **LinkedIn:** `https://www.linkedin.com/in/pedro-miguel2305`
- **GitHub:** `https://github.com/pedromigu-el`
- **E-mail:** `pedromiguel.contatos@gmail.com`
- **URL GitHub Pages:** `https://pedromigu-el.github.io/Portfolio-Pedro-Miguel/`

> **Importante:** Não adicione senhas, tokens, documentos pessoais sensíveis ou chaves privadas no repositório público.

---

## Como Publicar no GitHub Pages

### 1. Crie um repositório público no GitHub
1. Acesse [github.com/new](https://github.com/new).
2. Escolha um nome para o repositório (ex.: `portfolio` ou `seu-usuario.github.io`).
3. Deixe a visibilidade como **Public**.
4. Clique em **Create repository**.

### 2. Envie os arquivos para o repositório
No terminal, dentro da pasta do projeto:

```bash
git init
git add .
git commit -m "feat: publicar portfolio profissional de Pedro Miguel"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
git push -u origin main
```

### 3. Ative o GitHub Pages com GitHub Actions
1. No repositório do GitHub, acesse **Settings** → **Pages**.
2. Em **Build and deployment** → **Source**, selecione **GitHub Actions**.
3. Acesse a aba **Actions** e aguarde o workflow **Deploy Portfolio to GitHub Pages** finalizar com status verde.
4. Ao concluir, o link público do seu site aparecerá na aba **Settings → Pages** e no resumo da execução do Action.

---

## Como Atualizar o Site no Futuro

Sempre que quiser adicionar novas experiências, projetos ou cursos:

1. Edite os arquivos desejados (por exemplo, `assets/js/data.js` ou `index.html`).
2. Salve e envie as alterações para a branch `main`:

```bash
git add .
git commit -m "chore: atualizar experiencias e projetos"
git push
```

O **GitHub Actions** publicará automaticamente a nova versão em poucos instantes.
