Feature: Autenticar usuário 
    Como um usuário cadastrado do sistema 
    Eu quero realizar autenticação na minha conta 
    Para que eu possa acessar o sistema e gerenciar produtos 
Scenario: Deve autenticar o usuário com sucesso 
    Given eu estou na página de login do sistema 
    And eu preencho o meu email de acesso 
    And eu preencho a minha senha de acesso 
    When eu solicito o acesso ao sistema 
    Then eu sou redirecionado para o dashboard principal 

Scenario: Deve exibir acesso negado para usuário inválido 
    Given eu estou na página de login do sistema 
    And eu preencho um email inválido 
    And eu preencho uma senha inválida 
    When eu solicito o acesso ao sistema 
    Then eu recebo mensagem de acesso negado 