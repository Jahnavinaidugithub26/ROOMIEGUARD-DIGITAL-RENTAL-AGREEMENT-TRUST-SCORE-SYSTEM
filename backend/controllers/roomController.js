const Room = require("../models/Room");
const User = require("../models/user");


// CREATE ROOM
exports.createRoom = async (req, res) => {
  try {

    const { roomName, description } = req.body;

    const roomCount = await Room.countDocuments();

    const newRoomId = 501 + roomCount;

    const room = new Room({
      roomId: newRoomId,
      roomName,
      description,
      members: [req.user]
    });

    const savedRoom = await room.save();

    res.status(201).json({
      message: "Room created successfully",
      room: savedRoom
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

   
  
    



// JOIN ROOM

   exports.joinRoom = async (req, res) => {
  try {

    const { roomId } = req.body;

    const room = await Room.findOne({ roomId: roomId });

    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    // check if room already has 4 members
    if (room.members.length >= 4) {
      return res.status(400).json({ message: "Room is full (Maximum 4 members allowed)" });
    }

    // check if user already joined
    if (room.members.includes(req.user)) {
      return res.status(400).json({ message: "User already in room" });
    }

    room.members.push(req.user);

    await room.save();

    res.json({
      message: "Joined room successfully",
      room
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};




// GET ROOMS
exports.getRooms = async (req, res) => {
  try {

    const rooms = await Room.find({
      members: req.user
    });

    res.json(rooms);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};