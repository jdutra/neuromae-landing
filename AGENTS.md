# Neuromae Landing — Guia para o Codex

## O que é este projeto

Site público da **NeuroMãe** (`neuromae.com`) e da **GABA** — assistente de IA via WhatsApp para mães atípicas (TDAH, TEA, dificuldades de aprendizagem).

> **GABA** é o nome único do produto (o nome "GABAIA" foi descartado em 26/05/2026 — não usar). **NeuroMãe** é a empresa-mãe.

Este repo é **somente o site público**. O bot WhatsApp, banco de dados, pagamentos e lógica de conversa ficam no repo `jdutra/neuromae` (read-only para este time). O app logado da GABA fica no repo `neuromae-app`.

> ⚠️ **Atualizado em 14/12/2026.** Versões anteriores deste guia descreviam uma landing em React/Vite. **Isso não é o que o site serve.** Confie nesta seção e verifique o `index.html` antes de editar.

## Como o site funciona de verdade (runtime)

- **HTML estático puro.** Cada página é um arquivo HTML autocontido, com CSS e (quando há) JS vanilla embutidos. Não há bundle React carregado no browser.
- **`/index.html`** (raiz) → **holding page** de pré-lançamento (lista de espera via WhatsApp +55 41 3797-9827, Smart Sale ZAP). Indexável.
- **`/public/beta/index.html`** → landing antiga do produto, servida em `/beta`, com `noindex`. **Atenção:** é pública por link e ainda anuncia preço (R$ 39,90) e o número de produção do bot (+55 43 3196-0156) — destino da página em decisão (ver bússola, `estado-atual.md` 14/12/2026).
- **`/public/termos-de-uso/`, `/public/politica-de-privacidade/`, `/public/politica-de-cookies/`** → páginas legais em HTML, com estilo compartilhado em `/public/legal/legal.css`.
- **`/public/legal/cookies.js` + `cookies.css`** → banner LGPD e carregamento condicional de GA4/Meta Pixel. **Hoje nenhuma página carrega esses arquivos**; para o banner funcionar é preciso incluir `<link rel="stylesheet" href="/legal/cookies.css">` e `<script defer src="/legal/cookies.js"></script>` no `<head>` de cada página. Os IDs de GA4/Pixel estão vazios (desativados).
- **Analytics:** Plausible (`data-domain="neuromae.com"`), sem cookies.
- **`vercel.json`** → rewrite de `/beta` e header `X-Robots-Tag: noindex, nofollow` para `/beta/*`.
- **Tudo em `/public` é publicado.** Não deixe arquivos de teste, backups ou previews ali.

### O que NÃO é usado pelo site

- **`src/`** (React 18 + TypeScript + Tailwind) — migração para React nunca concluída. O `index.html` não carrega `src/main.tsx`; editar `src/components/*.tsx` **não muda nada** no que o usuário vê. `npm run build` compila, mas o bundle não é referenciado.
- **`src/remotion/`** — composições de vídeo (Remotion 4), só para gerar vídeos via `npm run remotion`.
- HTMLs de preview e backup na raiz (`preview-*.html`, `*.bak.html`, `v1_chat_interativo*.html`, `index.holding-anterior.bak.html`) — rascunhos, não servidos (exceto as cópias que estão em `/public`).

## Estrutura relevante

```
index.html                     ← holding (página servida em /)
vercel.json                    ← rewrite /beta + noindex
public/
  beta/index.html              ← landing antiga (/beta, noindex)
  termos-de-uso/index.html     ← Termos v1.0
  politica-de-privacidade/     ← Privacidade v1.0
  politica-de-cookies/         ← Política de Cookies
  legal/legal.css              ← estilo das páginas legais
  legal/cookies.js|css         ← banner LGPD (não carregado hoje)
  *.png|svg|jpg|mp4            ← imagens, logos, mascote, vídeos
docs/                          ← estratégia, copy, prompts da GABA (não publicado)
src/                           ← React não usado (ver acima)
```

## Comandos

Não há build necessário para o site: os HTMLs são servidos como estão. Para ver localmente, sirva a pasta por HTTP (ex.: `npx serve .` ou `python3 -m http.server`) e abra `/` e `/beta/` (as páginas em `/public` ficam na raiz do deploy da Vercel).

Os scripts do `package.json` (`npm run dev`, `build`, `preview`) referem-se ao código React não usado; `npm run remotion` abre o Remotion Studio.

## Regras do produto

- **Público-alvo:** mães brasileiras atípicas (filhos com TDAH, TEA, dislexia, etc.). Tom acolhedor, nunca clínico, nunca "coach motivacional".
- **Português brasileiro** em todo texto público. Sem anglicismos desnecessários.
- **Checkout é sempre externo** (link Mercado Pago via WhatsApp) — a landing NÃO processa pagamento nem coleta cartão. CTA direciona pro fluxo WhatsApp que depois entrega o link MP.
- **Acessibilidade:** contraste WCAG AA (texto `#40352E` em fundo `#F3ECE3`), `alt` em imagens, `aria-hidden` em decorativas.
- **Performance:** landing precisa abrir rápido no celular (maioria do tráfego). Build atual: ~50 kB JS gzip. Evite imagens pesadas; use lazy loading quando couber.

## Sobre o backend (leitura somente)

O repo `jdutra/neuromae` contém:

- Edge Functions do Supabase (bot WhatsApp, PDF de consulta, check-ins diários, etc.)
- Migrations do Postgres
- Integração com WhatsApp Cloud API (Meta) — Z-API era só ambiente de desenvolvimento —, Codex, Mercado Pago

Você tem **acesso de leitura** a ele apenas pra consulta/entendimento. Qualquer mudança de backend precisa ser proposta por PR lá — mas isso NÃO é escopo deste projeto (a landing).

