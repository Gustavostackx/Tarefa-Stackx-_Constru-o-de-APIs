# Tarefa-Stackx-_Constru-o-de-APIs
Esta API foi desenvolvida para praticar criação de rotas, controllers e persistência de dados usando arquivos JSON ao invés de um banco de dados tradicional.   O projeto possui CRUD completo de Produtos e estrutura pronta para expansão (ex: usuários, banco real, validação, documentação etc.). 
 

Tecnologias utlizadas 

Node.js 

Express 

Persistência em arquivos JSON 

Postman para testes 

ESDTRUTURA DO PROJETO  

src/ 

├── controllers/ 

│     ├── products.controllers.js 

│ 

├── data/ 

│     └── products.json 

│ 

├── routes/ 

│     ├── products.routes.js 

│ 

├── utils/ 

│     └── file.js 

│ 

└── index.js 

 

Passo a passo para rodar o projeto:  

Instação de dependencias: npm install 

Iniciar o servidor: npm run dev 

API está rodando em: http:localhost:3000 

 

ROTAS DOS PRODUTOS:  

POST 

{ 

  "name": "Teclado", 

  "price": 199.90 

} 

 

GET/products/:id 

PUT/products/:id 

Body JASON: { 

  "name": "Teclado", 

  "price": 199.90 

} 

 

 

A leitura e escrita utilizam: 

readJSON() 

writeJSON() 

Src/data/products.json 

 

Estão localizados em: src/utils/file.js 
