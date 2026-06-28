// ===================================================================
//  CADASTRO DE USUARIO - JavaScript
//  Aqui fica toda a logica do formulario.
// ===================================================================


// -------------------------------------------------------------------
//  VARIAVEIS
//  Vou criar uma "lista" (array) com tres CEPs de exemplo.
//  Eles servem para testar caso a internet nao funcione.
// -------------------------------------------------------------------

var cepExemplo1 = "01310100";
var cidadeExemplo1 = "SP";
var ruaExemplo1 = "Avenida Paulista";
var bairroExemplo1 = "Bela Vista";

var cepExemplo2 = "20040002";
var cidadeExemplo2 = "RJ";
var ruaExemplo2 = "Avenida Rio Branco";
var bairroExemplo2 = "Centro";


// -------------------------------------------------------------------
//  FUNCAO: mostrar aba
//  Recebe um numero (1 ou 2) e mostra a parte certa do formulario.
// -------------------------------------------------------------------

function mostrarAba(numero) {

    // Pego os pedacos do HTML pelo id
    var parte1 = document.getElementById("parte1");
    var parte2 = document.getElementById("parte2");
    var botao1 = document.getElementById("botaoAba1");
    var botao2 = document.getElementById("botaoAba2");

    if (numero == 1) {
        // Mostra a parte 1 e esconde a parte 2
        parte1.style.display = "block";
        parte2.style.display = "none";
        botao1.className = "aba-ativa";
        botao2.className = "";
    } else {
        // Mostra a parte 2 e esconde a parte 1
        parte1.style.display = "none";
        parte2.style.display = "block";
        botao1.className = "";
        botao2.className = "aba-ativa";
    }
}


// -------------------------------------------------------------------
//  FUNCAO: mostrar aviso
//  Recebe uma cor ("verde" ou "amarelo") e um texto.
//  Mostra a mensagem por 3 segundos e depois some.
// -------------------------------------------------------------------

function mostrarAviso(cor, texto) {

    var aviso = document.getElementById("aviso");
    aviso.textContent = texto;

    if (cor == "verde") {
        aviso.className = "aviso aviso-verde";
    } else {
        aviso.className = "aviso aviso-amarelo";
    }

    // Depois de 3000 milisegundos (3 segundos) some o aviso
    setTimeout(function () {
        aviso.className = "aviso";
    }, 3000);
}


// -------------------------------------------------------------------
//  FUNCAO: ir para a parte 2
//  Antes de avancar, confere se os campos da parte 1 estao preenchidos.
// -------------------------------------------------------------------

function irParaParte2() {

    // Pego os valores digitados. O .value pega o texto que esta no campo.
    var nome = document.getElementById("nome").value;
    var sobrenome = document.getElementById("sobrenome").value;
    var genero = document.getElementById("genero").value;

    // Essa variavel comeca verdadeira. Se algo der errado, vira falsa.
    var estaTudoCerto = true;

    // Confere o nome
    if (nome == "") {
        document.getElementById("erroNome").textContent = "Digite o nome.";
        estaTudoCerto = false;
    } else {
        document.getElementById("erroNome").textContent = "";
    }

    // Confere o sobrenome
    if (sobrenome == "") {
        document.getElementById("erroSobrenome").textContent = "Digite o sobrenome.";
        estaTudoCerto = false;
    } else {
        document.getElementById("erroSobrenome").textContent = "";
    }

    // Confere o genero
    if (genero == "") {
        document.getElementById("erroGenero").textContent = "Escolha o genero.";
        estaTudoCerto = false;
    } else {
        document.getElementById("erroGenero").textContent = "";
    }

    // So avanca se estiver tudo certo
    if (estaTudoCerto == true) {
        mostrarAba(2);
    }
}


// -------------------------------------------------------------------
//  FUNCAO: buscar CEP
//  Pega o CEP digitado e procura o endereco na internet (API ViaCEP).
// -------------------------------------------------------------------

function buscarCep() {

    // Pego o que foi digitado no campo de CEP
    var cepDigitado = document.getElementById("cep").value;

    // Tiro tudo que nao for numero (tracos, espacos...)
    var cepSoNumeros = cepDigitado.replace(/[^0-9]/g, "");

    // Se estiver vazio, nao faz nada
    if (cepSoNumeros == "") {
        return;
    }

    // O CEP precisa ter 8 numeros
    if (cepSoNumeros.length != 8) {
        document.getElementById("erroCep").textContent = "O CEP precisa ter 8 numeros.";
        return;
    }

    // Limpa o erro
    document.getElementById("erroCep").textContent = "";

    // Monto o endereco da API juntando os textos
    var enderecoApi = "https://viacep.com.br/ws/" + cepSoNumeros + "/json/";

    // Chamo a API. O fetch busca os dados na internet.
    fetch(enderecoApi)
        .then(function (resposta) {
            return resposta.json();
        })
        .then(function (dados) {
            // Se a API disser que tem erro, o CEP nao existe
            if (dados.erro == true) {
                mostrarAviso("amarelo", "CEP nao encontrado.");
            } else {
                preencherEndereco(dados.uf, dados.logradouro, dados.bairro);
                mostrarAviso("verde", "Endereco encontrado.");
            }
        })
        .catch(function () {
            // Se a internet falhar, tento usar os CEPs de exemplo
            usarCepDeExemplo(cepSoNumeros);
        });
}


