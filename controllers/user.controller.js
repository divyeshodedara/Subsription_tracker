import { User } from "../models/user.model.js";

export const getUsers = async (req, res, next) => {
  try {
    const users = await User.find();

    res.status(200).json({
      success: true,
      totalUsers: users.length,
      data: users,
    });
  } catch (error) {
    next(error);
  }
};

export const getUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select("-password");

    if (!user) {
      const error = new Error("user not found");
      error.statusCode = 404;
      throw error;
    }

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

export const updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { id: userId } = req.user;

    if (id !== userId) {
      const error = new Error("You are not authorized to update this user.");
      error.statusCode = 403;
      throw error;
    }

    const updatedUser = await User.findByIdAndUpdate(id, req.body, {
      new: true, 
      runValidators: true,
    }).select("-password");

    if (!updatedUser) {
      const error = new Error("User not found.");
      error.statusCode = 404;
      throw error;
    }

    res.status(200).json({
      success: true,
      message: "User updated successfully.",
      data: updatedUser,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { id: userId } = req.user; 

    if (id !== userId) {
      const error = new Error("You are not authorized to delete this user.");
      error.statusCode = 403;
      throw error;
    }

    const deletedUser = await User.findByIdAndDelete(id).select("-password");

    if (!deletedUser) {
      const error = new Error("User not found.");
      error.statusCode = 404;
      throw error;
    }

    res.status(200).json({
      success: true,
      message: "User deleted successfully.",
      data: deletedUser,
    });
  } catch (error) {
    next(error);
  }
};
