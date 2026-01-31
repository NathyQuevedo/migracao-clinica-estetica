console.log("console.log(Projeto de migracao iniciado com sucesso!");

import express from "express";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
	res.send( "API de migracao de clinica rodando!"); 
});

app.listen(3000, () => {
	console.log("Servidor iniciado em http://localhost:3000");
});

