import React from "react";

function Contact() {
    return (
        <section
            id="contact"
            className="py-12 sm:py-16 bg-gray-100"
        >
            <div className="max-w-6xl mx-auto px-4 sm:px-6">

                {/* Heading */}
                <div className="text-center mb-10 sm:mb-12">
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
                        Contact Us
                    </h2>
                    <p className="text-gray-600 mt-2 text-sm sm:text-base">
                        We’d love to hear from you. Get in touch with us!
                    </p>
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 bg-white p-6 sm:p-8 rounded-xl shadow-lg">

                    {/* Contact Form */}
                    <form className="space-y-4 sm:space-y-5">
                        <div>
                            <label className="block text-gray-700 font-medium mb-1">
                                Your Name
                            </label>
                            <input
                                type="text"
                                placeholder="Enter your name"
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                            />
                        </div>

                        <div>
                            <label className="block text-gray-700 font-medium mb-1">
                                Email Address
                            </label>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                            />
                        </div>

                        <div>
                            <label className="block text-gray-700 font-medium mb-1">
                                Message
                            </label>
                            <textarea
                                rows="4"
                                placeholder="Write your message"
                                className="w-full border border-gray-300 rounded-lg px-4 py-3
                            focus:outline-none focus:ring-2 focus:ring-red-500
                            resize-none md:col-span-3"
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="w-full sm:w-auto bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition"
                        >
                            Send Message
                        </button>
                    </form>

                    {/* Contact Info */}
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">
                                Get in Touch
                            </h3>
                            <p className="text-gray-600 text-sm sm:text-base">
                                Feel free to contact us for any queries or support.
                            </p>
                        </div>

                        <div className="space-y-2 text-sm sm:text-base">
                            <p className="text-gray-700">
                                <strong>📍 Address:</strong> Khanpur Kharar Nirvana Street
                            </p>
                            <p className="text-gray-700">
                                <strong>📞 Phone:</strong> +91 00000 00000
                            </p>
                            <p className="text-gray-700">
                                <strong>✉️ Email:</strong> motherskitchen@example.com
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default Contact;
