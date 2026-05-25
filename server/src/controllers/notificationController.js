import { asyncHandler } from "../utils/asyncHandler.js";
import { listNotifications } from "../services/notificationService.js";

export const index = asyncHandler(async (req, res) => {
  res.json({ success: true, data: await listNotifications(req.user.id) });
});
