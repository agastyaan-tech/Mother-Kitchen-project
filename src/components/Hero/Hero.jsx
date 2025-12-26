import React from "react";
import images from "../../assets/image";

function Hero() {

    const scrollToSection = (id) => {
        const section = document.getElementById(id);
        section?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <>
            {/* HERO */}
            <section id="hero" className="w-full h-[90vh] relative overflow-hidden">
                <img
                    src={images.background}
                    alt="Mother Kitchen"
                    className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <div className="text-center text-white px-4">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                            Welcome to Mother Kitchen
                        </h1>
                        <p className="text-base sm:text-lg md:text-xl mb-6">
                            Authentic Taste • Warm Ambience • Delicious Food
                        </p>

                        <button
                            onClick={() => scrollToSection("menu")}
                            className="px-8 py-3 bg-red-600 rounded-lg hover:bg-red-700 transition"
                        >
                            Explore Menu
                        </button>
                    </div>
                </div>
            </section>

            {/* QUICK ACTION CARDS */}
            <section className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">

                {/* Order Online */}
                <div className="bg-white p-6 rounded-lg shadow hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <h3 className="font-semibold text-lg">Order Online</h3>
                    <p className="mt-2 text-sm text-gray-600">
                        Get food delivered through popular platforms.
                    </p>
                    <div className="mt-4 flex gap-2">
                        <a href="#" className="px-4 py-2 border rounded">Zomato</a>
                        <a href="#" className="px-4 py-2 border rounded">Swiggy</a>
                    </div>
                </div>

                {/* Book A Table */}
                <div className="bg-white p-6 rounded-lg shadow hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <h3 className="font-semibold text-lg">Book A Table</h3>
                    <p className="mt-2 text-sm text-gray-600">
                        Reserve a table at your nearest outlet.
                    </p>
                    <div className="mt-4">
                        <button
                            onClick={() => scrollToSection("book-table")}
                            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                        >
                            Book Now
                        </button>
                    </div>
                </div>

                {/* Follow Us */}
                <div className="bg-white p-6 rounded-lg shadow hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <h3 className="font-semibold text-lg">Follow Us</h3>
                    <p className="mt-2 text-sm text-gray-600">
                        Latest drooling food and tamasha.
                    </p>
                    <div className="mt-4 flex gap-3">
                        <a href="#" className="px-3 py-2 border rounded">Facebook</a>
                        <a href="#" className="px-3 py-2 border rounded">Instagram</a>
                    </div>
                </div>

            </section>

            {/* TEXT SECTION */}
            <section className="bg-white py-12">
                <div className="max-w-7xl mx-auto px-6">
                    <h2 className="text-2xl font-extrabold">
                        Hun Order Kardeya!
                    </h2>
                    <p className="mt-5">
                        Explore our menu and order your favorite dishes with ease.
                    </p>
                </div>
            </section>
        </>
    );
}

export default Hero;
