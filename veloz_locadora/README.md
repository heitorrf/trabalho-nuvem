# Veloz — Locadora de veículos

Aplicação web acadêmica para locação de veículos, desenvolvida com Node.js, Express, HTML, CSS, JavaScript e SQLite.

## Requisitos
- Node.js 20 ou superior
- npm

## Executar localmente
1. Abra esta pasta no VS Code.
2. No terminal, execute `npm install`.
3. Copie `.env.example` para `.env` e configure `JWT_SECRET` com uma chave longa e aleatória.
4. Execute `npm start`.
5. Acesse `http://localhost:3000`.

O servidor escuta em `0.0.0.0` e utiliza a variável `PORT` fornecida pelo ambiente. O banco SQLite é criado automaticamente em `data/veloz.sqlite`.

## Rotas HTML (requisito do projeto)
| Método | Rota | Resposta |
|---|---|---|
| GET | `/` | Página inicial da Veloz |
| GET | `/frota` | Página HTML com a frota de veículos |
| GET | `/sobre` | Página HTML sobre a locadora |

## API REST
| Método | Rota | Acesso | Função |
|---|---|---|---|
| GET | `/api/health` | Público | Verifica o serviço |
| GET | `/api/vehicles` | Público | Lista veículos |
| POST | `/api/sellers/register` | Público | Cadastra vendedor |
| POST | `/api/sellers/login` | Público | Autentica vendedor |
| GET | `/api/sellers/me` | JWT | Consulta sessão |
| GET | `/api/customers` | JWT | Lista clientes do vendedor autenticado |
| POST | `/api/customers` | JWT | Cadastra cliente |
| DELETE | `/api/customers/:id` | JWT | Exclui cliente próprio |
| POST | `/api/reservations` | Público | Registra solicitação de reserva |
| GET | `/api/reservations` | JWT | Lista reservas |

## Testes
Execute `npm test`. Os testes verificam as páginas HTML, health check, cadastro/login, autorização, cadastro e exclusão de cliente e criação/validação de reservas.

## Publicação
- **AWS EC2:** instale Node.js 20, ferramentas de compilação para o módulo `better-sqlite3`, clone o repositório, execute `npm install` e `npm start`. Configure `PORT=3000` e `JWT_SECRET` no ambiente e libere TCP 3000 no Security Group para a demonstração (ou use Nginx/HTTPS para uma configuração mais completa).
- **Railway:** conecte o mesmo repositório GitHub. O Railway define `PORT` automaticamente; configure `JWT_SECRET` nas variáveis do serviço. O comando de inicialização é `npm start`.

A pasta `data/` deve ter permissão de escrita e armazenamento persistente. Em plataformas com disco efêmero, o SQLite pode ser perdido em novos deploys; para produção real, use banco gerenciado.

## Observação acadêmica e privacidade
Use dados fictícios nas demonstrações. O projeto é acadêmico e não deve receber documentos pessoais reais sem controles adequados de segurança e privacidade.
