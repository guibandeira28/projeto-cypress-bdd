Feature: Cadastrar produto
    Como um usuário autenticado no sistema
    Eu quero cadastrar produtos
    Para que eu possa gerenciar meus produtos

Background: Autenticação do usuário
    Given eu estou na página de login do usuário
    And eu informo meu email e senha de acesso
    When eu confirmo a realização do login
    Then eu sou redirecionado para o dashboard principal

Scenario Outline: Deve cadastrar um produto com sucesso
    Given eu estou na página de cadastro de produto
    And eu preencho o código do produto <codigo>
    And eu preencho o nome do produto <nome>
    And eu seleciono a categoria do produto <categoria>
    And eu preencho o preço do produto <preco> 
    And eu preencho a quantidade do produto <quantidade>
    And eu seleciono o status do produto <status>
    And eu preencho a descrição do produto <descricao>
    When eu confirmo a realização do cadastro
    Then eu recebo mensagem informando que o produto foi cadastrado com sucesso

Examples:
    | codigo    | nome          | categoria     | preco     | quantidade | status    | descricao |
    | "PRD-001" | "Notebook"    | "Informática" | "5000"    | "10"       | "Ativo"   | "Não há"  |
    | "PRD-002" | "TV Smart"    | "Eletrônicos" | "4000"    | "15"       | "Ativo"   | "Não há"  |
    | "PRD-003" | "Cadeira"     | "Escritório"  | "1500"    | "20"       | "Ativo"   | "Não há"  |
    | "PRD-004" | "Mochila"     | "Acessórios"  | "1000"    | "25"       | "Inativo" | "Não há"  |
    | "PRD-005" | "Caderno"     | "Outros"      | "100"     | "30"       | "Inativo" | "Não há"  |
