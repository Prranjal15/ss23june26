const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
app.use(cors());
app.use(express.json());

const con = mysql.createConnection({

	user: "sql12831342",
	password: "GzNg9Lbtv1",
	host: "sql12.freesqldatabase.com",
	database: "sql12831342"

	});

app.post("/save",(req,res) => {

	let sql = "insert into student(name,company,ctc) values (?,?,?)";
	let data = [req.body.na,req.body.co,req.body.ct];
	con.execute(sql,data,(error,response) => {

		if (error)
			res.send(error);
		else
			res.send(response);
	});

});

app.listen(9002,() => {

	console.log("ready to serve you at 9002 port");

});