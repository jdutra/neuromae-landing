# Passo a passo no Git — finalizar a holding nova

> Estado atual: a branch **`finalizar/holding-nova`** já existe com o commit pronto
> (index.html + assets). Falta **enviar (push)**, revisar no preview e **mergear** na `main`.
> Tudo é rodado no **Terminal** (Cmd+Espaço → "Terminal"), dentro da pasta do projeto.

---

## 0. Entrar na pasta do projeto

```bash
cd /Users/tatianajunco/projetos/neuromae-landing
```

## 1. Conferir onde você está

```bash
git branch --show-current      # deve mostrar: finalizar/holding-nova
git log --oneline -1           # deve mostrar o commit "holding nova: ..."
git status                     # deve dizer que não há nada a commitar (working tree clean)
```

> Se aparecer erro mencionando **`index.lock`**, rode uma vez e tente de novo:
> ```bash
> rm -f .git/index.lock
> ```

## 2. Enviar a branch para o GitHub (push)

```bash
git push -u origin finalizar/holding-nova
```

- **Username:** seu usuário do GitHub (ex.: `tatianajunco`)
- **Password:** cole o **token (PAT)**, NÃO a senha da conta
  (criar/renovar token: <https://github.com/settings/tokens?type=beta>)

## 3. Pegar o link de preview (Vercel)

Em ~1–2 minutos a Vercel cria um **preview automático**.
O link aparece:
- no GitHub, na página da branch / do Pull Request, **ou**
- no painel da Vercel (<https://vercel.com>).

Abra esse link **no celular** e mande pro Jose.

## 4. Abrir o Pull Request (PR)

1. Acesse: <https://github.com/jdutra/neuromae-landing/compare>
2. **base:** `main`  ←  **compare:** `finalizar/holding-nova`
3. Cole o título e a descrição do PR (texto que já preparamos).
4. Em "Reviewers", marque **@jdutra**.
5. Clique em **Create pull request**.

## 5. Mergear para produção

Depois da aprovação do Jose:

1. No PR, clique em **Merge pull request** → **Confirm merge**.
2. A Vercel detecta o merge na `main` e publica em **produção** (`neuromae.com`) em ~1–2 min.
3. Clique em **Delete branch** (botão que aparece após o merge) para limpar.

## 6. Atualizar seu repositório local

```bash
git checkout main
git pull origin main
git branch -d finalizar/holding-nova   # apaga a branch local já mergeada
```

---

## Depois no ar (conferência)

- Abrir `https://www.neuromae.com` e testar o clique **"Entrar na lista de espera"** → WhatsApp.
- Colar o link num WhatsApp para ver o **preview de compartilhamento** (imagem/título).
- Conferir no **Plausible** as visitas e o evento **"Outbound Link: Click"**.

---

## Erros comuns

| Erro | O que fazer |
|---|---|
| `Authentication failed` / `Permission denied` | Use o **token (PAT)** como senha, não a senha da conta. |
| `index.lock` / `Unable to create '.git/index.lock'` | `rm -f .git/index.lock` e repita o comando. |
| `! [rejected] ... non-fast-forward` | **NÃO** use `--force`. Pare e peça ajuda — quase sempre resolve com `git pull --rebase` na branch. |
| `fatal: not a git repository` | Você está na pasta errada. Rode o `cd` do passo 0. |
| Push pede senha toda vez | `git config --global credential.helper store` (salva o token na 1ª vez). |
```
