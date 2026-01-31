import { connection } from "../database";

async function run() {
	const [result] = await connection.query(
		"INSERT INTO patients (name, cpf, phone, created_at) VALUES (?, ?, ?, NOW())",
		["Teste Paciente", "00000000000", "11999999999"]
);


	console.log("Paciente inserido com sucesso!");
}


run().then(() => process.exit());

