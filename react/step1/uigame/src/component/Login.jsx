import { useState } from "react";
import { useAuth } from "./AuthContext";
import { useNavigate } from "react-router-dom";
import { API_URL, METHOD } from "../cons/api";

const LoginPage = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault(); // Ngăn reload trang
        setError("");
        setLoading(true);

        const loginData = {
            username,
            password,
        };

        // 👉 In request body ra console trước khi gửi
        console.log("🔄 Sending login request:", loginData);

        try {
            const response = await fetch(API_URL.LOGIN, {
                method: METHOD.POST,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(loginData),
            });

            if (!response.ok) {
                throw new Error("username hoặc mật khẩu không đúng");
            }

            const data = await response.json();
            console.log("Login thành công:", data.user);

            // 👉 TODO: Lưu token hoặc chuyển trang
            alert("Đăng nhập thành công!");
            localStorage.setItem("token",data.token);
            localStorage.setItem("user",JSON.stringify(data.user));
            login(data.user);
            navigate("/")

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="flex w-full max-w-4xl shadow-lg rounded-2xl overflow-hidden bg-white">
                <div className="w-1/2 bg-gradient-to-tr from-purple-400 to-pink-300 p-8 flex flex-col items-center justify-center text-white">
                    <div className="text-4xl font-bold mb-4">L</div>
                    <p className="text-lg">Welcome to Login UI</p>
                </div>

                <div className="w-1/2 p-10">
                    <h2 className="text-3xl font-bold mb-2">We are <span className="text-purple-600">Login</span></h2>
                    <p className="text-gray-500 mb-6">Welcome back! Log in to your account.</p>

                    <form className="space-y-4" onSubmit={handleLogin}>
                        <div>
                            <label className="block text-gray-600 mb-1">username</label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full border-b-2 border-gray-300 outline-none py-2 px-1 focus:border-purple-500 text-black"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-gray-600 mb-1">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full border-b-2 border-gray-300 outline-none py-2 px-1 focus:border-purple-500 text-black"
                                required
                            />
                        </div>

                        {error && <p className="text-red-500 text-sm">{error}</p>}

                        <div className="pt-4">
                            <button
                                type="submit"
                                disabled={loading}
                                className="bg-purple-500 text-white py-2 px-6 rounded-full hover:bg-purple-600 transition disabled:opacity-50"
                            >
                                {loading ? "Đang đăng nhập..." : "Log in"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
