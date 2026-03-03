import { DataTypes } from "sequelize";
import { sequelize } from "./banco.js";

//Criar tabela
export const Clientes = sequelize.define("clientes", {
    nome: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    telefone: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    status: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
    },
});

// Forcar a criacao do produto                 
Clientes.sync({ force: false })