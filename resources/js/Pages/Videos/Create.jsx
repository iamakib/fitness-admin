import { useState } from "react";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../../firebase";
import { router } from "@inertiajs/react";
import AdminLayout from "../../Layouts/AdminLayout";

export default function Create() {
    const [form, setForm] = useState({
        title: "",
        description: "",
        youtubeUrl: "",
    });

    const [loading, setLoading] = useState(false);

    function handleChange(e) {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();

        setLoading(true);

        try {
            await addDoc(collection(db, "videos"), form);

            router.visit("/videos");
        } catch (error) {
            console.error(error);

            alert("Failed to add video");
        } finally {
            setLoading(false);
        }
    }

    return (
        <AdminLayout>
            <h1 className="text-3xl font-bold mb-6">Add New Video</h1>

            <form
                onSubmit={handleSubmit}
                className="bg-white p-6 rounded shadow max-w-3xl"
            >
                <div className="mb-4">
                    <label className="block mb-2">Title</label>

                    <input
                        name="title"
                        value={form.title}
                        onChange={handleChange}
                        placeholder="Video title"
                        className="w-full border p-3 rounded"
                    />
                </div>

                <div className="mb-4">
                    <label className="block mb-2">Description</label>

                    <textarea
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        placeholder="Video description"
                        className="w-full border p-3 rounded"
                    />
                </div>

                <div className="mb-4">
                    <label className="block mb-2">Youtube URL</label>

                    <input
                        name="youtubeUrl"
                        value={form.youtubeUrl}
                        onChange={handleChange}
                        placeholder="https://youtube.com/watch?v="
                        className="w-full border p-3 rounded"
                    />
                </div>

                <button
                    disabled={loading}
                    className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded"
                >
                    {loading ? "Saving..." : "Save Video"}
                </button>
            </form>
        </AdminLayout>
    );
}
