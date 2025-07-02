
export const globalError = (error, req, res, next)=>{
     if (error.name === "CastError" && error.kind === "ObjectId") {
    return res.status(400).json({
      success: false,
      message: " Please choose a course first",
    });}
    return res.status(error.cause || 500).json({
        success:false, 
        message:error.message
        })
}