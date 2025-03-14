# Projeto de Teste Automatizado Web com Cypress

## Descrição
Este projeto contém testes automatizados para uma aplicação web utilizando o framework Cypress. O objetivo é garantir que as funcionalidades principais da aplicação estejam funcionando corretamente.

## Estrutura do Projeto
- `cypress/`: Contém todos os arquivos de teste.
    - `e2e`: Cenários de teste.
    - `integration/`: Contém os testes de integração.
    - `fixtures/`: Contém dados de teste.
    - `support/`: Contém comandos personalizados e configurações globais.

## Pré-requisitos
- Node.js instalado
- npm ou yarn instalado

## Instalação
1. Clone o repositório:
   ```bash
   git clone https://github.com/seu-usuario/seu-repositorio.git
   ```
2. Navegue até o diretório do projeto:
   ```bash
   cd seu-repositorio
   ```
3. Instale as dependências:
   ```bash
   npm install
   ```

## Executando os Testes
Para executar os testes, utilize o seguinte comando:
```bash
npx cypress open
```
Isso abrirá a interface gráfica do Cypress onde você pode executar os testes manualmente. Para executar os testes em modo headless, utilize:
```bash
npx cypress run
```

## Estrutura dos Testes
Os testes estão organizados da seguinte forma:
- `integration/`: Contém os testes de integração, que verificam a interação entre diferentes partes da aplicação.
- `fixtures/`: Contém dados de teste que são utilizados nos testes.
- `support/`: Contém comandos personalizados e configurações globais que são aplicadas a todos os testes.

## Contribuição
Se você quiser contribuir com este projeto, siga os passos abaixo:
1. Faça um fork do repositório.
2. Crie uma nova branch para suas alterações:
   ```bash
   git checkout -b minha-nova-branch
   ```
3. Faça suas alterações e commit:
   ```bash
   git commit -m "Descrição das alterações"
   ```
4. Envie suas alterações:
   ```bash
   git push origin minha-nova-branch
   ```
5. Abra um Pull Request.

```