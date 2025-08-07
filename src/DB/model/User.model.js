import { DataTypes } from "sequelize";
import { sequelize } from "../connection.js";


export const User = sequelize.define("User", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        unique: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
        isAlphanumeric: true,
        validate: {
            notEmpty: true,
            len: [3, 50] // Name must be between 3 and 50 characters
        }
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true,
            notEmpty: true
        },
        set(value) {
            this.setDataValue("email", value.toLowerCase());
        },
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: true,
            len: [6, 100] // Password must be between 6 and 100 characters
        }
    },
    gender: {
        type: DataTypes.ENUM("male", "female"),
        defaultValue: "male",
        allowNull: false
    },
    dob: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        validate: {
            isDate: true,
            notEmpty: true,
        },
        set(value) {
        
        this.setDataValue("dob", value);

        if (value) {
            const age = new Date().getFullYear() - new Date(value).getFullYear();
            this.setDataValue("age", age);
        } else {
            this.setDataValue("age", null);
        }
    }
    },
    age: {
        type: DataTypes.INTEGER,
        allowNull: true,
        validate: {
            min: 0
        }
    }

})

// export default User;
