const mongoose =require('mongoose');
const dbConenct = async ()=>{
    try {
        const connect = await mongoose.connect(process.env.MONGO_URL);
        console.log(`Database Connected: ${connect.connection.host} , ${connect.connection.name}`);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
}

module.exports = dbConenct;