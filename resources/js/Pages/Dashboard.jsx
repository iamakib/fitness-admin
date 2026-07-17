import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db, auth } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";
import AdminLayout from "../Layouts/AdminLayout";

export default function Dashboard() {
    const [blogsCount, setBlogsCount] = useState(0);
    const [videosCount, setVideosCount] = useState(0);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchStatistics() {
            try {
                const blogsSnapshot = await getDocs(collection(db, "blogs"));

                const videosSnapshot = await getDocs(collection(db, "videos"));

                setBlogsCount(blogsSnapshot.size);

                setVideosCount(videosSnapshot.size);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        }

        fetchStatistics();

        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
        });

        return () => unsubscribe();
    }, []);

    return (
        <AdminLayout>
            <h1 className="text-3xl font-bold mb-6 text-rose-600">Dashboard</h1>

            {loading ? (
                <p>Loading statistics...</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-gradient-to-br from-rose-50 to-white shadow rounded-lg p-6 border border-rose-100">
                        <h2 className="text-gray-500">Total Blogs</h2>

                        <p className="text-4xl font-bold mt-3 text-rose-600">{blogsCount}</p>
                    </div>

                    <div className="bg-gradient-to-br from-rose-50 to-white shadow rounded-lg p-6 border border-rose-100">
                        <h2 className="text-gray-500">Total Videos</h2>

                        <p className="text-4xl font-bold mt-3 text-rose-600">{videosCount}</p>
                    </div>
                </div>
            )}

            <div className="mt-8 bg-white shadow rounded-lg p-6">
                <h2 className="text-xl font-bold mb-2">Logged in user</h2>

                <p className="text-gray-600">{user?.email}</p>
            </div>
        </AdminLayout>
    );
}
