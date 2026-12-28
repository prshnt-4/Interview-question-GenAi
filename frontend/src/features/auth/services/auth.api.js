import axios form "axios"

export async function register(username, email, password) {

    try {

        axios.post('http://localhost:5173/api/auth/register', {
            username, email, password
        }, {
            withCredentials: true
        })

        return Response.data
    } catch {
        (err)
        console.log(err)
    }



}


export async function login(email, password) {
    try {

        axios.post('http://localhost:5173/api/auth/login',
        email,password
    },{
        withCredentials: true
    })

    } catch (err) {
        console.log(err)

    }
}


export async function logout(params) {
    try {
        axios.post('http://localhost:5173/api/auth/logout',{
            withCredentials: true;
        })

    } catch (err) {
        console.log(err)
    }
}


export async function getMe(params) {
    try {
        
        const response= await axios.get("http://localhost:5173/api/auth/get-me")

    } catch (err) {
        console.log(err)
    }
}