import { execSync } from 'child_process';

console.log('=== INICIANDO PROCESSO COMPLETO DE MIGRAÇÃO ===\n');

console.log('PASSO 1: Gerando massa de dados no Sistema A (legado)...');
execSync('node dist/migrations/generateLargeDataset.js', { stdio: 'inherit' });

console.log('\nPASSO 2: Criando tabelas do Sistema B (novo)...');
execSync('node dist/migrations/createTables.js', { stdio: 'inherit' });

console.log('\nPASSO 3: Executando migração...');
execSync('node dist/migration/migrate.js', { stdio: 'inherit' });

console.log('\n=== PROCESSO CONCLUÍDO! ===');
