import mongoose from "mongoose";
let connected = false;
let connectDB = async () => {
    //  strict query makes sure that only the fields defined in the schema are used in queries
    mongoose.set('strictQuery', true);
    // if database is already connected do not connect again
    if (connected){
        console.log('Database connected');
        return;
    }
    // if not connected connect to the database
    try{
        await mongoose.connect(process.env.MONGODB_URL);
        connected = true;
        console.log('Database connected successfully');
    } catch(error){
        console.log(error);

    }
    
}
export default connectDB;