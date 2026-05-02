import mongoose, { Model } from "mongoose";

const roomSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    maxPeople: {
        type: Number,
        required: true,
        max: 5
    },
    hotel: {
        type: mongoose.Schema.ObjectId,
        ref: "Hotel",
        required: true
    }, 
    available: {
        type: Boolean
    }

});

const Room = new mongoose.model('Room', roomSchema);

export default Room;