// -------------------------------------------------------------------
//  FUNCAO: usar CEP de exemplo
//  So e chamada quando a internet nao funciona.
// -------------------------------------------------------------------

function usarCepDeExemplo(cep) {

    if (cep == cepExemplo1) {
        preencherEndereco(cidadeExemplo1, ruaExemplo1, bairroExemplo1);
        mostrarAviso("verde", "Endereco encontrado (modo exemplo).");
    } else if (cep == cepExemplo2) {
        preencherEndereco(cidadeExemplo2, ruaExemplo2, bairroExemplo2);
        mostrarAviso("verde", "Endereco encontrado (modo exemplo).");
    } else {
        mostrarAviso("amarelo", "Sem internet. Tente 01310-100 ou 20040-002.");
    }
}


// -------------------------------------------------------------------
//  FUNCAO: preencher endereco
//  Coloca o estado, a rua e o bairro nos campos da tela.
// -------------------------------------------------------------------

function preencherEndereco(estado, rua, bairro) {
    document.getElementById("estado").value = estado;
    document.getElementById("rua").value = rua;
    document.getElementById("bairro").value = bairro;
}


// -------------------------------------------------------------------
//  FUNCAO: salvar
//  Confere os campos da parte 2 e abre a janela de resumo.
// -------------------------------------------------------------------

function salvar() {

    var cep = document.getElementById("cep").value;
    var estado = document.getElementById("estado").value;
    var numero = document.getElementById("numero").value;

    var estaTudoCerto = true;

    // Confere o CEP
    if (cep == "") {
        document.getElementById("erroCep").textContent = "Digite o CEP.";
        estaTudoCerto = false;
    }

    // Confere se o endereco foi buscado
    if (estado == "") {
        mostrarAviso("amarelo", "Busque um CEP para preencher o endereco.");
        estaTudoCerto = false;
    }

    // Confere o numero
    if (numero == "") {
        document.getElementById("erroNumero").textContent = "Digite o numero.";
        estaTudoCerto = false;
    } else {
        document.getElementById("erroNumero").textContent = "";
    }

    // Se faltou algo, para por aqui
    if (estaTudoCerto == false) {
        return;
    }

    // Se chegou aqui, esta tudo certo. Monto o texto do resumo.
    montarResumo();

    // Mostro a janela escura com o resumo
    document.getElementById("fundoEscuro").style.display = "block";
}


// -------------------------------------------------------------------
//  FUNCAO: montar resumo
//  Junta todos os dados digitados num texto so e mostra na janela.
// -------------------------------------------------------------------

function montarResumo() {

    // Pego todos os valores de novo
    var nome = document.getElementById("nome").value;
    var sobrenome = document.getElementById("sobrenome").value;
    var genero = document.getElementById("genero").value;
    var cep = document.getElementById("cep").value;
    var estado = document.getElementById("estado").value;
    var rua = document.getElementById("rua").value;
    var bairro = document.getElementById("bairro").value;
    var numero = document.getElementById("numero").value;
    var complemento = document.getElementById("complemento").value;

    // Vou montar um texto grande juntando tudo (concatenacao de strings)
    var texto = "";
    texto = texto + "<div class='linha-resumo'>Nome: " + nome + " " + sobrenome + "</div>";
    texto = texto + "<div class='linha-resumo'>Genero: " + genero + "</div>";
    texto = texto + "<div class='linha-resumo'>Endereco: " + rua + ", " + numero + "</div>";
    texto = texto + "<div class='linha-resumo'>Bairro: " + bairro + " - " + estado + "</div>";
    texto = texto + "<div class='linha-resumo'>CEP: " + cep + "</div>";

    // O complemento so aparece se o usuario tiver digitado algo
    if (complemento != "") {
        texto = texto + "<div class='linha-resumo'>Complemento: " + complemento + "</div>";
    }

    // Coloco esse texto dentro da janela
    document.getElementById("textoResumo").innerHTML = texto;
}


// -------------------------------------------------------------------
//  FUNCAO: fechar resumo
//  Esconde a janela escura (botao Editar).
// -------------------------------------------------------------------

function fecharResumo() {
    document.getElementById("fundoEscuro").style.display = "none";
}


// -------------------------------------------------------------------
//  FUNCAO: confirmar
//  Fecha a janela, mostra mensagem de sucesso e limpa o formulario.
// -------------------------------------------------------------------

function confirmar() {

    // Esconde a janela
    fecharResumo();

    // Mostra mensagem de sucesso
    mostrarAviso("verde", "Cadastro feito com sucesso!");

    // Limpa todos os campos (deixa em branco)
    document.getElementById("nome").value = "";
    document.getElementById("sobrenome").value = "";
    document.getElementById("genero").value = "";
    document.getElementById("cep").value = "";
    document.getElementById("estado").value = "";
    document.getElementById("rua").value = "";
    document.getElementById("bairro").value = "";
    document.getElementById("numero").value = "";
    document.getElementById("complemento").value = "";

    // Volta para a primeira aba
    mostrarAba(1);
}
