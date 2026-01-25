import { Request, Response } from "express";
import { userService } from "./user.service";


const getUsers = async (req: Request, res: Response) =>{
    try {
        const result = await userService.getUsers()

        res.status (200).json({
            success: true,
            message: "Users fetched successfully",
            data: result.rows
        })

    }catch (err: any){
        res.status (500).json({
            success: false,
            message: err.message
        })
    }
}


const updateUser = async (req: Request, res: Response) => {
  const { email, name, role } = req.body;
  const { id } = req.params;

  if (!email || !name || !role) {
    return res.status(400).json({
      success: false,
      message: "All fields are required for PUT",
    });
  }

  try {
    const loggedInUser = req.user;

    const result = await userService.updateUser(
      loggedInUser,
      id as string,
      { email, name, role }
    );

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: result,
    });
  } catch (err: any) {
    res.status(err.statusCode || 403).json({
      success: false,
      message: err.message,
    });
  }
};



const deleteUser = async (req: Request, res: Response) =>{
    const{ id } = req.params;
        
    try{
        const result = await userService.deleteUser(id as string)

        res.status (200).json({
            success : true,
            message: "User deleted successfully",
            data : result.rows[0]
        })

    }catch (err: any) {
        res.status (500).json({
            success : false,
            message: err.message
        })
    }
}

export const userController = {
    getUsers,
    updateUser,
    deleteUser
}