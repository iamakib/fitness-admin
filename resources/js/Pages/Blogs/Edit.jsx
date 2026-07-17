import { useEffect, useState } from "react";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../../firebase";
import { router, usePage } from "@inertiajs/react";
import AdminLayout from "../../Layouts/AdminLayout";

export default function Edit() {
    const { id } = usePage().props;

    const [form, setForm] = useState({
        title: "",
        description: "",
        image: "",
        content: "",
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        async function fetchBlog() {
            try {
                const blogRef = doc(db, "blogs", id);

                const snapshot = await getDoc(blogRef);

                if (snapshot.exists()) {
                    setForm(snapshot.data());
                }
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        }

        fetchBlog();
    }, [id]);

    function handleChange(e) {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();

        setSaving(true);

        try {
            const blogRef = doc(db, "blogs", id);

            await updateDoc(blogRef, form);

            router.visit("/blogs");
        } catch (error) {
            console.error(error);
            alert("Update failed");
        } finally {
            setSaving(false);
        }
    }

    if (loading) {
        return (
            <AdminLayout>
                <h2 className="text-xl">Loading blog...</h2>
            </AdminLayout>
        );
    }

    return (
        <AdminLayout>
            <h1 className="text-3xl font-bold mb-6">Edit Blog</h1>

            <form
                onSubmit={handleSubmit}
                className="bg-white p-6 rounded shadow max-w-3xl"
            >
                <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    className="w-full border p-3 rounded mb-4"
                />

                <input
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    className="w-full border p-3 rounded mb-4"
                />

                <input
                    name="image"
                    value={form.image}
                    onChange={handleChange}
                    className="w-full border p-3 rounded mb-4"
                />

                <textarea
                    name="content"
                    value={form.content}
                    onChange={handleChange}
                    rows="8"
                    className="w-full border p-3 rounded mb-4"
                />

                <button
                    disabled={saving}
                    className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded"
                >
                    {saving ? "Updating..." : "Update Blog"}
                </button>
            </form>
        </AdminLayout>
    );
}
