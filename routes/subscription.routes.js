import { Router } from "express";
import authorize from "../middlewere/auth.middlewere.js";
import {
  createSubscription,
  getSubscriptions,
  getUpcomingRenewals,
  updateSubscription,
  deleteSubscription,
  cancelSubscription,
} from "../controllers/subscription.controller.js";

const subscriptionRouter = Router();

// subscriptionRouter.get("/", getSubscriptions);

subscriptionRouter.get("/upcoming-renewals", getUpcomingRenewals);

subscriptionRouter.get("/:id", getSubscriptions);

subscriptionRouter.post("/", authorize, createSubscription);

subscriptionRouter.put("/:id", authorize, updateSubscription);

subscriptionRouter.delete("/:id", authorize, deleteSubscription);

subscriptionRouter.get("/user/:id", authorize, getSubscriptions);

subscriptionRouter.post("/:id/cancel", authorize, cancelSubscription);

export default subscriptionRouter;
