int# Formulário de Inscrição — Programa Trilhas

## Sobre o projeto

Este projeto foi desenvolvido como parte do Desafio 2 do Programa Trilhas, com o objetivo de criar um formulário de inscrição utilizando tecnologias de desenvolvimento web.

A interface foi desenvolvida com base no protótipo disponibilizado no Figma, buscando manter a fidelidade visual, a organização dos elementos, a responsividade e a facilidade de utilização.

O projeto contempla máscaras automáticas, validação de dados, mensagens de erro, recursos de acessibilidade e testes automatizados.

## Objetivos

- Desenvolver uma interface de inscrição organizada e intuitiva.
- Reproduzir os elementos visuais apresentados no Figma.
- Aplicar conceitos de HTML, CSS e JavaScript.
- Adaptar a interface para diferentes tamanhos de tela.
- Implementar a validação dos dados informados pelo participante.
- Facilitar o preenchimento por meio de máscaras automáticas.
- Verificar o funcionamento das funcionalidades por meio de testes.
- Utilizar Git e GitHub para o versionamento e o desenvolvimento colaborativo.

## Tecnologias utilizadas

- **HTML5:** estruturação da página.
- **CSS3:** estilização e responsividade.
- **JavaScript:** máscaras, validações, interações e testes.
- **Git:** controle de versão.
- **GitHub:** gerenciamento do repositório e colaboração.
- **Figma:** referência para o desenvolvimento da interface.
- **Visual Studio Code:** ambiente de desenvolvimento.
- **Google Fonts:** utilização da fonte Poppins.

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

- Estruturação e estilização responsiva do formulário.
- Máscaras automáticas para data de nascimento, CPF e telefone.
- Limitação da quantidade de dígitos nos campos numéricos.
- Remoção de caracteres não numéricos durante o preenchimento.
- Validação de e-mail.
- Validação de telefone brasileiro com DDD.
- Validação dos dígitos verificadores do CPF.
- Validação da data de nascimento.
- Rejeição de datas inexistentes e futuras.
- Verificação obrigatória da aceitação dos termos.
- Mensagens específicas para campos inválidos.
- Atualização dinâmica dos estados de validação.
- Destaque visual dos campos válidos e inválidos.
- Validação ao sair dos campos.
- Validação ao enviar o formulário.
- Exibição da mensagem de sucesso.
- Limpeza dos campos e dos estados de validação pelo botão Cancelar.
- Execução de testes automatizados.

## Regras de validação

### E-mail

A validação verifica a estrutura do endereço eletrônico informado.

Os critérios utilizados incluem:

- Presença do caractere `@`.
- Existência de conteúdo antes e depois do `@`.
- Existência de domínio com extensão.
- Extensão com pelo menos dois caracteres.
- Ausência de espaços internos.

Caso o endereço seja inválido, o formulário apresenta uma mensagem de erro.

### Telefone

A validação contempla números de telefone fixo e celular.

Os critérios utilizados são:

- Telefone fixo com 10 dígitos.
- Telefone celular com 11 dígitos.
- DDD compreendido entre 11 e 99.
- Telefone celular iniciado pelo número 9 após o DDD.
- Telefone fixo iniciado por um número entre 2 e 5 após o DDD.
- Rejeição de números de assinante formados por dígitos repetidos.

A verificação do DDD utiliza um intervalo numérico simplificado.

### CPF

A validação verifica a consistência matemática do CPF informado.

São realizadas as seguintes verificações:

- Quantidade de 11 dígitos.
- Rejeição de sequências de números iguais.
- Cálculo do primeiro dígito verificador.
- Cálculo do segundo dígito verificador.
- Comparação dos dígitos calculados com os informados.

### Data de nascimento

A data de nascimento é validada considerando:

- Formato DD/MM/AAAA.
- Existência da data informada.
- Quantidade de dias de cada mês.
- Anos bissextos.
- Ano igual ou superior a 1900.
- Rejeição de datas futuras.
- Rejeição de datas incompletas.

### Termos e condições

A aceitação dos Termos e Condições e da Política de Privacidade é obrigatória para concluir a validação do formulário.

Caso o participante tente prosseguir sem marcar a caixa de seleção, o sistema:

- Impede o prosseguimento da inscrição.
- Destaca o checkbox com um contorno vermelho.
- Apresenta uma mensagem de erro.
- Atualiza o atributo de acessibilidade `aria-invalid`.
- Direciona o foco ao primeiro elemento inválido.

