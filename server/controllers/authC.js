import users from '../db/users.json' with {type: 'json'}
import { createToken } from "../db_services/jwt.js"


export function login(req, res) {
    try {
        const user = users.find(user => req.body.agentCode === user.agentCode)
        console.log(user);
        
        const pyload = createToken(user.id, user.agentCode, user.fullName, user.role)
        console.log(pyload);
        
        return res.status(200).json({pyload})
    } catch (error) {
        return res.status(500).json({error})
    }
}