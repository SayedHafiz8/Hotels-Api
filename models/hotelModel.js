import mongoose from "mongoose";
const hotelSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "The name of Hotel is required"]
    },
    cheapestPrice: {
        type: Number,
        required: true
    },
    city: {
        type: String,
        required: [true, "The city of the Hotel is required"]
    },
    country: {
        type: String,
        required: [true, "The country of the Hotel is required"]
    },
    description: {
        type: String,
        required: [true, "The description of the Hotel is required"]
    },
    images: {
        type: [String],
    },
    cstegory: {
        type: [String],
        required: [true, "The category of the Hotel is required"]
    },
    type: {
        type: String,
        required: true
    },
    rooms: {
        type: [String]
    },
    featured: {
        type: Boolean,
        default: false
    },
    ratings: {
        type: Number,
        min: 0,
        max: 5
    },
    address: {
        type: String,
        required: true
    }
});
const Hotel = new mongoose.model("Hotel", hotelSchema);

export default Hotel; 