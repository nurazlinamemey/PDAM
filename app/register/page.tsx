"use client"
import Link from "next/link"
import { useState } from "react"
export default function RegisterPage() {
    const [username, setUsername] = useState<string>("")
    const [password, setPassword] = useState<string>("")
    const [name, setName] = useState<string>("")
    const [phone, setPhone] = useState<string>("")

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        try {
            //prepare request data
            const requues = {
                username,
                phone,
                name,
                password,
            };

            //prepare url adress
            const url = `${process.env.NEXT_PUBLIC_BASE_URL}/admins`;
            //send data to server
            const response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "App-Key": process.env.NEXT_PUBLIC_APP_KEY || "",
                },
                body: JSON.stringify(requues),
            });

            //handle response
            if (!response.ok) {
                alert("failed to register")
            }
            const responseData = await response.json();
            const { message } = responseData.message || 'register success'
            ;
        }catch (error) {
            console.error("Error during registration:", error);
            
        }
    }

    return (
        <div className="w-full h-dvh flex justify-center items-center">
            <div className="bg-slate-100 w-full md:w-1/2 lg:w-1/3 p-5 rounded-lg shadow-md">
                <h1 className="font-bold text-2xl text-center mb-5">
                    Register Form
                </h1>


                <form onSubmit={handleSubmit}>
                    <input type="text"
                        placeholder="username"
                        className="w-full p-2 border rounded-4xl"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />


                    <input type="password"
                        placeholder="password"
                        className="w-full p-2 border rounded-4xl mt-3"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />


                    <input type="text"
                        placeholder="name"
                        className="w-full p-2 border rounded-4xl mt-3 "
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />


                    <input type="text"
                        placeholder="number phone "
                        className="w-full p-2 border rounded-4xl mt-3"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                    />



                    <button type="submit"
                        className="w-full mt-5 p-2 bg-purple-300 text-white rounded-lg hover:bg-purple-400 transition-colors">
                        register
                    </button>

                    <button className="w-full mt-2 p-2 bg-purple-300 text-white rounded-lg hover:bg-purple-400 transition-colors">
                        <Link href="/login">Login</Link>
                    </button>
                </form>



            </div>

        </div>
    )
}