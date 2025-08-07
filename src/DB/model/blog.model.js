import { DataTypes} from "sequelize";
import { User } from "./User.model.js";
import { sequelize } from "../connection.js";


export const blog =  sequelize.define("blog", {
  title: {
    type: DataTypes.STRING,
        allowNull: false,
    validators: {
      notEmpty: true,
      len: [1, 255]
    }
  },
  content: {
    type: DataTypes.TEXT,
      allowNull: false,
    validators: {
      notEmpty: true,
      len: [1, 5000]
    }
  },
  author: {
    type: DataTypes.STRING,
    allowNull: false
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
  
});

blog.belongsTo(User, { foreignKey: "userId" });
User.hasMany(blog, { foreignKey: "userId" });