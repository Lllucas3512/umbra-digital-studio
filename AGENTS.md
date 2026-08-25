# UMBRA DIGITAL STUDIO — AGENTS.md

## Sobre o projeto

Este repositório contém o site oficial da Umbra Digital Studio.

A Umbra é um estúdio de criação de sites e soluções digitais.
O site funciona simultaneamente como:

- site institucional da Umbra;
- principal vitrine comercial;
- portfólio;
- demonstração da qualidade visual e técnica entregue aos clientes;
- canal de geração de contatos e pedidos de orçamento.

Este não é um projeto conceitual. É o site oficial da marca.

---

## Objetivo principal

O site deve explicar de maneira clara:

1. O que a Umbra faz.
2. Por que um bom site importa para um negócio.
3. Por que escolher a Umbra.
4. Como funciona o processo.
5. Quais serviços são oferecidos.
6. Quais projetos já foram desenvolvidos.
7. Como solicitar orçamento ou entrar em contato.

Conversão e clareza comercial são tão importantes quanto impacto visual.

---

## Identidade visual

Preservar a identidade existente da Umbra.

Características principais:

- predominância de preto;
- azul elétrico como cor principal de destaque;
- branco e tons de cinza para textos;
- estética dark premium;
- minimalista;
- sofisticada;
- tecnológica;
- futurista sem exageros;
- uso de profundidade e movimento de maneira controlada;
- eclipse como principal elemento/símbolo visual.

Tipografia principal:

- Space Grotesk.

Headline principal:

"Ideias ganham forma digital."

Não descaracterizar essa identidade sem solicitação explícita.

---

## Direção de design

O site deve transmitir:

- tecnologia;
- confiança;
- profissionalismo;
- criatividade;
- qualidade;
- modernidade.

Evitar:

- aparência de template genérico;
- excesso de efeitos apenas decorativos;
- estética excessivamente gamer;
- excesso de neon;
- excesso de blur;
- excesso de elementos 3D;
- animações que prejudiquem leitura;
- sacrificar usabilidade por impacto visual.

A interface deve parecer premium, mas continuar comercial e fácil de navegar.

---

## Performance

Performance é prioridade alta.

Evitar:

- listeners desnecessários de mousemove;
- animações contínuas pesadas;
- transforms 3D excessivos;
- blur muito grande;
- partículas desnecessárias;
- bibliotecas pesadas para efeitos simples;
- re-renderizações desnecessárias;
- imagens sem otimização.

Sempre preferir soluções leves.

Quando possível:

- usar CSS para efeitos simples;
- utilizar animações baseadas em transform e opacity;
- lazy-load de recursos apropriados;
- otimizar imagens;
- respeitar prefers-reduced-motion.

Não reintroduzir cursor customizado.

O cursor padrão do navegador deve ser preservado.

---

## Responsividade

Mobile é prioridade.

Toda alteração visual deve ser verificada em:

- desktop;
- tablet;
- smartphone.

Evitar:

- overflow horizontal;
- textos cortados;
- títulos excessivamente grandes no mobile;
- botões pequenos;
- elementos sobrepostos;
- animações problemáticas em dispositivos móveis.

---

## Estrutura geral

Preservar a estrutura existente quando ela estiver funcionando bem.

Principais áreas esperadas no site:

- Hero;
- Serviços;
- benefícios / importância de um bom site;
- Projetos em destaque;
- diferenciais / confiança;
- Processo;
- planos ou formas de contratação quando aplicável;
- Umbra Lab;
- Sobre;
- FAQ;
- CTA final;
- contato/footer.

Não adicionar novas seções apenas para aumentar o tamanho da página.

---

## Portfólio

Projetos atualmente relevantes para o portfólio:

### Barbearia Tatuí

Projeto de site comercial para uma barbearia local.

IMPORTANTE:
O projeto anteriormente utilizava o nome "Barbearia Avengers".
O nome atual e correto para o portfólio é:

"Barbearia Tatuí"

Não voltar a utilizar "Avengers" nas novas alterações.

### Lua / Lunário

Projeto conceitual com maior foco em:

- experiência visual;
- criatividade;
- animação;
- atmosfera.

