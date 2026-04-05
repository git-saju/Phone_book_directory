
import { FaGoogle, FaGithub } from 'react-icons/fa6';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserService } from '../services/UserService';
import toast from 'react-hot-toast';

const LoginPage = () => {
    const [data, setData] = useState({
        email: '',
        password: '',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const navigate = useNavigate();

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setData({
            ...data,
            [event.target.name]: event.target.value,
        });
    };

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        setLoading(true);
        setError(null);

        try {
            console.log("Submitting Login: ", data);

            // Call API to login and get JWT token
            const response = await UserService.loginUser(data);
            console.log("Login Response: ", response);

            if (response.success) {
                toast.success("Login successful!");
                // Navigate to dashboard
                navigate('/user/dashboard');
            } else {
                toast.error(response.message || "Login failed");
            }

        } catch (error: any) {
            console.error("Login Failed: ", error);

            // Extract error message robustly
            let errorMessage = "Invalid email or password";

            if (error.response) {
                // Check for backend standardized error message
                if (error.response.data && error.response.data.message) {
                    errorMessage = error.response.data.message;
                }
                // Fallback to error text if available
                else if (error.response.statusText) {
                    errorMessage = error.response.statusText;
                }
            } else if (error.message) {
                errorMessage = error.message;
            }

            console.log("Extracted Error Message:", errorMessage);
            setError(errorMessage);
            toast.error(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="grid grid-cols-12 mt-4">
            <div className="col-span-4 md:col-span-2 lg:col-span-3 xl:col-span-4"></div>
            <div className="col-span-12 md:col-span-8 lg:col-span-6 xl:col-span-4">
                {/* Card */}
                <div className="block p-6 border-t-[10px] border-green-700 bg-white rounded-xl shadow hover:bg-gray-100 dark:bg-gray-800 dark:border-blue-700 dark:hover:bg-gray-700">

                    <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                        Login Here
                    </h5>
                    <p className="font-normal text-gray-400 dark:text-gray-400">
                        Start managing contacts on cloud ...
                    </p>

                    {/* Error Alert */}
                    {error && (
                        <div className="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400" role="alert">
                            <span className="font-medium">Login Failed!</span> {error}
                        </div>
                    )}

                    {/* Form */}
                    <form className="mt-5" onSubmit={handleSubmit}>
                        {/* Email Field */}
                        <div className="mb-3">
                            <label
                                htmlFor="email"
                                className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                            >
                                Email
                            </label>
                            <input
                                name="email"
                                type="email"
                                id="email"
                                value={data.email}
                                onChange={handleChange}
                                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                placeholder="name@example.com"
                                required
                            />
                        </div>

                        {/* Password Field */}
                        <div className="mb-3">
                            <label
                                htmlFor="password"
                                className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                            >
                                Password
                            </label>
                            <input
                                name="password"
                                type="password"
                                id="password"
                                value={data.password}
                                onChange={handleChange}
                                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                required
                            />
                        </div>

                        <div className="mb-3 flex justify-center space-x-3">
                            <button
                                type="submit"
                                disabled={loading}
                                className="px-3 py-2 rounded bg-gray-800 hover:bg-gray-700 text-white dark:bg-blue-800 dark:hover:bg-blue-900 disabled:opacity-50"
                            >
                                {loading ? 'Logging in...' : 'Login'}
                            </button>
                            <button
                                type="reset"
                                onClick={() => setData({ email: '', password: '' })}
                                className="px-3 py-2 rounded bg-orange-800 hover:bg-orange-900 text-white dark:bg-orange-800 dark:hover:bg-orange-900"
                            >
                                Reset
                            </button>
                        </div>
                    </form>

                    <div className="social-buttons-container flex justify-center items-center flex-col space-y-4 mt-10">
                        <a
                            className="px-3 py-2 w-1/2 font-semibold rounded-lg login-with-google-btn text-center flex justify-center items-center gap-2 border border-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600 dark:text-white cursor-pointer"
                            href="/oauth2/authorization/google"
                        >
                            <FaGoogle /> Sign in with Google
                        </a>

                        <a
                            href="/oauth2/authorization/github"
                            className="py-2 px-2 w-1/2 flex justify-center items-center bg-gray-600 hover:bg-gray-700 focus:ring-gray-500 focus:ring-offset-gray-200 text-white transition ease-in duration-200 text-center text-base font-semibold shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 rounded-lg"
                        >
                            <FaGithub className="mr-2" />
                            Sign in with GitHub
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
