import { useState } from "react";
import axios from "axios";

function Form() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        image: null, // 👈 زدنا image
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    // 👇 خاص input file handler بوحدو
    const handleImage = (e) => {
        setForm({
            ...form,
            image: e.target.files[0],
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // 👇 مهم: FormData للصورة
        const data = new FormData();
        data.append("name", form.name);
        data.append("email", form.email);
        data.append("password", form.password);
        data.append("image", form.image);

        try {
            const res = await axios.post(
                "http://192.168.1.40:8000/api/users",
                data,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            console.log(res.data);
            alert("User created successfully");
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="bg-gray-100 flex items-center justify-center h-screen">
            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded-2xl shadow-lg w-80 space-y-4"
            >
                <h2 className="text-2xl font-bold text-center">Register</h2>

                <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg"
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg"
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg"
                />

                {/* 🟢 INPUT IMAGE */}
                <input
                    type="file"
                    onChange={handleImage}
                    className="w-full"
                />

                <button
                    type="submit"
                    className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
                >
                    Submit
                </button>
            </form>
        </div>
    );
}

export default Form;