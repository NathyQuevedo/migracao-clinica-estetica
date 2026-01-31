# Sistema de Migração de Dados - Clínica de Estética

Projeto de migração automatizada de dados entre Sistema A (legado) e Sistema B (novo sistema), desenvolvido como parte do teste técnico para a posição de Analista de Migração de Dados.

##  Descrição do Projeto:

Este projeto implementa uma solução completa de migração de dados entre dois sistemas de gestão de clínicas de estética com estruturas de banco de dados diferentes. A migração garante integridade referencial, transforma os dados conforme o novo modelo e processa grandes volumes com logs em tempo real.

### Transformações Realizadas:

| Sistema A (Origem) | Sistema B (Destino) | Observações |
|-------------------|---------------------|-------------|
| `clients` | `patients` | Transformação de nomenclatura |
| `procedures` | `services` | Adequação ao novo modelo |
| `appointments` | `schedules` | Preservação de relacionamentos |

##  Funcionalidades:

- ✅ Migração automatizada de grandes volumes de dados
- ✅ Geração de massa de dados fictícios para testes (10k+ registros)
- ✅ Processamento em lotes (batch) para otimização de performance
- ✅ Logs de progresso em tempo real com porcentagem
- ✅ Validação de integridade referencial (foreign keys)
- ✅ Tratamento robusto de erros
- ✅ Medição de tempo de execução
- ✅ Scripts automatizados para setup completo

## Tecnologias Utilizadas:

- **TypeScript** - Linguagem principal
- **Node.js v20+** - Runtime
- **MySQL/MariaDB** - Banco de dados
- **mysql2** - Driver MySQL com Promises
- **@faker-js/faker** - Geração de dados fictícios
- **DBeaver** - Ferramenta de visualização de dados

##  Estrutura do Projeto
```
migracao-clinica/
├── src/
│   ├── config.ts                      # Configurações do banco de dados
│   ├── database.ts                    # Pool de conexões
│   ├── migrations/
│   │   ├── createTables.ts           # Cria tabelas do Sistema B
│   │   ├── seedSystemA.ts            # Popula Sistema A com dados base
│   │   └── generateLargeDataset.ts   # Gera massa de dados para testes
│   ├── migration/
│   │   └── migrate.ts                # Script principal de migração
│   └── runAll.ts                     # Script master (executa tudo)
├── data/
│   └── sistema-a/                    # Arquivos CSV (opcional)
├── dist/                             # Código compilado (gerado)
├── package.json
├── tsconfig.json
└── README.md
```

##  Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- [Node.js](https://nodejs.org/) (versão 20 ou superior)
- [MySQL](https://www.mysql.com/) ou [MariaDB](https://mariadb.org/)
- [Git](https://git-scm.com/)

##  Instalação

### 1. Clone o repositório
```bash
git clone https://github.com/SEU_USUARIO/migracao-clinica.git
cd migracao-clinica
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Configure o banco de dados

Edite o arquivo `src/config.ts` com suas credenciais:
```typescript
const dbConfig = {
  host: 'localhost',
  user: 'root',          // seu usuário
  password: 'sua_senha', // sua senha
  database: 'clinica'
};
```

### 4. Crie o banco de dados
```bash
mysql -u root -p
```
```sql
CREATE DATABASE clinica;
EXIT;
```


##  Execução

### Opção 1: Migração Completa (Recomendado para demonstração)

Este comando executa todo o processo automaticamente:
```bash
npm run migrate:full
```

**O que faz:**
1. Compila o código TypeScript
2. Gera massa de dados no Sistema A (10k clientes, 100 procedimentos, 30k agendamentos)
3. Cria/recria tabelas do Sistema B
4. Executa a migração com logs em tempo real

### Opção 2: Apenas Migração (dados já existem)
```bash
npm run migrate:only
```

### Opção 3: Passo a Passo (Para desenvolvimento)
```bash
# 1. Compilar TypeScript
npm run build

# 2. Gerar massa de dados no Sistema A
node dist/migrations/generateLargeDataset.js

# 3. Criar tabelas do Sistema B
node dist/migrations/createTables.js

# 4. Executar migração
node dist/migration/migrate.js
```

##  Configuração da Massa de Dados

Para alterar o volume de dados gerados, edite `src/migrations/generateLargeDataset.ts`:
```typescript
const TOTAL_CLIENTS = 10000;      // Quantidade de clientes
const TOTAL_PROCEDURES = 100;     // Quantidade de procedimentos
const TOTAL_APPOINTMENTS = 30000; // Quantidade de agendamentos
```

Após alterar, recompile:
```bash
npm run build
```

##  Validação dos Dados

Após a migração, valide os dados:
```bash
mysql -u root -p clinica
```
```sql
-- Contar registros migrados
SELECT COUNT(*) as total_pacientes FROM patients;
SELECT COUNT(*) as total_servicos FROM services;
SELECT COUNT(*) as total_agendas FROM schedules;

-- Validar relacionamentos
SELECT 
    s.id,
    p.name as paciente,
    sv.title as servico,
    s.scheduled_at,
    s.status
FROM schedules s
JOIN patients p ON s.patient_id = p.id
JOIN services sv ON s.service_id = sv.id
LIMIT 10;
```

##  Performance

Resultados de performance em testes locais:

| Volume de Dados | Tempo de Migração | Registros/segundo |
|----------------|-------------------|-------------------|
| 1.000 registros | ~2s | 500/s |
| 10.000 registros | ~15s | 666/s |
| 40.000 registros | ~45s | 888/s |

*Testado em: Ubuntu 24.04, MariaDB 11.8.3, Node.js v20.19.4*

##  Diferenciais Implementados

- ✅ **Processamento em Lotes**: Migração em batches de 1000 registros para otimizar performance
- ✅ **Logs em Tempo Real**: Progresso visual com porcentagem atualizada dinamicamente
- ✅ **Tratamento de Erros**: Try-catch em todas as operações críticas
- ✅ **Uso de IA**: Claude AI foi utilizado para otimização de código e best practices
- ✅ **Validação de Integridade**: Foreign keys garantem relacionamentos corretos
- ✅ **Documentação Completa**: README detalhado com exemplos práticos
- ✅ **Geração Automatizada**: Faker.js para criar dados realistas em massa

##  Troubleshooting

### Erro: "Cannot read properties of undefined (reading 'isServer')"

**Solução:** Verifique se o arquivo `src/config.ts` está exportando corretamente:
```typescript
const dbConfig = { /* ... */ };
export default dbConfig;
```

### Erro: "Unknown column 'service_id'"

**Solução:** Recrie as tabelas do Sistema B:
```bash
node dist/migrations/createTables.js
```

### Erro: "Access denied for user"

**Solução:** Verifique as credenciais em `src/config.ts` e permissões do usuário MySQL.

##  Scripts Disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run build` | Compila TypeScript para JavaScript |
| `npm run migrate:full` | Execução completa (gera dados + migra) |
| `npm run migrate:only` | Apenas migração (dados já existem) |

##  Contribuindo

Este projeto foi desenvolvido como teste técnico. Sugestões e melhorias são bem-vindas!

##  Autor

**Nathaly Quevedo**
- GitHub: [@seu-usuario](https://github.com/seu-usuario)
- LinkedIn: [Nathaly Carvalho Quevedo](https://linkedin.com/in/seu-perfil)

##  Licença

Este projeto foi desenvolvido para fins educacionais e avaliativos.

---

 **Desenvolvido com dedicação para o processo seletivo de Analista de Migração de Dados**
