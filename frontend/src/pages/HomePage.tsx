import { FaAddressBook, FaLock, FaGlobe } from 'react-icons/fa6';

const HomePage = () => {
    return (
        <div className="border border-transparent">
            {/* Banner Section */}
            <section className="bg-blue-600 text-white py-20 animate__animated animate__fadeInDown">
                <div className="container mx-auto text-center px-4">
                    <h2 className="text-4xl font-bold mb-4">Welcome to Contact Manager</h2>
                    <p className="text-lg mb-8">
                        Manage all your contacts effortlessly and securely in one place.
                    </p>
                    <a
                        href="#"
                        className="bg-white text-blue-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition duration-300 inline-block"
                    >
                        Get Started
                    </a>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 bg-white dark:bg-gray-900">
                <div className="container mx-auto text-center px-4">
                    <h2 className="text-3xl font-bold mb-12 animate__animated animate__fadeInUp dark:text-white">
                        Features
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="p-6 bg-gray-100 dark:bg-gray-800 rounded shadow hover:shadow-lg transition duration-300 transform hover:scale-105">
                            <FaAddressBook className="text-blue-600 text-4xl mb-4 mx-auto" />
                            <h3 className="text-xl font-semibold mb-2 dark:text-white">
                                Easy Contact Management
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300">
                                Add, edit, and organize your contacts in a user-friendly
                                interface.
                            </p>
                        </div>
                        <div className="p-6 bg-gray-100 dark:bg-gray-800 rounded shadow hover:shadow-lg transition duration-300 transform hover:scale-105">
                            <FaLock className="text-blue-600 text-4xl mb-4 mx-auto" />
                            <h3 className="text-xl font-semibold mb-2 dark:text-white">
                                Secure Storage
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300">
                                Your data is protected with top-level encryption and security
                                measures.
                            </p>
                        </div>
                        <div className="p-6 bg-gray-100 dark:bg-gray-800 rounded shadow hover:shadow-lg transition duration-300 transform hover:scale-105">
                            <FaGlobe className="text-blue-600 text-4xl mb-4 mx-auto" />
                            <h3 className="text-xl font-semibold mb-2 dark:text-white">
                                24/7 Access
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300">
                                Access your contacts anytime, anywhere from any device.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action Section */}
            <section className="bg-blue-600 text-white py-20 animate__animated animate__fadeInUp">
                <div className="container mx-auto text-center px-4">
                    <h2 className="text-3xl font-bold mb-4">
                        Ready to Manage Your Contacts?
                    </h2>
                    <p className="text-lg mb-8">
                        Sign up today and experience the easiest way to manage your contacts.
                    </p>
                    <a
                        href="#"
                        className="bg-white text-blue-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition duration-300 inline-block"
                    >
                        Create an Account
                    </a>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="py-20 bg-white dark:bg-gray-900">
                <div className="container mx-auto text-center px-4">
                    <h2 className="text-3xl font-bold mb-12 animate__animated animate__fadeInUp dark:text-white">
                        What Our Users Say
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="p-6 bg-gray-100 dark:bg-gray-800 rounded shadow hover:shadow-lg transition duration-300 transform hover:scale-105">
                            <p className="text-gray-600 dark:text-gray-300 italic">
                                "Contact Manager has changed the way I organize my contacts. It's
                                fast, secure, and incredibly easy to use!"
                            </p>
                            <h4 className="text-lg font-semibold mt-4 dark:text-white">
                                - John Doe
                            </h4>
                        </div>
                        <div className="p-6 bg-gray-100 dark:bg-gray-800 rounded shadow hover:shadow-lg transition duration-300 transform hover:scale-105">
                            <p className="text-gray-600 dark:text-gray-300 italic">
                                "A fantastic app with great features! I love the 24/7 access and
                                secure storage options."
                            </p>
                            <h4 className="text-lg font-semibold mt-4 dark:text-white">
                                - Jane Smith
                            </h4>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section className="py-20 bg-gray-100 dark:bg-gray-800 animate__animated animate__fadeInUp">
                <div className="container mx-auto text-center px-4">
                    <h2 className="text-3xl font-bold mb-12 dark:text-white">
                        Get in Touch
                    </h2>
                    <form className="max-w-lg mx-auto">
                        <input
                            type="text"
                            placeholder="Your Name"
                            className="w-full px-4 py-2 mb-4 border border-gray-300 rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        />
                        <input
                            type="email"
                            placeholder="Your Email"
                            className="w-full px-4 py-2 mb-4 border border-gray-300 rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        />
                        <textarea
                            placeholder="Your Message"
                            rows={4}
                            className="w-full px-4 py-2 mb-4 border border-gray-300 rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        ></textarea>
                        <button
                            type="submit"
                            className="bg-blue-600 text-white px-6 py-3 rounded font-semibold hover:bg-blue-700 transition duration-300 w-full"
                        >
                            Send Message
                        </button>
                    </form>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
