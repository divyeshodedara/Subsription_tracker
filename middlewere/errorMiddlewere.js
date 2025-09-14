const errorMiddlewere = (err, req, res, next) => {
  try {
    let error = { ...err };

    error.message = err.message;

    console.error(err);

    if (error.name === "CastError") {
      const message = "resource not found";
      error = new Error(message);
      error.statusCode = 404;
    }

    if (error.code === 11000) {
      const message = "Duplicate key encountered";
      error = new Error(message);
      error.statusCode = 400;
    }

    if (error.name === "ValidationError") {
      const message = Object.values(error.errors).map((val) => val.message);
      error = new Error(message.join(", \n"));
      error.statusCode = 400;
    }

    res.status(error.statusCode || 500).json({
      success: "false",
      error: error.message || "internal server error",
    });
  } catch (error) {
    next(error);
  }
};

export default errorMiddlewere;
