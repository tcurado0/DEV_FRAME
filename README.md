# Avaliações - Demo (API + Frontend)

Projeto demo contendo uma API em Node.js (Express + Sequelize + JWT) e um frontend simples servido pelo Express.
Tudo já configurado para rodar com Docker Compose.

## Conteúdo
- API com endpoints para Auth, Students, Exams, Grades
- Swagger em `/api-docs`
- Frontend simples em `/` (login + criação/lista de estudantes, criação de provas e notas)
- Docker + Postgres

## Como rodar (recomendado)
1. Tenha Docker instalado.
2. Copie o arquivo `.env.example` para `.env` e ajuste se quiser:
   ```bash
   cp .env.example .env
   ```
   Deixe `JWT_SECRET` com um valor seguro em produção. Para demo, o padrão funciona.
3. Suba tudo:
   ```bash
   docker-compose up --build
   ```
4. Acesse:
   - Frontend: http://localhost:4000
   - Swagger: http://localhost:4000/api-docs

## Fluxo de teste rápido
1. Abra a página principal (`/`) e faça login com:
   - email: `demo@demo.com`
   - password: `demopass`
   (O frontend tenta criar esse usuário automaticamente).
2. Crie estudantes, provas e notas usando o frontend.
3. Você também pode usar o Swagger para cadastrar usuários, fazer login e testar endpoints.

## Observações técnicas e próximos passos
- O projeto usa `sequelize.sync({ alter: true })` para sincronizar modelos automaticamente (prático para demo).
- Para produção, prefira usar migrations e variáveis de ambiente seguras.
- O frontend é intencionalmente simples (HTML+JS puro) para facilitar integração e demonstração.
- Todas as requisições da API exigem token JWT (uso do header Authorization: Bearer <token>).

## Estrutura de arquivos (breve)
- `server.js` - ponto de entrada (sobe API e serve frontend)
- `routes/` - rotas Express (auth, students, exams, grades)
- `models/` - modelos Sequelize (User, Student, Exam, Grade)
- `frontend/` - página web simples
- `docker-compose.yml` - levanta Postgres + API
- `Dockerfile` - imagem da API

Boa demo! Qualquer ajuste que queira (ex.: roles, validações, relatórios, média ponderada), eu adapto.
