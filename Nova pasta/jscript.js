let total = 0;
let carrinho = {};
let descontoAplicado = 0;

const cuponsValidos = {
    "DOCE10": 0.10,
    "SABOR20": 0.20,
    "PRIMEIRACOMPRA": 0.15, 
    "MI5": 0.05,
    "FESTA30": 0.30
};

function adicionar(nome, valor) {
    if (carrinho[nome]) {
        carrinho[nome].qtd += 1;
    } else {
        carrinho[nome] = { valor: valor, qtd: 1 };
    }
    total += valor;
    atualizarPedido();
    mostrarNotificacao(`${nome} adicionado! ✅`);
}

function removerPedido() {
    const nomes = Object.keys(carrinho);
    if (nomes.length === 0) return;
    
    const ultimoNome = nomes[nomes.length - 1];
    total -= carrinho[ultimoNome].valor;

    if (carrinho[ultimoNome].qtd > 1) {
        carrinho[ultimoNome].qtd -= 1;
    } else {
        delete carrinho[ultimoNome];
    }
    atualizarPedido();
}

function atualizarPedido() {
    const campoTexto = document.getElementById("pedido");
    const spanTotal = document.getElementById("total");
    const spanContador = document.getElementById("contador");

    let rascunho = "";
    let contagem = 0;

    for (let nome in carrinho) {
        const item = carrinho[nome];
        rascunho += `${item.qtd}x ${nome} - R$ ${(item.valor * item.qtd).toFixed(2)}\n`;
        contagem += item.qtd;
    }

    campoTexto.value = rascunho;
    spanTotal.innerText = total.toFixed(2).replace(".", ",");
    spanContador.innerText = contagem;
    atualizarValoresModal();
}

function validarCupomAutomatico() {
    const cupomTexto = document.getElementById("cupom-input").value.toUpperCase().trim();
    const mensagemErro = document.getElementById("cupom-mensagem");
    
    if (cuponsValidos[cupomTexto]) {
        descontoAplicado = total * cuponsValidos[cupomTexto];
        mensagemErro.innerText = "Cupom aplicado! ✅";
        mensagemErro.style.color = "green";
    } else {
        descontoAplicado = 0;
        mensagemErro.innerText = cupomTexto.length > 0 ? "Cupom inválido ❌" : "";
        mensagemErro.style.color = "red";
    }
    atualizarValoresModal();
}

function atualizarValoresModal() {
    const sub = document.getElementById("modal-subtotal");
    if (!sub) return;
    
    const totalFinal = total - descontoAplicado;
    sub.innerText = total.toFixed(2).replace(".", ",");
    document.getElementById("modal-desconto").innerText = descontoAplicado.toFixed(2).replace(".", ",");
    document.getElementById("modal-total-final").innerText = totalFinal.toFixed(2).replace(".", ",");
}

function finalizarPedido() {
    if (total === 0) { alert("Carrinho vazio!"); return; }
    document.getElementById('modal-finalizar').style.display = 'block';
}

function fecharModal() {
    document.getElementById('modal-finalizar').style.display = 'none';
}

function enviarPedido() {
    const nome = document.getElementById('nome').value;
    const endereco = document.getElementById('endereco').value;
    const pagamento = document.getElementById('pagamento').value;
    const totalFinal = document.getElementById('modal-total-final').innerText;

    if (!nome || !endereco) { alert("Preencha os dados!"); return; }

    const msg = encodeURIComponent(`*Novo Pedido*\n*Cliente:* ${nome}\n*Endereço:* ${endereco}\n*Pagamento:* ${pagamento}\n*Total:* R$ ${totalFinal}`);
    window.open(`https://wa.me/5584981503826?text=${msg}`);
}

function mostrarNotificacao(texto) {
    const toast = document.createElement("div");
    toast.innerText = texto;
    toast.style.cssText = "position:fixed;bottom:20px;right:20px;background:#9c411a;color:white;padding:15px;border-radius:10px;z-index:2000;font-size:14px;";
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
}