# Guia rápido — Criar GA4 e Meta Pixel

> Esse documento é só pra você. Não vai pro site público. Quando terminar de criar as contas, me mande os dois IDs (ou peça pra eu plugar) e o site começa a medir tudo automaticamente.

A landing já está **100% pronta pra receber esses dois IDs**. Falta só você criar as contas e colar o que for gerado. Toda a parte técnica (banner LGPD, lógica de consentimento, código de tracker) já está no ar — sem ID configurado, simplesmente não dispara nada, e o site fica "limpo".

---

## 1. Google Analytics 4 (GA4) — uns 10 minutos

**Pré-requisito:** uma conta Google. Pode ser a sua pessoal (tatianadiasjunco@gmail.com já serve), ou criar uma da NeuroMãe (`contato@neuromae.com.br`). Recomendo a da empresa pra centralizar.

### Passo a passo

1. Vá em **<https://analytics.google.com>** e clique em **"Começar a medir"** (se for sua primeira vez) ou **"Administrador"** (se já tiver conta Google Analytics).

2. **Criar conta:**
   - **Nome da conta:** `NeuroMãe`
   - Marca tudo o que aparecer sobre "compartilhamento de dados" como achar adequado (pode deixar o padrão)
   - Clique **Próximo**

3. **Criar propriedade:**
   - **Nome da propriedade:** `neuromae.com — site`
   - **Fuso horário:** Brasil — São Paulo
   - **Moeda:** Real brasileiro (R$)
   - Clique **Próximo**

4. **Sobre o negócio:**
   - **Setor:** Saúde / Bem-estar (não tem "tecnologia + maternidade"; pode deixar "Outros")
   - **Tamanho:** Pequeno (1-10 pessoas)
   - **Uso:** marque "Examinar o comportamento do usuário"
   - **Aceite os termos** e clique em **Criar**

5. **Configurar fluxo de dados:**
   - Escolha **Web** (não app)
   - **URL do site:** `https://www.neuromae.com`
   - **Nome do fluxo:** `Landing NeuroMãe`
   - Clique **Criar fluxo**

6. **Pegue o ID:**
   - Na tela que aparece, procure por **"ID de medição"** (Measurement ID). É um código que começa com `G-` (ex: `G-AB12CD34EF`).
   - **Copie esse ID.**

✅ **Pronto.** Esse é o `GA4_ID` que vai no site.

### Me manda

Manda o ID `G-XXXXXXX` aqui no chat. Em 1 minuto eu plugo no código, você dá `git push`, e em 2 minutos o GA4 começa a coletar dados — mas só de quem aceitar cookies no banner. Quem recusar, nada é gravado.

---

## 2. Meta Pixel (Facebook/Instagram) — uns 15 minutos

**Quando criar:** só faz sentido **se você for rodar anúncios pagos** no Instagram ou Facebook. Se vai abrir só no orgânico por enquanto, **pula esse passo**.

**Pré-requisito:** uma conta do Facebook (sua pessoal serve — ninguém precisa virar amigo seu pra isso) e a conta do Instagram da `@neuromae_`.

### Passo a passo

1. Vá em **<https://business.facebook.com>** e faça login com sua conta do Facebook.

2. Se for a primeira vez, ele vai pedir pra **criar uma "Conta do Meta Business"**:
   - **Nome do negócio:** `NeuroMãe`
   - **Seu nome:** Tatiana Junco
   - **E-mail do negócio:** `contato@neuromae.com.br`
   - Aceite e finalize.

3. **No painel do Business Suite**, vá em **Configurações do Negócio** (ícone de engrenagem) → **Fontes de dados** → **Pixels**.

4. Clique em **"Adicionar"** ou **"Criar Pixel"**:
   - **Nome do Pixel:** `Landing NeuroMãe`
   - **URL do site:** `https://www.neuromae.com`
   - Clique **Continuar**.

5. Quando perguntar **"Como você quer conectar o site?"**, escolha **"Inserir o código manualmente"** (não é uma plataforma como Shopify).

6. **Pegue o ID:**
   - Na tela seguinte, ele mostra um código grande. Em algum lugar nele tem um número de 15 ou 16 dígitos — esse é o **Pixel ID** (ex: `1234567890123456`).
   - **Copie esse número.**
   - Você **não precisa** copiar o resto do código — o site já tem ele pronto.

7. **Vincula o Pixel à conta do Instagram da NeuroMãe** (importante pra anúncio funcionar):
   - Volte em **Configurações do Negócio** → **Contas** → **Contas do Instagram**
   - Conecta a `@neuromae_`.

✅ **Pronto.** Esse é o `META_PIXEL_ID` que vai no site.

### Me manda

Manda o número do Pixel (16 dígitos) aqui no chat. Eu plugo, você commita, e na hora começa a medir conversões — mas, de novo, só de quem aceitar cookies de marketing no banner.

---

## 3. Resumo do que mandar pra mim

Quando tiver os dois (ou só um deles):

```
GA4: G-XXXXXXXXXX
Pixel: 1234567890123456
```

Esse é todo o trabalho do seu lado. Da minha parte é trocar duas linhas no arquivo `public/legal/cookies.js`, e o site começa a medir.

---

## 4. Onde isso aparece pra você depois de pluggado

- **GA4:** entra em <https://analytics.google.com>, escolhe a propriedade "neuromae.com — site". Os relatórios "Em tempo real" e "Aquisição de tráfego" são os mais úteis pra começar. Dados levam até 24h pra aparecer nos relatórios gerais (mas o "Tempo real" mostra na hora).
- **Meta Pixel:** entra em <https://business.facebook.com> → Gerenciador de Eventos → Pixels. Mostra cada evento que aconteceu (pessoa visitou, clicou no CTA, etc).

---

## 5. Antes de você me perguntar

**"Preciso pagar alguma coisa?"** Não. Os dois são gratuitos. Pra sempre.

**"Preciso de cartão de crédito?"** Não — nem pra GA4 nem pro Pixel. Só pra **rodar campanha paga** no Meta, mas isso é outra etapa.

**"Vou ver os dados de quem visitou?"** Não dos dados pessoais — você vê **quantas** pessoas, de onde vieram, em que aparelho, em que horário. Sem nome, sem rosto, sem identificação individual. É como olhar pela janela de uma loja: você sabe quantas pessoas passaram, não quem cada uma é.

**"E se uma mãe recusar cookies?"** O banner já trata isso. Quem recusar não é medida, ponto. O GA4 e o Pixel só carregam pra quem aceitar. É o padrão que a LGPD pede.

**"Posso ativar depois quando me sentir pronta?"** Sim. Pode levar 6 meses até ativar se quiser. O site fica conforme com LGPD desde já — só não mede ninguém até você ligar.
