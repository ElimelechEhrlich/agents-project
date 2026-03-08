import users from '../db/users.json' with {type: 'json'}
import { compare } from '../db_services/bcrypt.js';

export function checkFields(req, res, next) {
    try {
        if (req.body.agentCode && req.body.password) {
            return next()
        } else res.status(400).json({error: "Invalid fields"})
    } catch (error) {
        return res.status(500).json({ error })
    }
}

export async function verifiedUser(req, res, next) {
    try {
        const { agentCode, password } = req.body
        const user = users.find(user => agentCode === user.agentCode)
        if (!user) {
            return res.status(400).json({ error: 'user not pound' })
        }
        const compared = await compare(String(req.body.password), String(user.passwordHash))
        if (compared) {
            return next()
        } else {
            return res.status(401).json({ error: 'Invalid password' })
        }
    } catch (error) {
        console.log('cetch');
        res.status(500).json({ error })
    }
}
