CREATE TABLE usuarios( 
    nome VARCHAR(50),
    email VARCHAR(100),
    idade INT

);

INSERT INTO usuarios(nome,email,idade)      VALUES( 
    "Lara",
    "Lara@gamil.com",
    5
);


SELECT * FROM usuarios WHERE nome = 'Ana';

SELECT * FROM usuarios WHERE idade >= 6;

DELETE FROM usuarios WHERE nome = 'Lara';

UPDATE usuarios SET nome = 'Nome de teste' WHERE nome = 'Julia';





/*create table, cria uma tabela*/
/*varchar significa string*/
/*int, significa inteiro*/

/*DESCRIBE nome_da_tabela, mostra a estrutura da tabela*/


-- SELECT, selecina
-- *, seleciona todos
-- FROM, fala de onde esta selecionando
-- WHERE, filtra algo


-- INSERT INTO, especifica os valores em ordem que voce vai inserir
-- VALUES, insere o valor nos atributos

-- DELETE, deleta dados da tabela

-- UPDATE, atualiza dados da tabela
-- SET, seleciona qual coluna voce vai alterar