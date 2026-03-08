import bcrypt from "bcrypt"

export async function hash(password) {
    return await bcrypt.hash(password, 10)
}

export async function compare(password, hash) {
    return await bcrypt.compare(password, hash)
}
// console.log(await hash('0000'))
// console.log(await compare('1111', '$2b$10$y0qZwJ6Fl2KQ8q0Z9rc6TunQI4mjJNdm8uoN12tBLl2LQ.xpQN0DK').then(res => {return res}));
