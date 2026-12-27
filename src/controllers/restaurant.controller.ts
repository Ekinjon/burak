import { Request, Response } from "express";
import { T } from "../libs/types/common";
import MemberService from "../models/Member.service";

const restaurantController: T = {};

restaurantController.goHome = (req: Request, res: Response) => {
    try {
        console.log("goHOme")
        res.send("Home Page");
        // send |json|reirect|
    } catch (err) {
        console.log("Error, goHome:", err);
    }
};

restaurantController.getLogin = (req: Request, res: Response) => {
    try {
        console.log("getLogin")
        res.send("Login Page");
    } catch (err) {
        console.log("Error, getLogin:", err);
    }
};

restaurantController.getSignup = (req: Request, res: Response) => {
    try {
        console.log("getSignup")
        res.send("Signup Page");
    } catch (err) {
        console.log("Error, getSignup:", err);
    }
};

restaurantController.processLogin = (req: Request, res: Response) => {
    try {
        console.log("processLogin")
        res.send("u r in processLogin");
    } catch (err) {
        console.log("Error, goHome:", err);
    }
};


restaurantController.processSignup = (req: Request, res: Response) => {
    try {
        console.log("processSignup")
        res.send("u r in processSignup");
    } catch (err) {
        console.log("Error, goHome:", err);
    }
};

export default restaurantController;