"use client";

import { useState } from "react";

export default function UploadPage() {
    const [form, setForm] = useState({
    title: "",
    type: "CS",
    date: "",
    description: "",
    csHours: "",
    });

    const [file, setFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);

    function handleChange(e: any) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    async function handleSubmit(e: any) {
        e.preventDefault();

        if (!form.title || !form.date || !file) {
        alert("Please fill all required fields");
        return;
        }

        setLoading(true);

        const formData = new FormData();

        formData.append("title", form.title);
        formData.append("type", form.type);
        formData.append("date", form.date);
        formData.append("description", form.description);
        formData.append("file", file);

        if (form.type === "CS") {
        formData.append("csHours", form.csHours);
        }

        const res = await fetch("/api/certificates/upload", {
        method: "POST",
        credentials: "include",
        body: formData,
        });

        const data = await res.json();

        if (res.ok) {
        alert("Uploaded successfully!");

        setForm({
            title: "",
            type: "CS",
            date: "",
            description: "",
            csHours: "",
        });

        setFile(null);
        } else {
        alert(data.error || "Upload failed");
        }

        setLoading(false);
    }

    return (
        <div className="p-6 max-w-2xl mx-auto">
        <div className="mb-6">
            <h1 className="text-2xl font-semibold">
            Upload Certificate
            </h1>

            <p className="text-sm text-gray-500">
            Submit your participation proof for verification
            </p>
        </div>


        <form
            onSubmit={handleSubmit}
            className="bg-white border rounded-xl p-6 shadow-sm space-y-4"
        >

        <div>
            <label className="text-sm font-medium">
                Event Title
            </label>

            <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                className="w-full mt-1 border rounded-lg p-2 text-sm"
                placeholder="Enter event name"
            />
        </div>


        <div>
            <label className="text-sm font-medium">
                Type
            </label>

            <select
                name="type"
                value={form.type}
                onChange={handleChange}
                className="w-full mt-1 border rounded-lg p-2 text-sm"
            >
                <option value="CS">
                CS (Community Service)
                </option>

                <option value="GP">
                GP (General Proficiency)
                </option>
            </select>
        </div>


        <div>
            <label className="text-sm font-medium">
                Date
            </label>

            <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                className="w-full mt-1 border rounded-lg p-2 text-sm"
            />
        </div>


        <div>
            <label className="text-sm font-medium">
                Description
            </label>

            <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                className="w-full mt-1 border rounded-lg p-2 text-sm"
                placeholder="Describe your participation"
            />
        </div>


        {form.type === "CS" && (
            <div>
                <label className="text-sm font-medium">
                CS Hours
                </label>

                <input
                type="number"
                name="csHours"
                value={form.csHours}
                onChange={handleChange}
                className="w-full mt-1 border rounded-lg p-2 text-sm"
                placeholder="Enter hours earned"
                />
            </div>
        )}


        <div>
            <label className="text-sm font-medium">
                Upload Certificate
            </label>

            <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) =>
                setFile(e.target.files ? e.target.files[0] : null)
                }
                className="w-full mt-1 text-sm"
            />
        </div>


        <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2 rounded-lg text-sm font-medium hover:opacity-90 transition disabled:opacity-50"
            >
            {loading ? "Uploading..." : "Submit"}
            </button>

        </form>
    </div>
    );
}