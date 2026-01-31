
import mysql from "mysql2/promise";

export const connection = mysql.createPool({
	host: "localhost",
	user: "root",
	password: "nathy", //coloque sua senha do Mariadb se tiver
	database: "clinica",
});
