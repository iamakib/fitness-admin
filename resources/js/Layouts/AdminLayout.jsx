import { useEffect, useState } from "react";
import { router } from "@inertiajs/react";
import { auth } from "../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";

export default function AdminLayout({ children }) {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (!user) {
                router.visit("/login");
            } else {
                setLoading(false);
            }
        });

        return () => unsubscribe();
    }, []);

    async function logout() {
        await signOut(auth);
        router.visit("/login");
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <h2 className="text-xl font-semibold">Loading...</h2>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex bg-gray-100">
            {/* Sidebar */}
            <aside className="w-64 bg-rose-50 shadow-md p-5">
                <h2 className="text-2xl font-bold mb-8 text-rose-600">
                    <a
                        href="/"
                        className="text-xl font-bold"
                    >
                        FitLife Admin
                    </a>
                </h2>

                <nav className="space-y-2">
                    <a
                        href="/"
                        className="block px-4 py-2 rounded hover:bg-rose-100"
                    >
                        Dashboard
                    </a>

                    <a
                        href="/blogs"
                        className="block px-4 py-2 rounded hover:bg-rose-100"
                    >
                        Blogs
                    </a>

                    <a
                        href="/videos"
                        className="block px-4 py-2 rounded hover:bg-rose-100"
                    >
                        Videos
                    </a>
                </nav>
            </aside>

            {/* Main */}
            <div className="flex-1">
                {/* Navbar */}
                <header className="bg-white shadow px-6 py-4 flex justify-end">
                    <button
                        onClick={logout}
                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
                    >
                        Logout
                    </button>
                </header>

                {/* Content */}
                <main className="p-6">{children}</main>
            </div>
        </div>
    );
}
