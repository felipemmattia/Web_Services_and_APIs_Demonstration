# Apresentação Interativa de Web Services

Este projeto é um protótipo (MVP) de uma apresentação técnica, em formato de site funcional, construído com **HTML, CSS e JavaScript vanilla**. O objetivo é demonstrar na prática os conceitos-chave de Web Services, como REST, SOAP e XML-RPC, focado para uma entrevista técnica.

## Funcionalidades

- **Conceitos de Web Services:** Explicações claras sobre arquitetura peer-to-peer, eliminação de redundância e os principais protocolos.
- **Demonstração REST (ViaCEP):** Integração completa e funcional com a API pública do ViaCEP para buscar endereços.
- **Demonstração SOAP (Conversor de Temperatura):** Exemplo de estruturação de XML Envelope e parsing do retorno em XML (simulado no frontend devido a bloqueios de CORS em navegadores).
- **Demonstração XML-RPC:** Exemplo de como chamadas de procedimentos remotos podem ser feitas construindo os payloads corretos em XML.
- **Interface Profissional:** Layout responsivo construído usando W3.CSS e ícones do FontAwesome.

## Como Rodar o Projeto Localmente

Por se tratar de um projeto frontend estático usando tecnologias padrão da web (HTML, CSS, JS Vanilla), rodar este projeto é muito simples e não requer a instalação de pacotes complexos (como Node.js, npm, etc).

Você pode visualizar o projeto de duas formas:

### Opção 1: Abrindo o arquivo diretamente (Mais rápido)
1. Extraia/baixe os arquivos do projeto para uma pasta no seu computador.
2. Dê um duplo clique no arquivo `index.html`.
3. O projeto abrirá no seu navegador padrão (Chrome, Firefox, Edge, etc) e estará pronto para uso.

### Opção 2: Usando um Servidor Local Simples (Recomendado)
Alguns navegadores podem bloquear requisições `fetch` locais (via protocolo `file://`) dependendo de configurações de segurança mais estritas. Para garantir 100% de funcionamento:

**Com Python (já vem instalado na maioria dos sistemas Unix/Mac):**
1. Abra o terminal ou prompt de comando na pasta do projeto.
2. Execute o comando: `python3 -m http.server 8000` (ou `python -m http.server 8000`).
3. Acesse `http://localhost:8000` no seu navegador.

**Com Node.js/npx:**
1. Abra o terminal na pasta do projeto.
2. Execute: `npx serve` ou `npx http-server`.
3. Acesse o link fornecido no terminal (geralmente `http://localhost:3000` ou `8080`).

**Com VS Code:**
1. Abra a pasta do projeto no VS Code.
2. Instale a extensão "Live Server".
3. Clique com o botão direito no arquivo `index.html` e selecione "Open with Live Server".

## Tecnologias Utilizadas

- **HTML5** e **CSS3** (W3.CSS framework para estilização responsiva)
- **JavaScript (ES6+)** - Uso nativo das APIs `fetch` e `DOMParser`
- **FontAwesome** para ícones

## Nota sobre as Requisições SOAP e XML-RPC
Devido às rígidas políticas de **CORS (Cross-Origin Resource Sharing)** aplicadas por navegadores modernos, requisições de frontend direto (sem um servidor backend/proxy) para endpoints públicos de SOAP (como W3Schools) geralmente são bloqueadas. Para fins desta demonstração de MVP frontend, o tráfego de rede para os exemplos SOAP e XML-RPC foi adequadamente simulado via `setTimeout` mantendo, no entanto, toda a manipulação do payload em XML e o parsing (`DOMParser`) funcionando conforme seria em um ambiente real. O exemplo do REST (ViaCEP) faz requisições reais pela rede de forma plena.
