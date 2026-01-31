import mysql from 'mysql2/promise';
import dbConfig from '../config';

async function createTables() {
  const connection = await mysql.createConnection(dbConfig);
  
  try {
    console.log('🗑️  Limpando tabelas antigas do Sistema B...');
    
    await connection.query('SET FOREIGN_KEY_CHECKS = 0');
    await connection.query('DROP TABLE IF EXISTS schedules');
    await connection.query('DROP TABLE IF EXISTS services');
    await connection.query('DROP TABLE IF EXISTS patients');
    await connection.query('SET FOREIGN_KEY_CHECKS = 1');
    
    console.log('📋 Criando tabelas do Sistema B...');
    
    await connection.query(`
      CREATE TABLE patients (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        cpf VARCHAR(14) NOT NULL,
        phone VARCHAR(20),
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Tabela patients criada');
    
    await connection.query(`
      CREATE TABLE services (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        value DECIMAL(10, 2) NOT NULL
      )
    `);
    console.log('✅ Tabela services criada');
    
    await connection.query(`
      CREATE TABLE schedules (
        id INT AUTO_INCREMENT PRIMARY KEY,
        patient_id INT NOT NULL,
        service_id INT NOT NULL,
        scheduled_at DATETIME NOT NULL,
        status VARCHAR(50) NOT NULL,
        FOREIGN KEY (patient_id) REFERENCES patients(id),
        FOREIGN KEY (service_id) REFERENCES services(id)
      )
    `);
    console.log('✅ Tabela schedules criada');
    
    console.log('✅ Todas as tabelas do Sistema B criadas com sucesso!\n');
    
  } catch (error) {
    console.error('❌ Erro ao criar tabelas:', error);
    throw error;
  } finally {
    await connection.end();
  }
}

createTables();