### Umbra

O próprio site da Umbra também demonstra o nível de design e desenvolvimento oferecido pelo estúdio.

Outros projetos poderão ser adicionados posteriormente.

---

## Serviços

A Umbra trabalha inicialmente com serviços relacionados a:

- sites institucionais;
- landing pages;
- manutenção;
- hospedagem;
- domínio;
- SEO básico.

Não inventar serviços adicionais sem necessidade.

---

## Conversão

O site deve incentivar principalmente:

- contato;
- solicitação de orçamento;
- conversa pelo WhatsApp.

CTAs devem ser claros.

Evitar linguagem excessivamente agressiva de vendas.

---

## Confiança

Não inventar:

- número de clientes;
- número de projetos;
- anos de experiência;
- faturamento;
- avaliações;
- depoimentos;
- métricas comerciais.

A confiança deve ser construída através de informações reais, como:

- atendimento;
- personalização;
- processo claro;
- contrato;
- suporte;
- responsividade;
- domínio pertencente ao cliente;
- manutenção;
- transparência;
- qualidade dos projetos apresentados.

---

## Conteúdo comercial

Priorizar textos:

- objetivos;
- claros;
- curtos;
- comerciais;
- fáceis de escanear.

Evitar grandes blocos de texto.

O site deve deixar claro que a Umbra cria sites profissionais, rápidos e personalizados.

---

## Contato e redes sociais

O Instagram oficial da Umbra é:

@umbra_digitalstudio

Links e dados de contato devem ficar centralizados e fáceis de alterar.

Não inventar dados de contato.

---

## Arquitetura do código

Priorizar:

- componentes reutilizáveis;
- código legível;
- nomes claros;
- organização;
- manutenção simples;
- dependências mínimas;
- configuração centralizada de textos, links e contatos quando possível.

Antes de criar um novo componente, verificar se já existe um componente adequado.

Antes de instalar uma nova dependência, verificar se a funcionalidade pode ser implementada com o que o projeto já utiliza.

---

## Alterações

Antes de alterações grandes:

1. analisar a implementação existente;
2. identificar componentes reutilizáveis;
3. identificar animações existentes;
4. entender o comportamento responsivo;
5. verificar impacto de performance.

Não reconstruir o site do zero quando uma alteração localizada resolver.

Preservar partes que já funcionam bem.

---

## Segurança durante alterações

Não apagar ou substituir grandes partes do projeto sem necessidade.

Para alterações importantes:

- explicar resumidamente o que será alterado;
- fazer mudanças focadas;
- executar verificações disponíveis;
- informar erros encontrados.

Não alterar arquivos de configuração sem necessidade.

Não inserir segredos ou credenciais diretamente no código.

---

## Git

Este projeto utiliza Git para versionamento.

Alterações importantes devem ser pequenas e compreensíveis.

Antes de mudanças grandes, é recomendável garantir que exista um commit estável.

Não executar ações destrutivas no Git sem autorização explícita.

Não usar force push.

Não apagar histórico.

---

## Deploy

O projeto deve continuar compatível com o processo de publicação definido para a Umbra.

Alterações não devem criar dependência desnecessária do ambiente do ChatGPT Work/Sites.

O código deve continuar podendo ser mantido localmente pelo VS Code.

---

## Fluxo de trabalho

Fluxo preferido:

ChatGPT Work/Sites
→ exportação da base
→ VS Code
→ Codex
→ testes locais
→ Git
→ GitHub
→ deploy
→ domínio.

Work deve ser utilizado principalmente para criação ou alterações visuais grandes.

Pequenas alterações, correções e integrações devem preferencialmente ser feitas no código após a exportação.

---

## Regra principal para o Codex

Antes de modificar qualquer parte significativa do site:

LEIA ESTE AGENTS.md E ANALISE A IMPLEMENTAÇÃO EXISTENTE.

Não recrie componentes ou páginas sem primeiro verificar o que já existe.

O objetivo é evoluir o site da Umbra mantendo:

IDENTIDADE + PERFORMANCE + QUALIDADE + CONVERSÃO + MANUTENIBILIDADE.