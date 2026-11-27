# Aula 05 - Formulário de Contato Node.js

Projeto organizado conforme o PDF da Aula 05 - Formulário de Contato Node.js.

## Estrutura principal

- `server.js`: servidor Express, reCAPTCHA, Deep Email Validator e envio SMTP.
- `package.json`: dependências e scripts.
- `public/contactform.html`: formulário.
- `public/style.css`: estilos do formulário.
- `public/app.js`: coleta dos dados e envio com Fetch.
- `.env.example`: modelo das variáveis de ambiente.
- `alternativas/server-regex.js`: alternativa de validação por Regex apresentada no PDF.
- `alternativas/server-api.js`: alternativa de envio pela API Mailtrap apresentada no PDF.
- `email-testing.js`: exemplo de Email Testing do Mailtrap apresentado no PDF.

## Instalação

```bash
npm install
```

Copie `.env.example` para `.env` e preencha com suas próprias credenciais.

No `public/contactform.html`, substitua `SUA_SITE_KEY` pela SITE KEY pública do Google reCAPTCHA. No `.env`, configure `RECAPTCHA_SECRET_KEY`.

## Executar

```bash
npm run dev
```

Acesse `http://localhost:3200/` (ou a porta configurada em `PORT`).

## Escolhas apresentadas no PDF

- A validação Deep Email Validator é a opção usada no `server.js` principal.
- Regex é uma alternativa ao Deep Email Validator, não uma validação adicional obrigatória.
- SMTP é a opção usada no `server.js` principal.
- A API Mailtrap está separada em `alternativas/server-api.js`, como alternativa ao SMTP.
- `email-testing.js` demonstra a etapa de teste do Mailtrap.

Para usar a alternativa Regex ou API, consulte os comentários e os arquivos em `alternativas/`. Não execute dois servidores ao mesmo tempo na mesma porta.

## Segurança

- Não envie o arquivo `.env` ao GitHub.
- O `.gitignore` ignora `.env` e `node_modules/`.
- Use `.env.example` sem credenciais reais.
- Não publique a SECRET KEY do reCAPTCHA nem o token Mailtrap.
