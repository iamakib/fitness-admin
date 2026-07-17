import { useState } from "react";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../../firebase";
import { router } from "@inertiajs/react";
import AdminLayout from "../../Layouts/AdminLayout";

export default function Create() {
    const [form, setForm] = useState({
        title: "",
        description: "",
        image: "",
        content: "",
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
            await addDoc(collection(db, "blogs"), form);

            router.visit("/blogs");
        } catch (error) {
            console.error(error);
            alert("Failed to add blog");
        } finally {
            setLoading(false);
        }
    }

    return (
        <AdminLayout>
            <h1 className="text-3xl font-bold mb-6">Add New Blog</h1>

            <form
                onSubmit={handleSubmit}
                className="bg-white p-6 rounded shadow max-w-3xl"
            >
                <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="Blog title"
                    className="w-full border p-3 rounded mb-4"
                />

                <input
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Short description"
                    className="w-full border p-3 rounded mb-4"
                />

                <input
                    name="image"
                    value={form.image}
                    onChange={handleChange}
                    placeholder="Image URL"
                    className="w-full border p-3 rounded mb-4"
                />

                <textarea
                    name="content"
                    value={form.content}
                    onChange={handleChange}
                    placeholder="Blog content"
                    rows="10"
                    className="w-full border p-3 rounded mb-4"
                />

                <button
                    disabled={loading}
                    className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded"
                >
                    {loading ? "Saving..." : "Save Blog"}
                </button>
            </form>
        </AdminLayout>
    );
}
