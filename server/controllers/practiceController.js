const User = require('../models/User');


const sendRequest = async (req, res) => {
    if (!User) {
        return res.status(404).json({ message: "User not found" });
    }

    try {
        const useId = await User.findById(req.user._id);
        const senderId = await User.findById(req.params.id);
        if (!useId || !senderId) {
            return res.status(400).json({
                message: "user not found",
                success: false
            })
        }

        if(useId.pendingRequests.includes(senderId.id)){
            return res.status(400).json({
                message: "Request already sent",
                success: false
            })


        }


        useId.pendingRequests.push(senderId)
    }

    catch (err) {
        console.log(err)
    }
} 