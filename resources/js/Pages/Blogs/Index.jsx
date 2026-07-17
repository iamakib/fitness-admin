import { useEffect, useState } from "react";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "../../firebase";
import AdminLayout from "../../Layouts/AdminLayout";

export default function Index() {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);

    async function handleDelete(id) {
        const confirmDelete = confirm(
            "Are you sure you want to delete this blog?",
        );

        if (!confirmDelete) {
            return;
        }

        try {
            await deleteDoc(doc(db, "blogs", id));

            // Remove from UI without refreshing
            setBlogs(blogs.filter((blog) => blog.id !== id));
        } catch (error) {
            console.error("Delete error:", error);

            alert("Failed to delete blog");
        }
    }

    useEffect(() => {
        async function fetchBlogs() {
            try {
                const snapshot = await getDocs(collection(db, "blogs"));

                const data = snapshot.docs.map((doc) => ({
                    id: doc.id,
                    ...doc.data(),
                }));

                setBlogs(data);
            } catch (error) {
                console.error("Error fetching blogs:", error);
            } finally {
                setLoading(false);
            }
        }

        fetchBlogs();
    }, []);

    return (
        <AdminLayout>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Blogs</h1>

                <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded">
                    <a
                        href="/blogs/create"
                        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
                    >
                        Add Blog
                    </a>
                </button>
            </div>

            <div className="bg-white rounded-lg shadow overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-rose-50">
                        <tr>
                            <th className="p-4 text-left">Image</th>
                            <th className="p-4 text-left">Title</th>
                            <th className="p-4 text-left">Description</th>
                            <th className="p-4 text-left">Content</th>
                            <th className="p-4 text-center">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan="5" className="text-center p-6">
                                    <div className="flex justify-center">
                                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-pink-500"></div>
                                    </div>

                                    <p className="mt-3 text-gray-500">
                                        Loading blogs...
                                    </p>
                                </td>
                            </tr>
                        ) : blogs.length === 0 ? (
                            <tr>
                                <td
                                    colSpan="5"
                                    className="text-center p-6 text-gray-500"
                                >
                                    No blogs found.
                                </td>
                            </tr>
                        ) : (
                            blogs.map((blog) => (
                                <tr
                                    key={blog.id}
                                    className="border-t hover:bg-gray-50"
                                >
                                    <td className="p-4">
                                        <img
                                            src={blog.image}
                                            alt={blog.title}
                                            className="w-20 h-20 rounded object-cover"
                                        />
                                    </td>

                                    <td className="p-4 font-semibold">
                                        {blog.title}
                                    </td>

                                    <td className="p-4">{blog.description}</td>

                                    <td className="p-4 max-w-md">
                                        {blog.content.length > 120
                                            ? blog.content.substring(0, 120) +
                                              "..."
                                            : blog.content}
                                    </td>

                                    <td className="p-4">
                                        <div className="flex justify-center gap-2">
                                            <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded">
                                                <a
                                                    href={`/blogs/${blog.id}/edit`}
                                                    className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded mr-2"
                                                >
                                                    Edit
                                                </a>
                                            </button>

                                            <button
                                            onClick={() => handleDelete(blog.id)}
                                            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded">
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
