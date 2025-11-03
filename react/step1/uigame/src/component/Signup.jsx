import { useState } from "react";
// import { useAuth } from "./AuthContext";
import { useNavigate } from "react-router-dom";
import { API_URL, HEADER_CONFIG, METHOD } from "../cons/api";

const SignupPage = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [repassword, setRepassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    // const { Signup } = useAuth();
    const navigate = useNavigate();

    const handleSignup = async (e) => {
        e.preventDefault(); // Ngăn reload trang
        setError("");
        setLoading(true);

        const signupData = {
            username,
            password,
        };

        // 👉 In request body ra console trước khi gửi
        console.log("🔄 Sending Signup request:", signupData);

        try {
            if (password != repassword) {
                alert("Password not match!");
            } else {
                const response = await fetch(API_URL.SIGNUP, {
                    method: METHOD.POST,
                    headers: HEADER_CONFIG,
                    body: JSON.stringify(signupData),
                });

                if (!response.ok) {
                    throw new Error("username hoặc mật khẩu không đúng");
                }

                const data = await response.json();
                console.log("Signup thành công:", data);

                // 👉 TODO: Lưu token hoặc chuyển trang
                alert(data.message);

                // Signup({username});
                navigate("/login")
            }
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
                    <p className="text-lg">Welcome to Signup UI</p>
                </div>

                <div className="w-1/2 p-10">
                    <h2 className="text-3xl font-bold mb-2">We are <span className="text-purple-600">Signup</span></h2>
                    <p className="text-gray-500 mb-6">Welcome! Create account now.</p>

                    <form className="space-y-4" onSubmit={handleSignup}>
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

                        <div>
                            <label className="block text-gray-600 mb-1">Re-password</label>
                            <input
                                type="password"
                                value={repassword}
                                onChange={(e) => setRepassword(e.target.value)}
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
                                {loading ? "Đang đăng ký..." : "Sign up"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default SignupPage;
