import express from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
import { 
    acceptFriendRequest, 
    getFriendRequests,
    getOutgoingFriendReqs, 
    getMyFriends, 
    getRecommendedUsers, 
    sendFriendRequest,
    rejectFriendRequest
} from "../controllers/user.controller.js";

const router = express.Router();
//apply auth  middleware to al  routes
router.use(protectRoute)

router.get("/", protectRoute, getRecommendedUsers)
router.get("/friends", getMyFriends)

router.post("/friend-request/:id", sendFriendRequest);
router.put("/friend-request/:id/accept", acceptFriendRequest);
router.put("/friend-request/:id/reject", rejectFriendRequest);

router.get("/friend-requests", getFriendRequests);
router.get("/outgoing-friend-requests", getOutgoingFriendReqs);

export default router;