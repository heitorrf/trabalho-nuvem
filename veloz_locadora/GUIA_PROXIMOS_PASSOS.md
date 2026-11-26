# Próximos passos — Veloz na nuvem

## 1. Rodar no computador
No terminal do VS Code, dentro da pasta do projeto:

```bash
npm install
npm start
```

Abra `http://localhost:3000`, `http://localhost:3000/frota` e `http://localhost:3000/sobre`.

Para executar os testes automatizados:

```bash
npm test
```

## 2. Enviar ao GitHub
Crie um repositório vazio no GitHub. Depois, dentro da pasta do projeto:

```bash
git init
git add .
git commit -m "Versão inicial da Veloz para projeto em nuvem"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/veloz-locadora.git
git push -u origin main
```

Troque `SEU-USUARIO` pelo seu usuário do GitHub e use a URL do repositório que você criou.

## 3. Deploy na AWS EC2 (visão geral)
1. Crie uma instância Ubuntu LTS na EC2.
2. No Security Group, permita SSH (porta 22) somente do seu IP e HTTP de demonstração na porta 3000 (idealmente, use Nginx na porta 80/443 depois).
3. Conecte-se por SSH.
4. Instale Git, Node.js 20 ou superior e ferramentas de compilação (`build-essential`, `python3`, `make`, `g++`), necessárias ao `better-sqlite3`.
5. Clone o repositório, entre na pasta e execute `npm install`.
6. Configure `JWT_SECRET` como variável de ambiente segura e inicie com `npm start`.
7. Acesse `http://IP-PUBLICO-DA-EC2:3000`.

Não compartilhe sua chave `.pem`, senha ou segredo JWT. Não coloque `.env` no GitHub.

## 4. Deploy no Railway
Conecte o mesmo repositório do GitHub ao Railway e mantenha o comando de inicialização `npm start`. Configure `JWT_SECRET` nas variáveis do serviço. O Railway injeta a variável `PORT` automaticamente.

Atenção: o SQLite local pode não ser persistente em todos os ambientes do Railway. Para manter dados entre deploys, configure um volume persistente ou migre para um banco gerenciado.
