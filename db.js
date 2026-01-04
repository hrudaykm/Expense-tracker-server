import mongoose from 'mongoose'
// const MONGO_URI = 'mongodb://localhost:27017/expenseCurd'
const MONGO_URI = 'mongodb+srv://hrudaykm11_db_user:hruday0011@cluster0.4aikeoq.mongodb.net/expenseCurd'
const connectDb = async () => { 
    try {
        await mongoose.connect(MONGO_URI)
        console.log('MongoDb connected!')
    } catch (error) {
        console.log(error)
    }
}
export default connectDb;