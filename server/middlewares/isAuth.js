//  import jwt from "jsonwebtoken";

//  const isAuth = (req,res,next) => {
//     try {
//         let {token} = req.cookies;

//         if(!token){
//             return res.status(400).json({message:" user not have token "});

//         }
//         const veryifyToken = jwt.verify(token, process.env.JWT_SECRET_KEY);
//         if (!veryifyToken) {
//             return res.status(400).json({message:"invalid token"});
//         }
//         req.userId = veryifyToken.userid;
//         next();
//     } catch (error) {
//         return res.status(500).json({message:"Internal Server Error"});
//     }
// }

// export default isAuth;
import jwt from "jsonwebtoken";

const isAuth = (req, res, next) => {
  try {
    const { token } = req.cookies;

    console.log("Token:", token);

    const verifyToken = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    console.log("Decoded Token:", verifyToken);

    req.userId = verifyToken.userId;

    next();
  } catch (error) {
    console.log("Auth Error:", error);

    return res.status(500).json({
      message: error.message,
    });
  }
};

export default isAuth;