import mongoose from 'mongoose';
const OrderSchema = new mongoose.Schema({listingId:String,buyerDiscordId:String,status:{type:String,default:'pending'},createdAt:{type:Date,default:Date.now}});
export default mongoose.models.Order || mongoose.model('Order', OrderSchema);