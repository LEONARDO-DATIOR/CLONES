function status(request, response) {
    response.status(200).json({ chave: "Teste de resposta [NÃO]" });
}

export default status;
