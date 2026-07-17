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
        youtubeUrl: "",
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        async function fetchVideo() {
            try {
                const videoRef = doc(db, "videos", id);

                const snapshot = await getDoc(videoRef);

                if (snapshot.exists()) {
                    setForm(snapshot.data());
                }
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        }

        fetchVideo();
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
            const videoRef = doc(db, "videos", id);

            await updateDoc(videoRef, form);

            router.visit("/videos");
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
                <h2 className="text-xl">Loading video...</h2>
            </AdminLayout>
        );
    }

    return (
        <AdminLayout>
            <h1 className="text-3xl font-bold mb-6">Edit Video</h1>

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
                        className="w-full border p-3 rounded"
                    />
                </div>

                <div className="mb-4">
                    <label className="block mb-2">Description</label>

                    <textarea
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        className="w-full border p-3 rounded"
                    />
                </div>

                <div className="mb-4">
                    <label className="block mb-2">Youtube URL</label>

                    <input
                        name="youtubeUrl"
                        value={form.youtubeUrl}
                        onChange={handleChange}
                        className="w-full border p-3 rounded"
                    />
                </div>

                <button
                    disabled={saving}
                    className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded"
                >
                    {saving ? "Updating..." : "Update Video"}
                </button>
            </form>
        </AdminLayout>
    );
}
