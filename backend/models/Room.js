const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema(
{
roomId: {
type: Number,
required: true,
unique: true
},

roomName: {
type: String,
required: true
},

description: {
type: String
},

members: [
{
type: mongoose.Schema.Types.ObjectId,
ref: "User"
}
],

rules: [String]
},
{ timestamps: true }
);

module.exports = mongoose.model("Room", roomSchema);