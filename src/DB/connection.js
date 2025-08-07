import { Sequelize } from "sequelize";


// connection sequelize
export const sequelize = new Sequelize("blog_orm", "root", "root", {
    host: "localhost",
    dialect: "mysql",
});



// check connection

export const connectDB = async function () {
    await sequelize.authenticate()
        .then(() => console.log("Done connectDB successfully!"))
        .catch((error)=> console.log(`error connection DB ${error.message}`));
        
    
}


// sync model

export const asyncModel = async function () {
    await sequelize.sync()
        .then(() => console.log("Sync successfully!"))
        .catch((error)=> console.log(`error in sync ${error.message}`));
}

