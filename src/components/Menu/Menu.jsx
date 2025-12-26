import React from 'react'
import images from '../../assets/image';
import { useState, useEffect } from 'react';
import AOS from "aos";
import "aos/dist/aos.css";

function Menu() {
    const menuItems = [
        {
            id: 1,
            name: "Paneer Butter Masala",
            price: 249,
            desc: "Rich creamy gravy with soft paneer cubes.",
            category: "main",
            image: images.paneerMasala,
        },
        {
            id: 2,
            name: "Veg Biryani",
            price: 199,
            desc: "Aromatic basmati rice with spices.",
            category: "main",
            image: images.vegBiryani,
        },
        {
            id: 3,
            name: "Dal Makhani",
            price: 179,
            desc: "Slow cooked black lentils with butter.",
            category: "main",
            image: images.dalMakhani,
        },
        {
            id: 4,
            name: "Tandoori Roti",
            price: 25,
            desc: "Freshly baked clay oven roti.",
            category: "starter",
            image: images.tandooriRoti,
        },
        {
            id: 5,
            name: "Cold Coffee",
            price: 249,
            desc: "Creamy, chilled cold coffee—perfectly refreshing.",
            category: "starter",
            image: images.coldCoffee,
        },
        {
            id: 6,
            name: "Cheese Burger",
            price: 249,
            desc: "Har bite mein cheesy love.",
            category: "special",
            image: images.burger,
        },
        {
            id: 7,
            name: "Masala Chai",
            price: 249,
            desc: "Traditional masala chai, freshly brewed",
            category: "starter",
            image: images.masalaChai,
        },
        {
            id: 8,
            name: "Fried Rice",
            price: 249,
            desc: "Perfectly stir-fried rice with fresh veggies",
            category: "main",
            image: images.friedRice,
        },
        {
            id: 9,
            name: "Veg Thali",
            price: 249,
            desc: "Ghar jaisa khana, ek thali mein.",
            category: "special",
            image: images.thali,
        },
    ];


    const [activeCategory, setActiveCategory] = useState("all");

    const filteredItems =
        activeCategory === "all"
            ? menuItems
            : menuItems.filter(item => item.category === activeCategory);

    useEffect(() => {
        AOS.init({
            once: true,
            easing: "ease-out-cubic",
        });
    }, []);

    useEffect(() => {
        AOS.refresh();
    }, [filteredItems]);


    return (
        <>
            {/* ================= MENU SECTION ================= */}
            <section className="bg-gray-100 py-20" id="menu">
                <div className="max-w-7xl mx-auto px-6">

                    <div className="text-center mb-14">
                        <span className="uppercase text-sm tracking-widest text-red-500">Menu</span>
                        <h2 className="text-3xl md:text-4xl font-bold mt-2">
                            Check Our Tasty Menu
                        </h2>
                    </div>

                    <div className="flex justify-center gap-6 mb-12 text-sm font-semibold">
                        <button
                            onClick={() => setActiveCategory("all")}
                            className={`duration-200 ${activeCategory === "all" ? "text-red-600 border-b-2 border-red-600" : "text-gray-700"
                                } hover:text-red-600`}
                        >
                            All
                        </button>

                        <button
                            onClick={() => setActiveCategory("starter")}
                            className={`duration-200 ${activeCategory === "starter" ? "text-red-600 border-b-2 border-red-600" : "text-gray-700"
                                } hover:text-red-600`}
                        >
                            Starters
                        </button>

                        <button
                            onClick={() => setActiveCategory("main")}
                            className={`duration-200 ${activeCategory === "main" ? "text-red-600 border-b-2 border-red-600" : "text-gray-700"
                                } hover:text-red-600`}
                        >
                            Main Course
                        </button>

                        <button
                            onClick={() => setActiveCategory("special")}
                            className={`duration-200 ${activeCategory === "special" ? "text-red-600 border-b-2 border-red-600" : "text-gray-700"
                                } hover:text-red-600`}
                        >
                            Special
                        </button>

                    </div>



                    <div
                        key={activeCategory}                 // forces re-animation on tab change
                        className="grid grid-cols-1 md:grid-cols-2 gap-10"
                    >
                        {filteredItems.map((item, index) => (
                            <div
                                key={item.id}
                                className="flex items-start gap-4"
                                data-aos="fade-up"          // 👈 fade up + right
                                data-aos-delay={index * 100}              // 👈 slow animation
                                data-aos-easing="ease-out"  // 👈 smooth motion
                            >
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-16 h-16 rounded-full object-cover border border-red-500"
                                />


                                <div className="flex-1">
                                    <div className="flex justify-between items-center">
                                        <h4 className="font-semibold">{item.name}</h4>
                                        <span className="text-red-500 font-bold">₹{item.price}</span>
                                    </div>
                                    <p className="text-sm text-red-400 mt-1">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>




                </div>

            </section>
        </>
    )
}

export default Menu