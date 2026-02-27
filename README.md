# PetOrkut 0.1

Projeto Next.js (App Router) com visual neon/jovem e funcionalidades básicas:
- Login simples (nick + frase)
- Feed (postar + coração)
- Perfil
- Pets (XP / nível)
- Comunidades (visual)
- Scraps (mural)
- Mensagens (inbox)
- Regras e FAQ (muito texto)

## Rodar localmente
```bash
npm install
npm run dev
```

## Deploy na Vercel com persistência real
Crie um **Vercel KV** no painel e conecte ao projeto.
Sem KV, em produção o modo demo pode resetar (serverless).

## FTP / Hospedagem tradicional
Este projeto **precisa de Node.js** para rodar (Next.js).
Se o seu host via FTP não permite Node (apenas HTML/PHP), não vai funcionar como app.
Se tiver Node, você pode enviar via FTP, rodar `npm install` e `npm run build` no servidor,
e iniciar com `npm run start` (ou via PM2).
