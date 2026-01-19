import Link from "next/link"
export default function LoginPage() {
    return (
        <div className="w-full h-dvh flex justify-center items-center">
            <div className="bg-slate-100 w-full md:w-1/2 lg:w-1/3 p-5 rounded-lg shadow-md">
                <h1 className="font-bold text-2xl text-center mb-5">
                    Login Form
                </h1>

                <input type="text"
                 placeholder="type your username"
                 className="w-full p-2 border rounded-b-sm " />

                <input type="password"
                 placeholder="type your password"
                 className="w-full p-2 border rounded-b-sm mt-3" />

                    <button className="w-full mt-5 p-2 bg-purple-300 text-white rounded-lg hover:bg-purple-400 transition-colors">
                        Login
                    </button>
                
                    <button className="w-full mt-2 p-2 bg-purple-300 text-white rounded-lg hover:bg-purple-400 transition-colors">
                        <Link href="/register">Register</Link>
                    </button>
                 
            </div>
            
        </div>
    )
}