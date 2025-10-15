import { Sequelize, DataTypes } from 'sequelize'


const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: 'database.sqlite'
})

try {
    await sequelize.authenticate()
    console.log('OK')
}catch(err){
     console.error('Hiba!');
     console.error(err)
    
}

const Employee = sequelize.define('employee', {
    name: { type: DataTypes.STRING },
    city: { type: DataTypes.STRING },
    salary: { type: DataTypes.DOUBLE }
})


await sequelize.sync(
    {force: true}
)

//Megnézzük, hogy elérhető az adatbázis:
await sequelize.authenticate()