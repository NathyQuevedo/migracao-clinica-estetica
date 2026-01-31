import mysql from 'mysql2/promise';
import dbConfig from '../config';

async function migrate() {
  const connection = await mysql.createConnection(dbConfig);
  
  try {
    console.log(' Iniciando migração do Sistema A para Sistema B...\n');
    const startTime = Date.now();

    // ========== MIGRAÇÃO 1: CLIENTS → PATIENTS ==========
    console.log(' Migrando clients → patients...');
    const [clients] = await connection.query('SELECT * FROM clients');
    const totalClients = (clients as any[]).length;
    
    const clientBatchSize = 1000;
    for (let i = 0; i < totalClients; i += clientBatchSize) {
      const batch = (clients as any[]).slice(i, i + clientBatchSize);
      
      for (const client of batch) {
        await connection.query(
          'INSERT INTO patients (id, name, cpf, phone, created_at) VALUES (?, ?, ?, ?, ?)',
          [client.id, client.full_name, client.document, client.phone, client.created_at]
        );
      }
      
      const progress = Math.min(i + clientBatchSize, totalClients);
      process.stdout.write(`\r   Progresso: ${progress}/${totalClients} clientes (${((progress/totalClients)*100).toFixed(1)}%)`);
    }
    console.log(`\n ${totalClients} clientes migrados!\n`);

    // ========== MIGRAÇÃO 2: PROCEDURES → SERVICES ==========
    console.log(' Migrando procedures → services...');
    const [procedures] = await connection.query('SELECT * FROM procedures');
    const totalProcedures = (procedures as any[]).length;
    
    for (let i = 0; i < totalProcedures; i++) {
      const procedure = (procedures as any[])[i];
      await connection.query(
        'INSERT INTO services (id, title, value) VALUES (?, ?, ?)',
        [procedure.id, procedure.name, procedure.price]
      );
      
      if ((i + 1) % 10 === 0 || i === totalProcedures - 1) {
        process.stdout.write(`\r   Progresso: ${i + 1}/${totalProcedures} procedimentos (${(((i + 1)/totalProcedures)*100).toFixed(1)}%)`);
      }
    }
    console.log(`\n ${totalProcedures} procedimentos migrados!\n`);

    // ========== MIGRAÇÃO 3: APPOINTMENTS → SCHEDULES ==========
    console.log(' Migrando appointments → schedules...');
    const [appointments] = await connection.query('SELECT * FROM appointments');
    const totalAppointments = (appointments as any[]).length;
    
    const appointmentBatchSize = 1000;
    for (let i = 0; i < totalAppointments; i += appointmentBatchSize) {
      const batch = (appointments as any[]).slice(i, i + appointmentBatchSize);
      
      for (const appointment of batch) {
        await connection.query(
          'INSERT INTO schedules (id, patient_id, service_id, scheduled_at, status) VALUES (?, ?, ?, ?, ?)',
          [appointment.id, appointment.client_id, appointment.procedure_id, appointment.appointment_date, appointment.status]
        );
      }
      
      const progress = Math.min(i + appointmentBatchSize, totalAppointments);
      process.stdout.write(`\r   Progresso: ${progress}/${totalAppointments} agendamentos (${((progress/totalAppointments)*100).toFixed(1)}%)`);
    }
    console.log(`\n ${totalAppointments} agendamentos migrados!\n`);

    const endTime = Date.now();
    const duration = ((endTime - startTime) / 1000).toFixed(2);
    
    console.log(' Migração concluída com sucesso!');
    console.log(` Tempo total: ${duration}s`);
    console.log(` Total migrado: ${totalClients + totalProcedures + totalAppointments} registros`);
    
  } catch (error) {
    console.error(' Erro durante a migração:', error);
  } finally {
    await connection.end();
  }
}

migrate();
