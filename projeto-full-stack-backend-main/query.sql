CREATE DATABASE escola_db;

CREATE TABLE alunos(
	id INT AUTO_INCREMENT PRIMARY KEY,
	nome VARCHAR(80) NOT NULL,
	cpf CHAR(11) NOT NULL UNIQUE,
	cep CHAR(8),
	uf CHAR (2),
	rua VARCHAR (120),
	numero INT,
	complemento VARCHAR (120),
	data_hora_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
	data_hora_atualizacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO alunos
	 (nome, cpf, cep, uf, rua, numero, complemento)
VALUES 
	("Ana Clara", "48896782805", "06230150", "SP", "Avenida Edmundo Amaral", 3935, "apto 93"),
	("Felipe Brito", "98765432101", "06123456", "PI", "Picos", 999, NULL),
	("Viviane Dias", "07361598358", "06236710", "SP", "Avenida Marginal", 349, "casa")

    