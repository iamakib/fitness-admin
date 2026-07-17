import { useState } from "react";
import { auth } from "../firebase";
import { onAuthStateChanged, signInWithEmailAndPassword } from "firebase/auth";
import { router } from "@inertiajs/react";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");



    async function handleSubmit(e) {
        e.preventDefault();

        try {
            await signInWithEmailAndPassword(auth, email, password);

            router.visit("/");
        } catch (error) {
            console.log(error.message);

            alert("Login failed");
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-[rgb(255,85,93)]">
            <div className="bg-[rgb(255,200,200)] p-8 rounded-lg shadow-md w-96">
                <h1 className="text-2xl font-bold text-center mb-6">
                    FitLife Admin Login
                </h1>

                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block mb-1">Email</label>

                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full border rounded px-3 py-2"
                            placeholder="admin@example.com"
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block mb-1">Password</label>

                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full border rounded px-3 py-2"
                            placeholder="********"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700"
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
}
