// Alternativa do PDF: usar Regex em vez do pacote deep-email-validator.
// Para usar esta versão, copie a função isEmailValid e substitua a validação
// com validate(email) pela chamada isEmailValid(email) no endpoint.

const emailRegex =
/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

function isEmailValid(email) {
    // Verifica se o email está definido e não é muito longo
    if (!email || email.length > 254) return false;

    // Usa uma única verificação de regex para as partes padrão do email
    if (!emailRegex.test(email)) return false;

    // Divide uma vez e realiza verificações de comprimento nas partes
    const parts = email.split("@");
    if (parts[0].length > 64) return false;

    // Realiza verificações de comprimento nas partes do domínio
    const domainParts = parts[1].split(".");
    if (domainParts.some(part => part.length > 63)) return false;

    // Se todas as verificações passarem, o email é válido
    return true;
}

// Dentro da rota /send-email, a validação do PDF fica assim:
//
// if (!isEmailValid(email)) {
//     return res.status(400).json({
//         status: 'error',
//         message: 'Email não é válido. Por favor, tente novamente!'
//     });
// }
