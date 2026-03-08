import { config } from "dotenv";
import jwt from "jsonwebtoken"
config()

export const createToken = ( id, agentCode, fullName, role ) => {
    return jwt.sign({ id, agentCode, fullName, role }, process.env.JWT_SECRET, (error, token) => {
        if(error) { console.log(error) } 
        return token;
    })
}

export const verifyToken = (token) => {
    try {
        return jwt.verify(token, process.env.JWT_SECRET, (error, authorizedData) => {
            if(error) { console.log(error) }
            return authorizedData
        })
    } catch (error) {
        throw error
    }
}