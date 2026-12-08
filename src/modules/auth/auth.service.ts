import { pool } from "../../db";
import { jwtHelpers } from "../../utils/jwtHelpers";
import { passwordHelpers } from "../../utils/passwordHelpers";
import { IUser } from "./auth.interface";

const register = async(payload: IUser) => {
    const {name, email, password, role} = payload
    const hashedPassword = await passwordHelpers.hashPassword(password);
    const result = await pool.query(
      `
        INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, COALESCE($4, 'member'))  RETURNING id, name, email, role
        `,
      [name, email, hashedPassword, role],
    );

    return result.rows[0]
}

const login = async(email: string, password: string) => {
    const isUserExist = await pool.query<IUser> (
        `
        SELECT * FROM users WHERE email=$1
        `,
        [email]
    )

    const user = isUserExist.rows[0];

    if(!user || !passwordHelpers.compareHash(password, user.password)) {
        const error = Object.assign(new Error("Invalid Email or Password"), {
          statusCode: 401,
        })
        throw error
    }

    const token = jwtHelpers.generateToken({
        id: user.id,
        email: user.email,
        role: user.role
    })
    const {password : _, ...safeUser} = user
    return {user: safeUser, token}
}

export const authService = {
    register,
    login
}