# Guia de publicação — Warner Barbearia (relançamento)

## O que tem neste projeto
- **Site:** `index.html`, `trajetoria.html` (Warner Certifications), `privacidade.html`, `cookies.html`, `style.css`, `app.js` e a pasta `assets/` (fotos, logo, certificados, produtos).
- **Agenda com bloqueio de horários (backend):** pasta `netlify/functions/` (`agenda.mjs`, `reservar.mjs`, `admin.mjs` e `_lib/schedule.mjs`), mais `package.json` e `netlify.toml`.
- **Área administrativa:** `agenda-admin.html` (sem link no site; abra digitando o endereço).
- **Fontes:** o site usa Google Fonts pela internet (Cormorant Garamond e Outfit). Não há arquivos de fonte locais.

## Importante: publicar pelo GitHub (não arrastando a pasta)
As funções do backend só são publicadas quando o site vem de um **repositório (GitHub)** conectado à Netlify. Arrastar a pasta no "Netlify Drop" publica só o site, **sem** o bloqueio de horários (o agendamento continua abrindo o WhatsApp normalmente, mas sem bloquear).

## Passo a passo
1. Extraia o ZIP. Envie **todos** os arquivos e pastas para o repositório `Warner-site` no GitHub (inclui `netlify/`, `package.json`, `netlify.toml`, `assets/`). Substitua os arquivos antigos.
   - Apague do repositório: `assets/shop-gel-cola-300g.jpg` e `assets/shop-tonico-power-minoxi.jpg` (não são mais usados).
2. Na Netlify, abra o projeto → **Site configuration → Environment variables → Add a variable**:
   - Nome: `ADMIN_TOKEN` — Valor: uma senha forte que só você e o Warner sabem (é a senha da área administrativa).
3. A Netlify publica sozinha quando o GitHub recebe os arquivos. Espere o deploy ficar **Published** (cerca de 1 a 2 minutos).
4. Confira em **Deploys → Functions** que aparecem `agenda`, `reservar` e `admin`.

## Teste de 5 minutos (faça antes de divulgar)
1. Abra o site no celular → Agendamento → escolha "Cabelo + barba" → um dia → 15:30 → Warner → **Confirmar**. O WhatsApp deve abrir com "Reserva: #XXXXXX".
2. Em outro aparelho (ou aba anônima), repita o mesmo dia: o horário 15:30 do Warner deve aparecer **riscado**, e o barbeiro Warner **indisponível**.
3. Abra `seu-site.netlify.app/agenda-admin.html`, digite a senha (`ADMIN_TOKEN`), escolha o dia e veja a reserva. Toque em **Cancelar**: o horário volta a ficar livre para todos.
4. **Apague as reservas de teste** pela área administrativa antes de lançar.

## Como funciona o bloqueio
- Cada reserva ocupa todo o tempo do serviço (ex.: 60 min às 15:30 bloqueia até 16:30) para aquele barbeiro.
- O servidor confere tudo de novo na hora de reservar: duas pessoas no mesmo horário → só uma passa; a outra recebe o aviso para escolher outro horário.
- As telas abertas se atualizam sozinhas a cada 10 segundos.
- Se a agenda (backend) estiver fora do ar, o site **não trava**: o agendamento segue pelo WhatsApp, só que sem bloquear horários.
- Horário de funcionamento: terça a sábado, 09:00 às 19:00. Agenda em intervalos de 15 minutos.

## Duração dos serviços (PROVISÓRIA — confirmar com o Warner)
Estão no arquivo `netlify/functions/_lib/schedule.mjs` (tabela `DUR`) **e** no `app.js` (tabela `DUR`). Os dois precisam ter os mesmos números. Valores atuais, em minutos:
Corte disfarçado 45 · Corte máquina 30 · Corte navalhado 45 · Barba 30 · Corte infantil 30 · Sobrancelhas 15 · Pezinho 15 · Cera quente 15 · Cabelo + barba 60 · Cabelo + barba + sobrancelhas 75 · Cabelo + sobrancelhas 60 · Cabelo + pigmentação 60 · Barba + pigmentação 45 · Barba + sobrancelhas 45 · Corte + luzes 90 · Corte + relaxamento 90 · Corte + platinado 120.

## O que ainda não existe
- **Estoque dos produtos:** pedidos da loja só abrem o WhatsApp (sem desconto automático).
- **Atendimento sem agendamento (ordem de chegada):** não bloqueia a agenda. Se o Warner quiser bloquear horários para quem chega na hora, é preciso um bloqueio manual (próxima etapa).
- **Reservas antigas:** este projeto não tinha banco de dados nem cadastros. Qualquer reserva feita antes (por WhatsApp ou outra plataforma) continua só onde foi feita; a nova agenda começa vazia.