---

## Setup inicial (primeira vez)

### 1. Clonar o repo (HTTPS — recomendado)

```bash
git clone https://github.com/jdutra/neuromae-landing.git
cd neuromae-landing
npm install
```

### 2. Configurar autenticação para `git push`

Desde **agosto/2021** o GitHub não aceita mais a senha da conta em operações Git. Você precisa de um **Personal Access Token (PAT)**.

**Passo a passo:**

1. Acesse <https://github.com/settings/tokens?type=beta> (logada na sua conta)
2. Clique em **"Generate new token" → "Fine-grained token"**
3. Configure:
   - **Token name:** `neuromae-landing-laptop` (ou o que quiser)
   - **Expiration:** 90 dias
   - **Repository access:** "Only select repositories" → `jdutra/neuromae-landing`
   - **Repository permissions:** `Contents: Read and write`, `Metadata: Read-only`, `Pull requests: Read and write`
4. Clique em **Generate token** e **copie o token** (começa com `github_pat_...`). **Você não vai conseguir ver de novo.**
5. Configure o git pra **salvar a senha** (assim você só digita uma vez):

   ```bash
   git config --global credential.helper store     # macOS / Linux
   # No Windows é automático (manager-core), pular esse passo
   ```

6. Tente o primeiro push numa branch de teste:

   ```bash
   git checkout -b teste-auth
   git commit --allow-empty -m "teste: validar autenticação"
   git push -u origin teste-auth
   ```

   Quando o git pedir:
   - **Username:** seu username do GitHub (ex: `tatianajunco`)
   - **Password:** **cole o token PAT** (não a senha da sua conta)

7. Push funcionou? Apaga a branch de teste:
   ```bash
   git push origin --delete teste-auth
   git checkout main
   git branch -D teste-auth
   ```

A partir daqui, próximos `git push` rodam sem pedir senha.

> **Alternativa via SSH** (mais técnica, opcional): siga <https://docs.github.com/en/authentication/connecting-to-github-with-ssh> e troque o remote com `git remote set-url origin git@github.com:jdutra/neuromae-landing.git`.

---

## Workflow de trabalho

### Cada coisa nova vira uma branch

Nunca commit direto em `main`. Antes de começar a editar:

```bash
git checkout main
git pull origin main                    # pega a versão mais recente
git checkout -b feature/nome-curto      # ou: tati/nome-curto, fix/nome-curto
```

### Push frequente — mesmo WIP

Ao final de cada sessão de trabalho (almoço, jantar, fechar o laptop):

```bash
git add -A
git commit -m "wip: o que você estava fazendo"
git push -u origin <nome-da-branch>
```

> **Regra de ouro:** *"Antes de fechar o laptop, push. Se está vivo só na sua tela, pra equipe não existe."*

### Vercel cria preview automático

Assim que você der `git push -u origin <branch>`:

1. O Vercel detecta a branch nova
2. Em ~1-2 min, cria um **preview URL** tipo `neuromae-landing-git-<branch>-jdutra.vercel.app`
3. O link aparece automaticamente no GitHub (na branch e em comentários de PR)
4. Você manda o link pro Jose ver no celular ANTES de mergear

### Pra mergear em `main`

1. Abra um PR no GitHub: <https://github.com/jdutra/neuromae-landing/compare>
2. **Selecione sua branch** como source, `main` como target
3. **Título curto** (ex: "atualizar texto do hero")
4. **Descrição:** o que mudou + por quê + screenshot se for visual
5. Marca o `@jdutra` como reviewer
6. Quando ele aprovar, **clique em "Merge pull request"**
7. O Vercel detecta o merge em `main` e atualiza o site Production em ~1-2 min
8. Apaga a branch já mergeada (botão "Delete branch" depois do merge)

---

## Erros comuns no `git push`

| Erro | Causa | Fix |
|---|---|---|
| `Authentication failed` / `Permission denied` | Você está usando senha do GitHub. Não funciona mais. | Siga o "Setup inicial > Configurar autenticação" acima e use PAT. |
| `! [rejected] main -> main (non-fast-forward)` | Você tentou push em `main` mas alguém pushou antes. | NÃO use `--force`. Salve sua mudança numa branch nova: `git stash`, `git pull --rebase`, `git checkout -b minha-branch`, `git stash pop`, `git add -A`, `git commit`, `git push -u origin minha-branch`. |
| `fatal: The current branch X has no upstream branch` | É o primeiro push da branch. | `git push -u origin <nome-da-branch>` (com `-u`). |
| `fatal: not a git repository` | Você está no terminal numa pasta que não é o repo. | `cd /caminho/para/neuromae-landing` e tenta de novo. |
| `failed to push some refs to '...'` | Conflito de histórico. | Não force. Pergunta antes — quase sempre dá pra resolver com branch nova. |

---

## Deploy

**Vercel** está conectado via GitHub App nativa (há um `vercel.json` para a rota `/beta`):

- **Production:** push em `main` → deploy automático
- **Preview:** push em qualquer branch → preview URL automático
- **Domínio:** veja Vercel dashboard ou `vercel ls` (configurado pelo dono do repo)

## Coisas para NÃO fazer

- Não mexer no repo `neuromae` (backend) — você não tem permissão de escrita lá mesmo
- Não adicionar dependências pesadas sem conversar — landing precisa ficar leve
- Não fazer `git push --force` (especialmente em `main`)
- Não commitar `.env`, chaves de API, tokens, ou qualquer secret
- Não criar branches fora do padrão — use `feature/nome-curto`, `fix/nome-curto`, ou `<seu-usuario>/nome-curto`
- Não mergear o próprio PR sem revisão do `@jdutra` (mesmo que o GitHub permita tecnicamente)

## Imported Claude Cowork project instructions
