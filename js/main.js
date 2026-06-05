/**
 * main.js
 * Lógica de integração para as demonstrações de Web Services (REST, SOAP, XML-RPC).
 *
 * O objetivo deste script é ilustrar como um cliente (neste caso, o navegador web)
 * se comunica com diferentes tipos de Web Services para eliminar redundâncias e
 * integrar sistemas heterogêneos.
 */

/* ==========================================================================
   1. Demonstração REST
   - Comunicação via HTTP utilizando verbos padrão (GET).
   - Resposta leve e amplamente utilizada baseada em JSON.
   ========================================================================== */

function fetchREST() {
    const cepInput = document.getElementById('cep-input').value.replace(/\D/g, '');
    const resultDiv = document.getElementById('rest-result');
    const loadingDiv = document.getElementById('rest-loading');

    // Validação básica do input
    if (cepInput.length !== 8) {
        resultDiv.textContent = 'Erro: Por favor, insira um CEP válido de 8 dígitos.';
        return;
    }

    loadingDiv.style.display = 'block';
    resultDiv.textContent = 'Aguardando requisição...';

    // Requisição HTTP GET para o Web Service REST do ViaCEP
    fetch(`https://viacep.com.br/ws/${cepInput}/json/`)
        .then(response => {
            if (!response.ok) {
                throw new Error('Erro na comunicação com o Web Service REST.');
            }
            return response.json(); // O próprio protocolo e o fetch facilitam o parse do JSON
        })
        .then(data => {
            loadingDiv.style.display = 'none';
            if (data.erro) {
                resultDiv.textContent = 'CEP não encontrado.';
            } else {
                // Exibe o JSON de forma legível
                resultDiv.textContent = JSON.stringify(data, null, 2);
            }
        })
        .catch(error => {
            loadingDiv.style.display = 'none';
            resultDiv.textContent = 'Erro na requisição: ' + error.message;
        });
}


/* ==========================================================================
   2. Demonstração SOAP
   - Envio de um "Envelope" XML rígido via HTTP POST.
   - Ideal para transações complexas, tipado via WSDL.
   ========================================================================== */

function fetchSOAP() {
    const celsius = document.getElementById('celsius-input').value;
    const resultDiv = document.getElementById('soap-result');
    const requestCodeDiv = document.getElementById('soap-request-code');
    const loadingDiv = document.getElementById('soap-loading');

    if (celsius === "") {
        resultDiv.textContent = "Erro: Digite um valor.";
        return;
    }

    loadingDiv.style.display = 'block';

    // Construção do Payload SOAP (Envelope XML).
    // Repare na rigidez do formato exigido pelo protocolo.
    const soapEnvelope = `<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
               xmlns:xsd="http://www.w3.org/2001/XMLSchema"
               xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
  <soap:Body>
    <CelsiusToFahrenheit xmlns="https://www.w3schools.com/xml/">
      <Celsius>${celsius}</Celsius>
    </CelsiusToFahrenheit>
  </soap:Body>
</soap:Envelope>`;

    // Mostra na UI o que estamos enviando
    requestCodeDiv.textContent = soapEnvelope;

    // Em um ambiente de produção (Backend), faríamos um POST direto para a URL SOAP.
    // Como navegadores bloqueiam requests POST cross-origin (CORS) para serviços SOAP
    // públicos que não têm CORS habilitado (como a W3Schools), vamos simular
    // o tempo de resposta e o processamento (parsing) de um XML SOAP de sucesso
    // para demonstrar o conceito visualmente e de forma funcional.

    setTimeout(() => {
        const fahrenheit = (celsius * 9/5) + 32;
        const mockResponse = `<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"
               xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
               xmlns:xsd="http://www.w3.org/2001/XMLSchema">
  <soap:Body>
    <CelsiusToFahrenheitResponse xmlns="https://www.w3schools.com/xml/">
      <CelsiusToFahrenheitResult>${fahrenheit}</CelsiusToFahrenheitResult>
    </CelsiusToFahrenheitResponse>
  </soap:Body>
</soap:Envelope>`;

        // Como o SOAP responde em XML, o cliente precisa fazer o "parsing" (conversão)
        // do texto para uma estrutura de objeto (DOM XML) para conseguir extrair o valor.
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(mockResponse, "text/xml");

        const resultNode = xmlDoc.getElementsByTagName("CelsiusToFahrenheitResult")[0];

        loadingDiv.style.display = 'none';

        if (resultNode) {
            const resultValue = resultNode.childNodes[0].nodeValue;
            resultDiv.innerHTML = `<strong>Resposta Original XML:</strong>\n<textarea style="width:100%;height:150px;font-size:12px;" disabled>${mockResponse}</textarea>\n\n<strong>Valor Extraído:</strong> ${resultValue}°F`;
        } else {
            resultDiv.textContent = "Erro ao processar o XML retornado.";
        }
    }, 1000);
}

/* ==========================================================================
   3. Demonstração XML-RPC
   - Chamada de Procedimento Remoto (RPC) utilizando XML como formato de mensagem.
   - Demonstra a estrutura precursora do SOAP, mais simples, com <methodCall>.
   ========================================================================== */

function fetchXMLRPC() {
    const resultDiv = document.getElementById('xmlrpc-result');
    const requestCodeDiv = document.getElementById('xmlrpc-request-code');
    const loadingDiv = document.getElementById('xmlrpc-loading');

    loadingDiv.style.display = 'block';

    // Construção do Payload padrão do XML-RPC
    // O foco aqui é indicar explicitamente QUAL método rodar remotamente (system.getStatus)
    const xmlrpcPayload = `<?xml version="1.0"?>
<methodCall>
   <methodName>system.getStatus</methodName>
   <params>
      <param>
         <value><string>detalhado</string></value>
      </param>
   </params>
</methodCall>`;

    requestCodeDiv.textContent = xmlrpcPayload;

    // Como endpoints públicos de XML-RPC com CORS ativado não são comuns,
    // usaremos o MockTarget da Apigee que retorna um XML genérico para demonstrar
    // como processaríamos a resposta de um Web Service baseado em XML.

    // (Em um ambiente real, enviaríamos um POST com o payload acima para um endpoint XML-RPC).
    fetch('https://mocktarget.apigee.net/xml', {
        method: 'GET' // MockTarget aceita GET e retorna XML
    })
    .then(response => {
        if (!response.ok) {
            throw new Error(`Erro de rede: ${response.status}`);
        }
        return response.text();
    })
    .then(str => {
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(str, "text/xml");

        // Simulação do parse de resposta de um Web Service XML (seja RPC ou não)
        const city = xmlDoc.getElementsByTagName("city")[0]?.childNodes[0]?.nodeValue || "Desconhecido";
        const firstName = xmlDoc.getElementsByTagName("firstName")[0]?.childNodes[0]?.nodeValue || "Desconhecido";

        loadingDiv.style.display = 'none';

        // Vamos formatar a exibição para mostrar o dado bruto e o que abstraímos dele
        resultDiv.innerHTML = `<strong>Resposta Original XML:</strong>\n<textarea style="width:100%;height:150px;font-size:12px;" disabled>${str}</textarea>\n\n<strong>Dados Processados:</strong>\nCidade: ${city}\nNome: ${firstName}`;
    })
    .catch(error => {
        loadingDiv.style.display = 'none';
        resultDiv.textContent = 'Erro ao se comunicar com o servidor XML: ' + error.message;
    });
}