A mensagem apresentada é:

> Você precisa aceitar os Termos e Condições e a Política de Privacidade.

Após a seleção do checkbox, a mensagem de erro é removida automaticamente.

## Formatos dos campos

| Campo | Formato esperado | Caracteres no formato completo |
|---|---|---:|
| Data de nascimento | DD/MM/AAAA | 10 |
| CPF | 000.000.000-00 | 14 |
| Telefone celular | (00) 00000-0000 | 15 |
| Telefone fixo | (00) 0000-0000 | 14 |
| E-mail | exemplo@email.com | Variável |

As máscaras automáticas são aplicadas durante a digitação pelo JavaScript.

### Exemplos de preenchimento

| Campo | Entrada | Resultado |
|---|---|---|
| Data de nascimento | 15082000 | 15/08/2000 |
| CPF | 52998224725 | 529.982.247-25 |
| Celular | 98912345678 | (98) 91234-5678 |
| Telefone fixo | 9832345678 | (98) 3234-5678 |

### Funções de formatação

| Função | Finalidade |
|---|---|
| `digits()` | Remover caracteres não numéricos |
| `formatPhone()` | Formatar telefones fixos e celulares |
| `formatCpf()` | Formatar o CPF |
| `formatDate()` | Formatar a data de nascimento |

### Funções de validação

| Função | Finalidade |
|---|---|
| `validEmail()` | Verificar a estrutura do e-mail |
| `validPhone()` | Verificar a estrutura do telefone |
| `validCpf()` | Verificar os dígitos do CPF |
| `validBirthDate()` | Verificar a existência e os limites da data |
| `validateTerms()` | Verificar a aceitação dos termos |
| `validate()` | Executar a validação de um campo |
| `setError()` | Controlar mensagens e estados visuais |

## Interações do formulário

### Fazer inscrição

O botão Fazer inscrição executa as validações dos campos e verifica a aceitação dos termos.

Caso existam dados inválidos ou os termos não estejam marcados, o sistema interrompe o prosseguimento e apresenta as mensagens correspondentes.

Quando as quatro validações principais são aprovadas e os termos são aceitos, o sistema apresenta a mensagem:

> Dados validados! O formulário está pronto para integração com o envio.

### Cancelar

O botão Cancelar restaura o formulário ao estado inicial.

A ação contempla:

- Limpeza dos campos de preenchimento.
- Restauração da opção inicial do campo Sexo.
- Desmarcação dos termos.
- Remoção das mensagens de erro.
- Remoção dos estados visuais de validação.
- Remoção dos atributos dinâmicos de erro.
- Retorno do foco ao campo de e-mail.

### Eventos utilizados

| Evento | Finalidade |
|---|---|
| `input` | Aplicar máscaras e atualizar validações |
| `blur` | Validar os campos ao perderem o foco |
| `change` | Atualizar a validação dos termos |
| `submit` | Executar a validação final do formulário |
| `click` | Executar a ação do botão Cancelar |

## Design da interface

A interface foi desenvolvida considerando os parâmetros visuais disponibilizados no Figma.

### Paleta de cores

| Elemento | Código hexadecimal |
|---|---|
| Painel lateral | #2135A6 |
| Botão principal | #E43A12 |
| Texto principal | #292524 |
| Texto secundário | #57534E |
| Bordas dos campos | #D6D3D1 |
| Mensagens de erro | #DC2626 |
| Campos válidos | #16A34A |
| Fundo do formulário | #FFFFFF |

A cor verde foi utilizada como recurso adicional para representar campos validados corretamente.

### Dimensões e espaçamentos

| Elemento | Dimensão de referência |
|---|---|
| Frame principal do Figma | 1280 × 832 px |
| Área do formulário | 51,25% |
| Painel lateral | 48,75% |
| Padding do formulário | 64 px |
| Espaçamento entre campos | 24 px |
| Altura dos campos | 48 px |
| Raio das bordas | 8 px |
| Checkbox | 24 × 24 px |
| Ilustração principal | Até 500 px |
| Logotipos | 212,25 px |
| Botão Cancelar | 123 × 48 px |
| Botão Fazer inscrição | 169 × 48 px |
| Espessura da borda de erro | 2 px |

