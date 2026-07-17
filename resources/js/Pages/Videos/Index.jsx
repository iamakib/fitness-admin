import { useEffect, useState } from "react";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "../../firebase";
import AdminLayout from "../../Layouts/AdminLayout";

export default function Index() {
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchVideos() {
            try {
                const snapshot = await getDocs(collection(db, "videos"));

                const data = snapshot.docs.map((doc) => ({
                    id: doc.id,
                    ...doc.data(),
                }));

                setVideos(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        }

        fetchVideos();
    }, []);

    async function handleDelete(id) {
        const confirmDelete = confirm(
            "Are you sure you want to delete this video?",
        );

        if (!confirmDelete) return;

        try {
            await deleteDoc(doc(db, "videos", id));

            setVideos(videos.filter((video) => video.id !== id));
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <AdminLayout>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Videos</h1>

                <a
                    href="/videos/create"
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
                >
                    Add Video
                </a>
            </div>

            <div className="bg-white rounded shadow overflow-x-auto">
                <table className="w-full table-fixed">
                    <thead className="bg-rose-50">
                        <tr>
                            <th className="p-4 text-left w-1/5">Title</th>

                            <th className="p-4 text-left w-2/5">Description</th>

                            <th className="p-4 text-left w-1/5">Youtube URL</th>

                            <th className="p-4 text-center w-1/5">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan="4" className="text-center p-6">
                                    Loading videos...
                                </td>
                            </tr>
                        ) : videos.length === 0 ? (
                            <tr>
                                <td
                                    colSpan="4"
                                    className="text-center p-6 text-gray-500"
                                >
                                    No videos found.
                                </td>
                            </tr>
                        ) : (
                            videos.map((video) => (
                                <tr
                                    key={video.id}
                                    className="border-t hover:bg-gray-50"
                                >
                                    <td className="p-4 truncate">
                                        {video.title}
                                    </td>

                                    <td className="p-4">
                                        <p className="line-clamp-2 text-gray-600">
                                            {video.description}
                                        </p>
                                    </td>

                                    <td className="p-4">
                                        <a
                                            href={video.youtubeUrl}
                                            target="_blank"
                                            className="text-blue-600 underline truncate block"
                                        >
                                            Open Youtube
                                        </a>
                                    </td>

                                    <td className="p-4">
                                        <div className="flex justify-center gap-2">
                                            <a
                                                href={`/videos/${video.id}/edit`}
                                                className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
                                            >
                                                Edit
                                            </a>

                                            <button
                                                onClick={() =>
                                                    handleDelete(video.id)
                                                }
                                                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </AdminLayout>
    );
}
