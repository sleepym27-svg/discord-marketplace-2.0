import mongoose from 'mongoose';
const UserSchema = new mongoose.Schema({discordId:String,username:String,avatar:String,accessToken:String,refreshToken:String,createdAt:{type:Date,default:Date.now}});
export default mongoose.models.User || mongoose.model('User', UserSchema);