Essas dimensões são ajustadas conforme o tamanho da tela para garantir a responsividade da interface.

## Integração entre HTML, CSS e JavaScript

Os identificadores dos campos permitem que o JavaScript localize os elementos do formulário e apresente as mensagens de validação correspondentes.

| Campo | Identificador | Identificador da mensagem |
|---|---|---|
| Data de nascimento | dataNascimento | erroDataNascimento |
| CPF | cpf | erroCpf |
| E-mail | email | erroEmail |
| Telefone | telefone | erroTelefone |
| Termos | termos | erroTermos |

### Estados visuais

| Classe ou atributo | Finalidade |
|---|---|
| `.erro` | Apresentação das mensagens de erro |
| `.invalido` | Destaque visual dos elementos inválidos |
| `.valido` | Destaque visual dos campos válidos |
| `aria-invalid="true"` | Indicação de elemento inválido |
| `aria-invalid="false"` | Indicação de elemento validado |

A separação entre estrutura, estilização e comportamento facilita a manutenção do código e a integração das contribuições dos integrantes.

## Estrutura do projeto

```text
Formulario/
├── assets/
│   ├── fonts/
│   │   └── .gitkeep
│   └── images/
│       ├── .gitkeep
│       ├── ilustracao.png
│       └── logos.png
├── css/
│   └── style.css
├── js/
│   └── script.js
├── index.html
├── teste-validacao.html
└── README.md
```

### Descrição dos arquivos

| Arquivo ou pasta | Finalidade |
|---|---|
| index.html | Estrutura e conteúdo do formulário |
| css/style.css | Estilização, responsividade e estados visuais |
| js/script.js | Máscaras, validações e interações |
| teste-validacao.html | Execução dos testes automatizados |
| assets/images/ | Armazenamento das imagens utilizadas |
| assets/fonts/ | Diretório reservado para fontes locais |
| README.md | Documentação do projeto |

