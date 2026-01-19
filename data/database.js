// data/database.js

const db = {
    productos: [
        { 
            id_producto: 1, 
            nombre: "Nendoroid Mario", 
            descripcion: "¡De la serie Super Mario llega el Nendoroid de Mario! Incluye partes de efectos y enemigos como Buzzy Beetle.", 
            precio: 42990, 
            stock: 8, 
            id_estado: 1, 
            nombre_estado: "Disponible", 
            imagen: "https://www.goodsmile.com/gsc-webrevo-sdk-storage-prd/product/image/product/20141107/4720/31271/large/4cd3606d4d10dc297ff5289321d83c59.jpg" 
        },
        { 
            id_producto: 2, 
            nombre: "Pop Up Parade Joker", 
            descripcion: "Línea Pop Up Parade de Persona 5. El líder de los Phantom Thieves con su pose clásica de invocación.", 
            precio: 38500, 
            stock: 12, 
            id_estado: 1, 
            nombre_estado: "Disponible", 
            imagen: "https://www.goodsmile.com/gsc-webrevo-sdk-storage-prd/product/image/product/20180828/7563/54126/large/2685db40d1f2f3ab97c1da9581927b5b.jpg" 
        },
        { 
            id_producto: 3, 
            nombre: "Nendoroid Kirby", 
            descripcion: "¡La popular bola rosa de Dream Land! Utiliza imanes para posarlo libremente en cualquier dirección.", 
            precio: 45000, 
            stock: 5, 
            id_estado: 1, 
            nombre_estado: "Disponible", 
            imagen: "https://www.goodsmile.com/gsc-webrevo-sdk-storage-prd/product/image/product/20150828/5207/35310/large/facc716ec3060209d5a1b5fbaf3a0121.jpg" 
        },
        { 
            id_producto: 4, 
            nombre: "Nendoroid Link: Breath of the Wild Ver.", 
            descripcion: "Del popular juego 'The Legend of Zelda: Breath of the Wild'. Incluye arco, flecha y espada.", 
            precio: 48990, 
            stock: 6, 
            id_estado: 1, 
            nombre_estado: "Disponible", 
            imagen: "https://www.goodsmile.com/gsc-webrevo-sdk-storage-prd/product/image/58704/SzVmYX1K57eWMkrPupDc2djyTa3tQU6H.jpg" 
        },
        { 
            id_producto: 5, 
            nombre: "Pop Up Parade Erza Scarlet", 
            descripcion: "De Fairy Tail Final Series, la poderosa Erza con su armadura clásica y pose de combate.", 
            precio: 39990, 
            stock: 7, 
            id_estado: 1, 
            nombre_estado: "Disponible", 
            imagen: "https://www.goodsmile.com/gsc-webrevo-sdk-storage-prd/product/image/9574/large/02787864f1ec417f7b3df6e3557e0f22.jpg" 
        },
        { 
            id_producto: 6, 
            nombre: "Nendoroid Denji", 
            descripcion: "De Chainsaw Man llega Denji. Incluye una parte de la cabeza para transformarse en Chainsaw Man.", 
            precio: 52000, 
            stock: 15, 
            id_estado: 1, 
            nombre_estado: "Disponible", 
            imagen: "https://www.goodsmile.com/gsc-webrevo-sdk-storage-prd/product/image/10702/large/02855523f2ec417f7b3df6e3557e0f22.jpg" 
        },
        { 
            id_producto: 7, 
            nombre: "Pop Up Parade Levi Ackerman", 
            descripcion: "El soldado más fuerte de la humanidad de Attack on Titan. Pose seria con su capa característica.", 
            precio: 39500, 
            stock: 4, 
            id_estado: 1, 
            nombre_estado: "Disponible", 
            imagen: "https://www.goodsmile.com/gsc-webrevo-sdk-storage-prd/product/image/11993/large/1770e53612574e402432d042617f6d20.jpg" 
        },
        { 
            id_producto: 8, 
            nombre: "Nendoroid Anya Forger", 
            descripcion: "La pequeña Anya de SPY x FAMILY. Incluye su famosa cara de expresión burlona 'heh'.", 
            precio: 49500, 
            stock: 0, 
            id_estado: 2, 
            nombre_estado: "Preventa", 
            imagen: "https://www.goodsmile.com/gsc-webrevo-sdk-storage-prd/product/image/12818/large/d42a6d7134015f8386121852d6a57c50.jpg" 
        },
        { 
            id_producto: 9, 
            nombre: "Pop Up Parade Rei Ayanami", 
            descripcion: "De Evangelion 3.0+1.0, Rei con su característico traje de piloto blanco y pelo largo.", 
            precio: 38000, 
            stock: 2, 
            id_estado: 1, 
            nombre_estado: "Disponible", 
            imagen: "https://www.goodsmile.com/gsc-webrevo-sdk-storage-prd/product/image/11059/large/3394c8e75122501a4f00ba16c024bc6f.jpg" 
        },
        { 
            id_producto: 10, 
            nombre: "Nendoroid Naruto Uzumaki", 
            descripcion: "Versión Shippuden del ninja de Konoha. Incluye piezas para el Rasengan y Rasenshuriken.", 
            precio: 41000, 
            stock: 10, 
            id_estado: 1, 
            nombre_estado: "Disponible", 
            imagen: "https://www.goodsmile.com/gsc-webrevo-sdk-storage-prd/product/image/6113/large/853e309f427f7f858971f4640822692f.jpg" 
        }
    ],
    usuarios: [
        { correo: "admin@iplacex.cl", clave: "admin123", rol: "administrador" }
    ],
    pedidos: [] 
};

module.exports = db;