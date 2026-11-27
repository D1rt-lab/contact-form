require('dotenv').config();
const express = require('express');
const { MailtrapClient } = require('mailtrap');
const { validate } = require('deep-email-validator');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.static('public'));
app.use(express.json());

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'contactform.html'));
});

// Function to verify reCAPTCHA
async function verifyRecaptcha(token) {
    const recaptchaSecret = process.env.RECAPTCHA_SECRET_KEY;
    const recaptchaUrl = `https://www.google.com/recaptcha/api/siteverify?secret=${recaptchaSecret}&response=${token}`;

    const response = await fetch(recaptchaUrl, { method: 'POST' });
    const result = await response.json();

    return result.success;
}

// Endpoint para lidar com submissão de formulário e enviar email
app.post('/send-email', async (req, res) => {
    const { name, email, subject, message, 'g-recaptcha-response': recaptchaToken } = req.body;

    if (!name || !email || !subject || !message || !recaptchaToken) {
        return res.status(400).json({
            status: 'error',
            message: 'Campos obrigatórios faltando!'
        });
    }

    // Verifica o token do reCAPTCHA
    const isRecaptchaValid = await verifyRecaptcha(recaptchaToken);
    if (!isRecaptchaValid) {
        return res.status(400).json({
            status: 'error',
            message: 'Verificação do reCAPTCHA falhou. Por favor, tente novamente.'
        });
    }

    // Valida o email
    const validationResult = await validate(email);

    if (!validationResult.valid) {
        return res.status(400).json({
            status: 'error',
            message: 'Email não é válido. Por favor, tente novamente!',
            reason: validationResult.reason
        });
    }

    // Configura o provedor mailtrap e define o remetente
    const client = new MailtrapClient({ token: process.env.MAILTRAP_TOKEN });
    const sender = { name: "NodeJS App", email: process.env.EMAIL_FROM };

    // Envia email
    try {
        const response = await client.send({
            from: sender,
            to: [{ email: process.env.EMAIL_TO }],
            subject: subject,
            text: `From: ${name}\nEmail: ${email}\n\n${message}`,
        });

        console.log('Email enviado: ', response.message_ids);
        res.status(200).json({
            status: 'success',
            message: 'Email enviado com sucesso'
        });
    } catch (error) {
        console.log('Erro:', error);
        res.status(500).json({
            status: 'error',
            message: 'Falha ao enviar email devido a erro no servidor.'
        });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor funcionando na porta ${PORT}`);
});