## Como executar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/carlosmbiomed19-blip/Formulario.git
```

### 2. Acessar a pasta do projeto

```bash
cd Formulario
```

### 3. Acessar a branch principal

```bash
git switch main
```

### 4. Atualizar o repositório local

```bash
git pull --ff-only origin main
```

### 5. Abrir o formulário

Abra o arquivo `index.html` em um navegador.

No Windows, também é possível utilizar o comando:

```cmd
start index.html
```

Outra opção é utilizar a extensão Live Server do Visual Studio Code para executar o projeto localmente.

Não é necessário instalar dependências adicionais.

A conexão com a internet permite carregar a fonte Poppins pelo Google Fonts. Na ausência de conexão, o navegador utiliza uma fonte alternativa configurada no CSS.

### 6. Executar os testes automatizados

Abra o arquivo `teste-validacao.html` no navegador.

No Windows:

```cmd
start teste-validacao.html
```

Clique no botão **Executar testes** para visualizar os resultados.

## Responsividade

A interface foi desenvolvida utilizando Flexbox e Media Queries para adaptar os elementos aos diferentes tamanhos de tela.

### Pontos de quebra

| Largura da tela | Adaptação |
|---|---|
| Acima de 1200 px | Layout de referência para computadores |
| Até 1200 px | Ajustes para notebooks e monitores menores |
| Até 900 px | Organização para tablets |
| Até 600 px | Organização para celulares |
| Até 360 px | Ajustes para celulares menores |

### Comportamento da interface

**Computadores e notebooks:**

- Formulário posicionado à esquerda.
- Painel de ilustração posicionado à direita.
- Painel lateral com posicionamento sticky durante a rolagem.
- Botões organizados horizontalmente.

**Tablets:**

- Painel de ilustração posicionado acima do formulário.
- Campos ocupando a largura disponível.
- Redimensionamento das imagens e dos espaçamentos.

**Celulares:**

- Organização vertical dos elementos.
- Redução dos espaçamentos e das margens.
- Redimensionamento da ilustração e dos logotipos.
- Botões organizados verticalmente.
- Aproveitamento da largura disponível.

## Testes de responsividade

Os testes de responsividade foram realizados utilizando as ferramentas de desenvolvimento do navegador, simulando diferentes resoluções de computadores, notebooks, tablets e celulares.

### Critérios avaliados

- Adaptação do layout aos diferentes tamanhos de tela.
- Legibilidade dos textos.
- Posicionamento dos campos do formulário.
- Dimensionamento das imagens e dos logotipos.
- Alinhamento dos botões.
- Ausência de rolagem horizontal.
- Alinhamento do checkbox com os termos de aceitação.
- Acesso aos elementos por meio da rolagem vertical.
- Comportamento do painel lateral durante a rolagem.
- Funcionamento dos pontos de quebra das Media Queries.

### Resultados obtidos

| Resolução | Dispositivo ou condição | Resultado |
|---|---|---|
| 1920 × 1080 px | Monitor Full HD | Aprovado |
| 1440 × 900 px | Computador | Aprovado |
| 1280 × 832 px | Referência do Figma | Aprovado |
| 1201 × 800 px | Antes do ponto de quebra de 1200 px | Aprovado |
| 1200 × 800 px | Notebook | Aprovado |
| 1024 × 768 px | Notebook | Aprovado |
| 901 × 1024 px | Antes do ponto de quebra de 900 px | Aprovado |
| 900 × 1024 px | Tablet | Aprovado |
| 768 × 1024 px | Tablet | Aprovado |
| 601 × 844 px | Antes do ponto de quebra de 600 px | Aprovado |
| 600 × 844 px | Celular | Aprovado |
| 430 × 932 px | Celular grande | Aprovado |
| 390 × 844 px | Celular médio | Aprovado |
| 360 × 800 px | Celular pequeno | Aprovado |
| 320 × 568 px | Celular compacto | Aprovado |

### Resumo dos resultados

| Indicador | Resultado |
|---|---|
| Total de resoluções testadas | 15 |
| Testes aprovados | 15 |
| Testes reprovados | 0 |
| Taxa de aprovação | 100% |
| Data dos testes | 05/12/2026 |

### Conclusão dos testes

A interface apresentou comportamento satisfatório nas resoluções avaliadas, adaptando a disposição dos elementos, os espaçamentos, as imagens e os botões de acordo com as dimensões da tela.

Os resultados correspondem aos testes de responsividade realizados antes dos ajustes finais de integração.

## Testes funcionais manuais

Após a integração das funcionalidades JavaScript à branch principal, foram realizados testes manuais para verificar o comportamento do formulário.

### Resultados iniciais

| Funcionalidade | Resultado |
|---|---|
| Validação de e-mail | Aprovado |
| Validação de telefone | Aprovado |
| Validação de CPF | Aprovado |
| Validação da data de nascimento | Aprovado |
| Máscaras automáticas | Aprovado |
| Mensagens de erro | Aprovado |
| Estados visuais de validação | Aprovado |
| Funcionamento do botão Cancelar | Aprovado |
| Aceitação obrigatória dos termos | Falha identificada |

### Problema identificado

Durante os testes, verificou-se que o formulário permitia apresentar a mensagem de sucesso mesmo quando o participante não havia marcado a caixa de aceitação dos Termos e Condições e da Política de Privacidade.

O problema estava relacionado à ausência de uma verificação específica do checkbox na validação final do JavaScript.

### Correções realizadas

Para solucionar o problema, foram realizadas alterações integradas nos três arquivos principais.

**HTML:**

- Inclusão do atributo `required` no checkbox.
- Inclusão do elemento destinado à mensagem de erro.
- Associação da mensagem ao checkbox utilizando `aria-describedby`.
- Organização da área dos termos.
- Configuração de `aria-live` para a mensagem.

**CSS:**

- Estilização da mensagem de erro dos termos.
- Aplicação de contorno vermelho ao checkbox inválido.
- Adequação dos espaçamentos da seção.
- Preservação dos estados de foco.
- Adequação da nova estrutura aos pontos de quebra existentes.

**JavaScript:**

- Implementação da função `validateTerms()`.
- Verificação do estado do checkbox.
- Bloqueio do prosseguimento sem aceitação dos termos.
- Atualização dinâmica da mensagem de erro.
- Atualização do atributo `aria-invalid`.
- Remoção do estado de erro dos termos pelo botão Cancelar.

As demais funções de máscara e validação foram preservadas.

### Resultado após a correção

A correção foi testada manualmente no formulário principal, confirmando o bloqueio do prosseguimento quando os termos não estão selecionados.

## Testes automatizados

Foi desenvolvida uma página auxiliar denominada `teste-validacao.html`, com o objetivo de verificar automaticamente o funcionamento das funcionalidades JavaScript.

A página utiliza diretamente o arquivo `js/script.js`, reproduzindo os elementos necessários para a execução das validações e das interações.

As funções JavaScript foram mantidas encapsuladas, permitindo que os testes sejam realizados por meio de eventos dos elementos HTML.

### Metodologia

A execução dos testes contempla:

- Simulação do preenchimento dos campos.
- Disparo do evento `input`.
- Simulação da seleção dos termos.
- Disparo do evento `change`.
- Simulação do evento `submit`.
- Captura das mensagens de alerta.
- Simulação do clique no botão Cancelar.
- Verificação das classes CSS.
- Verificação dos atributos de acessibilidade.
- Comparação entre os resultados esperados e obtidos.

### Distribuição dos testes

| Categoria | Executados | Aprovados | Reprovados |
|---|---:|---:|---:|
| E-mail | 4 | 4 | 0 |
| CPF | 5 | 5 | 0 |
| Telefone | 8 | 8 | 0 |
| Data de nascimento | 10 | 10 | 0 |
| Máscaras automáticas | 10 | 10 | 0 |
| Termos de aceitação | 8 | 8 | 0 |
| Integração | 5 | 5 | 0 |
| Botão Cancelar | 10 | 10 | 0 |
| **Total** | **60** | **60** | **0** |

### Casos de teste de e-mail

| Teste | Entrada | Resultado esperado |
|---|---|---|
| Endereço válido | teste@exemplo.com | Aceitar |
| Endereço sem arroba | testeexemplo.com | Rejeitar |
| Domínio incompleto | teste@exemplo | Rejeitar |
| Campo vazio | — | Rejeitar |

### Casos de teste de CPF

| Teste | Entrada | Resultado esperado |
|---|---|---|
| CPF válido | 529.982.247-25 | Aceitar |
| Dígitos incorretos | 529.982.247-26 | Rejeitar |
| Sequência repetida | 111.111.111-11 | Rejeitar |
| CPF incompleto | 123456789 | Rejeitar |
| Campo vazio | — | Rejeitar |

### Casos de teste de telefone

| Teste | Entrada | Resultado esperado |
|---|---|---|
| Celular válido | (98) 91234-5678 | Aceitar |
| Telefone fixo válido | (98) 3234-5678 | Aceitar |
| Número incompleto | 989123 | Rejeitar |
| DDD inválido | (00) 91234-5678 | Rejeitar |
| Celular sem dígito inicial 9 | (98) 81234-5678 | Rejeitar |
| Número repetido | (98) 99999-9999 | Rejeitar |
| Prefixo fixo inválido | (98) 1234-5678 | Rejeitar |
| Campo vazio | — | Rejeitar |

### Casos de teste de data de nascimento

| Teste | Entrada | Resultado esperado |
|---|---|---|
| Data válida | 15/08/2000 | Aceitar |
| Data inexistente | 31/02/2000 | Rejeitar |
| Ano bissexto | 29/02/2000 | Aceitar |
| Ano não bissexto | 29/02/2001 | Rejeitar |
| Data futura | Data posterior à atual | Rejeitar |
| Mês inexistente | 15/13/2000 | Rejeitar |
| Dia inexistente | 00/12/2000 | Rejeitar |
| Ano anterior ao limite | 15/08/1899 | Rejeitar |
| Data incompleta | 15/08/20 | Rejeitar |
| Campo vazio | — | Rejeitar |

### Testes das máscaras

Foram avaliadas:

- Formatação automática da data.
- Limitação de dígitos da data.
- Remoção de letras da data.
- Formatação automática do CPF.
- Limitação de dígitos do CPF.
- Remoção de letras do CPF.
- Formatação de telefone celular.
- Formatação de telefone fixo.
- Limitação de dígitos do telefone.
- Remoção de letras do telefone.

### Testes dos termos de aceitação

| Teste | Resultado |
|---|---|
| Bloqueio sem aceitar os termos | Aprovado |
| Exibição da mensagem de erro | Aprovado |
| Aplicação do estado de erro | Aprovado |
| Indicação de erro para acessibilidade | Aprovado |
| Remoção da mensagem após aceitação | Aprovado |
| Remoção do estado de erro | Aprovado |
| Validação após aceitação | Aprovado |
| Novo bloqueio após desmarcar os termos | Aprovado |

### Testes de integração

| Teste | Resultado |
|---|---|
| Mensagem de sucesso com dados válidos | Aprovado |
| Bloqueio com dados inválidos | Aprovado |
| Exibição da mensagem de erro | Aprovado |
| Remoção da mensagem após correção | Aprovado |
| Aplicação do estado de sucesso | Aprovado |

### Testes do botão Cancelar

| Teste | Resultado |
|---|---|
| Limpeza do nome | Aprovado |
| Limpeza do CPF | Aprovado |
| Limpeza da data de nascimento | Aprovado |
| Limpeza do e-mail | Aprovado |
| Limpeza do telefone | Aprovado |
| Restauração do campo Sexo | Aprovado |
| Desmarcação dos termos | Aprovado |
| Remoção das mensagens | Aprovado |
| Remoção dos estados de validação | Aprovado |
| Remoção dos atributos de erro | Aprovado |

### Apresentação dos resultados

A página de testes apresenta:

- Número do teste.
- Categoria.
- Descrição.
- Entrada utilizada.
- Resultado esperado.
- Resultado obtido.
- Classificação de aprovação ou reprovação.

Ao final, são exibidos os indicadores de desempenho da execução.

### Resultado da execução

| Indicador | Resultado |
|---|---|
| Data dos testes | 06/12/2026 |
| Testes executados | 60 |
| Testes aprovados | 60 |
| Testes reprovados | 0 |
| Taxa de aprovação | 100% |

Os testes automatizados apresentaram os resultados esperados em todos os casos avaliados.

## Resultado consolidado

| Categoria | Executados | Aprovados | Reprovados |
|---|---:|---:|---:|
| Responsividade | 15 | 15 | 0 |
| Testes automatizados | 60 | 60 | 0 |
| **Total** | **75** | **75** | **0** |

**Taxa de aprovação dos casos contabilizados: 100%.**

Os testes manuais também apresentaram resultados satisfatórios após a correção da aceitação obrigatória dos termos.

Os resultados correspondem aos casos avaliados e não representam uma garantia de ausência de falhas em todas as condições possíveis de utilização.

## Acessibilidade

Foram utilizados recursos de acessibilidade na estrutura, na estilização e nas funcionalidades da interface, incluindo:

- Associação dos rótulos aos respectivos campos utilizando o atributo `for`.
- Textos alternativos nas imagens utilizando o atributo `alt`.
- Utilização de elementos semânticos do HTML.
- Associação das mensagens de erro aos campos por meio de `aria-describedby`.
- Configuração das mensagens de erro com `aria-live`.
- Atualização do atributo `aria-invalid`.
- Destaque visual dos elementos durante a navegação por teclado.
- Direcionamento do foco ao primeiro elemento inválido.
- Configuração do teclado apropriado para dispositivos móveis com `inputmode`.
- Utilização do atributo `autocomplete` nos campos compatíveis.
- Identificação textual dos campos do formulário.
- Indicação visual dos termos obrigatórios quando não selecionados.

## Divisão de responsabilidades

### Integrante 1 — Carlos Souza

Principais contribuições:

- Desenvolvimento da estrutura HTML.
- Estilização da interface com CSS.
- Aplicação dos parâmetros visuais do Figma.
- Inserção da ilustração e dos logotipos.
- Desenvolvimento da responsividade.
- Preparação dos campos para as máscaras automáticas.
- Estruturação das mensagens de erro.
- Estilização dos campos válidos e inválidos.
- Implementação de recursos de acessibilidade.
- Realização dos 15 testes de responsividade.
- Revisão da integração entre HTML, CSS e JavaScript.
- Identificação da falha na aceitação dos termos.
- Correção da validação obrigatória dos termos.
- Adequação visual da mensagem de erro do checkbox.
- Desenvolvimento da página de testes automatizados.
- Execução dos testes funcionais.
- Elaboração e atualização da documentação do projeto.

### Integrante 2 — Alcyenny Silva

Principais contribuições:

- Desenvolvimento inicial das funcionalidades em JavaScript.
- Implementação da máscara automática da data de nascimento.
- Implementação da máscara automática do CPF.
- Implementação da máscara automática do telefone.
- Validação do endereço de e-mail.
- Validação do número de telefone.
- Validação do CPF.
- Validação da data de nascimento.
- Verificação de datas inexistentes e futuras.
- Exibição dinâmica das mensagens de erro.
- Controle dos estados de validação.
- Implementação da validação ao sair dos campos.
- Implementação da validação durante o preenchimento.
- Implementação do evento de envio do formulário.
- Implementação inicial do botão Cancelar.
- Organização e encapsulamento das funções JavaScript.

### Atividades em conjunto

- Integração entre HTML, CSS e JavaScript.
- Revisão das funcionalidades.
- Identificação e correção de problemas.
- Revisão da documentação.
- Preparação da entrega final.

## Versionamento

O desenvolvimento utiliza Git e GitHub para registrar as contribuições e organizar a evolução do projeto.

### Branches do projeto

| Branch | Finalidade |
|---|---|
| main | Versão principal e integração final |
| feature/layout | Desenvolvimento e estilização da interface |
| feature/validacao | Branch criada para organizar o desenvolvimento das validações |

As contribuições da interface foram integradas à branch principal por meio de Pull Requests.

A implementação inicial das funcionalidades JavaScript foi registrada na branch principal.

Os ajustes finais de integração e documentação serão consolidados diretamente na `main`.

### Padronização dos commits

O projeto utiliza mensagens de commit descritivas, seguindo os seguintes prefixos:

| Prefixo | Finalidade |
|---|---|
| feat | Implementação de novas funcionalidades |
| fix | Correção de problemas |
| docs | Criação ou atualização da documentação |
| style | Ajustes de estilo e formatação |
| refactor | Reorganização do código |
| test | Implementação ou atualização de testes |
| chore | Configurações e manutenção do projeto |

As alterações são registradas por meio de commits, permitindo acompanhar o histórico de desenvolvimento e identificar as contribuições individuais.

## Etapas de desenvolvimento

| Etapa | Situação |
|---|---|
| Estrutura inicial do projeto | Concluída |
| Desenvolvimento do HTML | Concluída |
| Estilização com CSS | Concluída |
| Inserção dos elementos visuais | Concluída |
| Refinamento conforme o Figma | Concluída |
| Implementação da responsividade | Concluída |
| Preparação dos campos para máscaras | Concluída |
| Estilização das mensagens de erro | Concluída |
| Testes de responsividade | Concluída |
| Documentação inicial | Concluída |
| Implementação das máscaras automáticas | Concluída |
| Implementação das validações | Concluída |
| Integração das funcionalidades JavaScript | Concluída |
| Testes funcionais iniciais | Concluída |
| Identificação da falha nos termos | Concluída |
| Correção da validação dos termos | Concluída |
| Implementação dos testes automatizados | Concluída |
| Execução dos 60 testes automatizados | Concluída |
| Testes manuais | Concluída |
| Atualização da documentação | Concluída |
| Publicação dos ajustes finais | Pendente |
| Submissão do desafio | Pendente |

## Limitações do projeto

O formulário foi desenvolvido para fins educacionais, contemplando as funcionalidades front-end previstas no desafio.

- Não possui integração com servidor.
- Não utiliza banco de dados.
- Não armazena informações de inscrição.
- Não confirma a existência de endereços de e-mail.
- Não consulta a situação cadastral dos CPFs.
- Não verifica a titularidade dos números telefônicos.
- Utiliza uma verificação simplificada do intervalo de DDDs.
- Não possui validações específicas para nome completo e sexo.
- Não realiza uma auditoria completa de acessibilidade ou segurança.

## Referências

- Programa Trilhas — Desafio 2.
- Protótipo do formulário disponibilizado no Figma.
- [MDN Web Docs](https://developer.mozilla.org/pt-BR/)
- [Google Fonts](https://fonts.google.com/)
- [Git](https://git-scm.com/)
- [GitHub](https://github.com/)
- [Visual Studio Code](https://code.visualstudio.com/)

## Status do projeto

O desenvolvimento das funcionalidades foi concluído, incluindo a estruturação da interface, a estilização responsiva, as máscaras automáticas, as validações e as interações do formulário.

A revisão final permitiu identificar e corrigir a ausência de validação obrigatória dos termos de aceitação.

Foram aprovados os 15 testes de responsividade e os 60 testes automatizados, complementados pelos testes manuais.

O projeto encontra-se preparado para a publicação das alterações finais na branch principal e para a submissão do desafio.

---

Projeto desenvolvido para fins educacionais como parte do Desafio 2 do Programa Trilhas — 2026.
