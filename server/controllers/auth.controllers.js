import User from "../models/user.model.js";
import  genToken  from "../config/token.js";

export const googleAuth = async (req, res) => {
  try {
    const { email, name } = req.body;

    let user = await User.findOne({ email });

    if (!user) {
      user = await User.create({ email, name });
    }

    let token = await genToken(user._id);

    res.cookie("token", token, {
      httpOnly: true,   // ✅ FIXED
      secure: false,    // production me true karna
      sameSite: "strict",
      maxAge: 1000 * 60 * 60 * 24 * 7,
    });

    return res.status(200).json({ user });

  } catch (error) {
    return res.status(500).json({
      message: `google auth failed ${error.message}`,
    });
  }
};

export const logOut = async(req,res) => {
    try {
     await res.clearCookie("token");
     return res.status(200).json({message:"log out successfully"})
    } catch (error){
return res.status(500).json({
  message: "log out failed",
  error: error.message
});
    }
}