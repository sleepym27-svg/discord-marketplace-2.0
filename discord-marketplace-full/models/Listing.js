import mongoose from 'mongoose';
const ListingSchema = new mongoose.Schema({title:String,description:String,priceCents:Number,sellerDiscordId:String,serverInvite:String,serverId:String,verified:{type:Boolean,default:false},status:{type:String,default:'active'},createdAt:{type:Date,default:Date.now}});
export default mongoose.models.Listing || mongoose.model('Listing', ListingSchema);