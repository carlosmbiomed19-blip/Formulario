
# Formulário de Inscrição — Programa Trilhas

## Sobre o projeto

Este projeto foi desenvolvido como parte do Desafio 2 do Programa Trilhas, com o objetivo de criar um formulário de inscrição utilizando tecnologias de desenvolvimento web.

A interface foi desenvolvida com base no protótipo disponibilizado no Figma, buscando manter a fidelidade visual, a organização dos elementos, a responsividade e a facilidade de utilização.

## Objetivos

- Desenvolver uma interface de inscrição organizada e intuitiva.
- Reproduzir os elementos visuais apresentados no Figma.
- Aplicar conceitos de HTML, CSS e JavaScript.
- Adaptar a interface para diferentes tamanhos de tela.
- Implementar a validação dos dados informados pelo participante.
- Utilizar Git e GitHub para o versionamento e o desenvolvimento colaborativo.

## Tecnologias utilizadas

- HTML5 — estruturação da página.
- CSS3 — estilização e responsividade.
- JavaScript — máscaras, validações e interações previstas.
- Git — controle de versão.
- GitHub — gerenciamento do repositório e colaboração.
- Figma — referência para o desenvolvimento da interface.
- Visual Studio Code — ambiente de desenvolvimento.

## Campos do formulário

O formulário possui os seguintes campos:

- Nome completo.
- Data de nascimento.
- CPF.
- Sexo.
- E-mail.
- Telefone.
- Aceitação dos Termos e Condições e da Política de Privacidade.

## Funcionalidades implementadas

- Estruturação da página de inscrição.
- Estilização baseada no protótipo do Figma.
- Utilização da fonte Poppins.
- Inserção da ilustração e dos logotipos institucionais.
- Organização dos campos e botões.
- Layout responsivo para computadores, tablets e celulares.
- Painel lateral fixo durante a rolagem em computadores.
- Estilização dos estados de validação.
- Estrutura para apresentação de mensagens de erro.
- Configuração dos limites de caracteres dos campos.
- Preparação dos campos para máscaras automáticas.

## Funcionalidades em desenvolvimento e integração

- Máscara automática da data de nascimento.
- Máscara automática do CPF.
- Máscara automática do telefone.
- Validação do endereço de e-mail.
- Validação do número de telefone.
- Validação do CPF.
- Validação da data de nascimento.
- Exibição dinâmica das mensagens de erro.
- Testes funcionais e integração final.

## Formatos dos campos

| Campo | Formato esperado |
|---|---|
| Data de nascimento | DD/MM/AAAA |
| CPF | 000.000.000-00 |
| Telefone celular | (00) 00000-0000 |
| Telefone fixo | (00) 0000-0000 |
| E-mail | exemplo@email.com |

## Estrutura do projeto

    Formulario/
    ├── assets/
    │   ├── fonts/
    │   └── images/
    │       ├── ilustracao.png
    │       └── logos.png
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    ├── index.html
    └── README.md

## Como executar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/carlosmbiomed19-blip/Formulario.git
```

### 2. Acessar a pasta do projeto

```bash
cd Formulario
```

### 3. Abrir o formulário

Abra o arquivo `index.html` em um navegador.

Também é possível utilizar a extensão Live Server do Visual Studio Code para executar o projeto localmente.

Não é necessário instalar dependências adicionais.

## Responsividade

A interface foi desenvolvida para se adaptar a diferentes tamanhos de tela, utilizando Flexbox e Media Queries.

Os principais pontos de quebra utilizados foram:

| Largura da tela | Adaptação |
|---|---|
| Até 1200 px | Ajustes para notebooks |
| Até 900 px | Organização para tablets |
| Até 600 px | Organização para celulares |
| Até 360 px | Ajustes para celulares menores |

## Divisão de responsabilidades

### Integrante 1 — Carlos

- Desenvolvimento da estrutura HTML.
- Estilização da interface com CSS.
- Aplicação dos parâmetros visuais do Figma.
- Inserção de imagens e logotipos.
- Desenvolvimento da responsividade.
- Preparação dos campos para validação.
- Estilização das mensagens de erro.
- Documentação do projeto.

### Integrante 2

- Desenvolvimento das funcionalidades em JavaScript.
- Implementação das máscaras automáticas.
- Validação do e-mail.
- Validação do telefone.
- Validação do CPF.
- Validação da data de nascimento.
- Exibição dinâmica das mensagens de erro.

### Atividades em conjunto

- Integração entre HTML, CSS e JavaScript.
- Testes funcionais.
- Revisão do projeto.
- Correções finais.
- Preparação da entrega.

## Versionamento

O desenvolvimento é realizado utilizando branches para separar as responsabilidades dos integrantes.

| Branch | Finalidade |
|---|---|
| main | Versão principal do projeto |
| feature/layout | Desenvolvimento da interface |
| feature/validacao | Desenvolvimento das validações |

As alterações são registradas por meio de commits e integradas à branch principal após a revisão do código.

## Referências

- Programa Trilhas — Desafio 2.
- Protótipo do formulário disponibilizado no Figma.
- MDN Web Docs — https://developer.mozilla.org/pt-BR/
- Google Fonts — https://fonts.google.com/
- Git — https://git-scm.com/
- GitHub — https://github.com/

## Status do projeto

Em desenvolvimento, com a interface implementada e as etapas de integração e testes funcionais em andamento.

---

Projeto desenvolvido para fins educacionais como parte do Programa Trilhas.
