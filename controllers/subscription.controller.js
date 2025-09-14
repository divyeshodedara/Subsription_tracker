import { Subscription } from "../models/subscription.model.js";
import dayjs from "dayjs";

export const createSubscription = async (req, res, next) => {
  try {
    console.log("Creating new subscription...");
    const subscription = await Subscription.create({
      ...req.body,
      user: req.user.id,
    });
    console.log("Subscription created:", subscription);

    res.status(201).json({ success: true, data: subscription });
  } catch (error) {
    console.error("Error in createSubscription:", error);
    next(error);
  }
};

export const getSubscriptions = async (req, res, next) => {
  try {
    if (req.user.id !== req.params.id) {
      const error = new Error("you are not owner of this account");
      error.statusCode = 401;
      throw error;
    }

    const subscriptions = await Subscription.find({ user: req.params.id });

    res.status(200).json({ success: true, data: subscriptions });
  } catch (error) {
    next(error);
  }
};


export const getUpcomingRenewals = async (req, res, next) => {
  try {
    const today = dayjs();
    const reminderDays = [1, 2, 5, 7];

    const subscriptions = await Subscription.find({ status: "active" }).populate(
      "user",
      "email name"
    );

    const formattedSubscriptions = subscriptions
      .map((sub) => {
        const startDate = dayjs(sub.startDate);
        let nextRenewal;

        switch (sub.frequency) {
          case "daily":
            nextRenewal = today.add(1, "day");
            break;
          case "weekly":
            nextRenewal = startDate.add(
              Math.ceil(today.diff(startDate, "week", true)),
              "week"
            );
            if (nextRenewal.isBefore(today)) nextRenewal = nextRenewal.add(1, "week");
            break;
          case "monthly":
            nextRenewal = startDate.add(
              Math.ceil(today.diff(startDate, "month", true)),
              "month"
            );
            if (nextRenewal.isBefore(today)) nextRenewal = nextRenewal.add(1, "month");
            break;
          default:
            return null; // skip unknown frequency
        }

        const daysLeft = nextRenewal.diff(today, "day");

        if (reminderDays.includes(daysLeft)) {
          return {
            id: sub._id,
            name: sub.name,
            frequency: sub.frequency,
            nextRenewal: nextRenewal.format("YYYY-MM-DD"),
            daysLeft,
            user: {
              email: sub.user.email,
              name: sub.user.name,
            },
          };
        }
        return null;
      })
      .filter(Boolean);

    res.status(200).json({ success: true, data: formattedSubscriptions });
  } catch (error) {
    next(error);
  }
};


export const updateSubscription = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { userId } = req.user; // Assuming user ID is available from authorization middleware
    const updatedSubscription = await Subscription.findOneAndUpdate(
      { _id: id, user: userId },
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedSubscription) {
      return res.status(404).json({
        success: false,
        message:
          "Subscription not found or you are not authorized to update it",
      });
    }

    res.status(200).json({ success: true, data: updatedSubscription });
  } catch (error) {
    next(error);
  }
};

export const deleteSubscription = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { userId } = req.user; // Assuming user ID is available from authorization middleware
    const deletedSubscription = await Subscription.findOneAndDelete({
      _id: id,
      user: userId,
    });

    if (!deletedSubscription) {
      return res.status(404).json({
        success: false,
        message:
          "Subscription not found or you are not authorized to delete it",
      });
    }

    res
      .status(200)
      .json({ success: true, message: "Subscription deleted successfully" });
  } catch (error) {
    next(error);
  }
};

export const cancelSubscription = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { userId } = req.user; // Assuming user ID is available from authorization middleware
    const canceledSubscription = await Subscription.findOneAndUpdate(
      { _id: id, user: userId, status: "active" },
      { status: "canceled", cancellationDate: dayjs().toDate() },
      { new: true }
    );

    if (!canceledSubscription) {
      return res.status(404).json({
        success: false,
        message:
          "Subscription not found, already canceled, or you are not authorized to cancel it",
      });
    }

    res.status(200).json({
      success: true,
      message: "Subscription canceled successfully",
      data: canceledSubscription,
    });
  } catch (error) {
    next(error);
  }
};
