import Room from "../models/roomsModel.js";
import ApiError from "../utils/ApiError.js";
import asyncHandeller from "express-async-handler";
import ApiFeature from "../utils/apiFeatures.js";

export const setHotelIdToBody = (req, res, next) => {
    // Nested Router
    if(!req.body.hotel) req.body.hotel = req.params.hotelId;
    next();
}

// @desc    Create new room
// @route   POST api/v1/rooms
// @access  private
export const create = asyncHandeller(async(req, res, next) => {
    const body = req.body;
    const room = await Room.create(body);

    res.status(201).json({
        status: "Success",
        data: {
            room
        }
    })
})

// Nested Routes
// Get /api/v1/hotels/:hotelsId/rooms

// @desc    Get list of rooms
// @route   GET api/v1/rooms
// @access  public
export const getAll = asyncHandeller(async(req, res, next) => {

    // **************Nested routes handeller*************
    let filterObject = {};
    if(req.params.hotelId) filterObject = {hotel: req.params.hotelId}
    // **************************************************


    const documentCount = await Room.countDocuments();
    const features = new ApiFeature(Room.find(), req.query)
    .filter(filterObject)
    .sort()
    .limitFields()
    .search()
    .paginate(documentCount);

    
    const {query, pagination} = features

    //Excute query
    const rooms = await query;
    if(!rooms){
        return next(new ApiError(`No Rooms Added yet`, 404));
    }

    res.status(200).json({
        status: "Success",
        count: rooms.length,
        pagination,
        data: {
            rooms
        }
    })
})

// @desc    Get specific room
// @route   GET api/v1/rooms/:id
// @access  public
export const getById = asyncHandeller(async(req, res, next) => {
    const id = req.params.id;
    const room = await Room.findById(id);
    if(!room){
        return next(new ApiError("No rooms For this ID", 404));
    }

    res.status(200).json({
        status: "success",
        data: {
            room
        }
    });
})

// @desc    Update specific room
// @route   PATCH api/v1/rooms/:id
// @access  private
export const update = asyncHandeller(async(req, res, next) => {
    const id = req.params.id;
    const room = await Room.findByIdAndUpdate(id, req.body, {returnDocument: 'after', runValidators: true});
    if(!room){
        return next(new ApiError('No Rooms for this id', 404));
    }
    res.status(200).json({
        status: "Success",
        data: {
            room
        }
    })
})

// @desc    Delete specific room
// @route   DELETE api/v1/rooms/:id
// @access  private
export const deleting = asyncHandeller(async(req, res, next) => {
    const {id} = req.params;
    const room = await Room.findByIdAndDelete(id);
    if(!room){
        return next(new ApiError(`No room for This Id: ${id}`))
    }
    res.status(204).json({
        status: "success"
    })

})
