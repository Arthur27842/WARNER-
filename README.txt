WARNER BARBEARIA — COMO ABRIR E PUBLICAR
Abrir: dê dois cliques em index.html.
Publicar: envie esta pasta inteira (com a pasta assets/) para o GitHub e conecte o repositório ao Netlify; a cada atualização no GitHub o site se atualiza sozinho.
Imagens: ficam em assets/ (logo, fotos da equipe, serviços, certificados, produtos). Para trocar uma foto, substitua o arquivo mantendo o nome.
Loja: três departamentos. Produtos Capilares (pomadas, gel cola e tônico) estão à venda, em PRODUCTS (app.js); Vestuário e Acessórios mostram um "Em breve" grande. "stock" está vazio (null) em todos: sem quantidade no site até o backend existir.
Pedidos: o formulário abre o WhatsApp do Warner. O desconto de estoque precisa de backend: preencha CFG.api em app.js; cada pedido de produto real envia POST {CFG.api}/pedidos com {id, criadoEm, cliente:{nome,endereco,complemento,telefone}, itens:[{sku,produto,qtd,preco}]}. O servidor deve ignorar ids repetidos, recusar quantidade acima do estoque e nunca deixar negativo.
Ao ligar o backend, atualize a Política de Privacidade (os dados passarão a ser guardados no servidor).

AGENDA COM BLOQUEIO DE HORÁRIOS: veja GUIA-NETLIFY.md (funções em netlify/functions, senha ADMIN_TOKEN, área agenda-admin.html). Duração dos serviços provisória, tabela DUR em app.js e schedule.mjs.
