import Hotel from "../models/hotelModel.js";
import asyncHandler from "express-async-handler";
import ApiError from "../utils/ApiError.js";










export const getAll =asyncHandler(async (req, res, next) => {
    const page = +req.query.page || 1;
    const limit = +req.query.limit || 5;
    const skip = (page - 1) * limit
    const hotels = await Hotel.find().skip(skip).limit(limit);
    if(!hotels){
        return next(new ApiError(`No hotels yet`, 404));
    }
    res.status(200).json({
        status: "Success",
        count: hotels.length,
        data: {
            hotels
        }
    })
})



export const creat =asyncHandler(async (req, res, next) => {
    
        const hotel =await Hotel.create(req.body);
        res.status(201).json({
            status: "created", 
            data:{
                hotel
            }
        })
        
});
        

export const getById =asyncHandler(async (req, res, next) => {
    
    const id = req.params.id;

    const hotel =await Hotel.findById(id);
    if(!hotel){
        return next(new ApiError(`No Hotel for This Id: ${id}`))
    }
    res.status(200).json({
        status: "Success",
        data: {
            hotel
        }
    })
})

export const update =asyncHandler(async (req,res, next) => {
        
    const body = req.body;
    const id = req.params.id;
    const upadtedHotel = await Hotel.findByIdAndUpdate(id, body, {returnDocument :"after", runValidators: true})
    if(!upadtedHotel){
        return next(new ApiError(`No Hotel for This Id: ${id}`))
    }
    res.status(200).json({
        status: "Success",
        data: {
            hotel: upadtedHotel
        }
    })


})

export const deleting = async (req, res, next) => {
    
    const {id} = req.params;
    const deletedHotel = await Hotel.findByIdAndDelete(id);
    if(!deletedHotel){
        return next(new ApiError(`No Hotel for This Id: ${id}`))
    }
    res.status(204).json({
        status: "success"
    })
    
}
