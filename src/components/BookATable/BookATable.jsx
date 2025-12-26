import React from 'react'

function BookATable() {
    return (
        <>
            <section className="min-h-[70vh] flex items-center justify-center m-5 " id='book-table'>
                <div className=" p-8 rounded-lg w-full max-w-9xl text-black px-12 ">
                    <p className="uppercase tracking-widest text-sm text-red-700">RESERVATION</p>
                    <h2 className="text-3xl font-bold mt-2 mb-6 text-red-700">Book a Table</h2>

                    <form className="grid grid-cols-1 md:grid-cols-3 gap-6">

                        <input
                            type="text"
                            placeholder="Your Name"
                            className="w-full border border-gray-300 rounded-lg px-4 py-3
                            focus:outline-none focus:ring-2 focus:ring-red-500"
                        />

                        <input
                            type="email"
                            placeholder="Email"
                            className="w-full border border-gray-300 rounded-lg px-4 py-3
                            focus:outline-none focus:ring-2 focus:ring-red-500"
                        />

                        <input
                            type="tel"
                            placeholder="Your Phone"
                            className="w-full border border-gray-300 rounded-lg px-4 py-3
                            focus:outline-none focus:ring-2 focus:ring-red-500"
                        />

                        <input
                            type="date"
                            className="w-full border border-gray-300 rounded-lg px-4 py-3
                            focus:outline-none focus:ring-2 focus:ring-red-500"
                        />

                        <input
                            type="time"
                            className="w-full border border-gray-300 rounded-lg px-4 py-3
                            focus:outline-none focus:ring-2 focus:ring-red-500" placeholder='Time'
                        />

                        <input
                            type="number"
                            placeholder="No. of Guests"
                            className="w-full border border-gray-300 rounded-lg px-4 py-3
                            focus:outline-none focus:ring-2 focus:ring-red-500"
                        />

                        <textarea
                            rows="5"
                            placeholder="Message"
                            className="w-full border border-gray-300 rounded-lg px-4 py-3
                            focus:outline-none focus:ring-2 focus:ring-red-500
                            resize-none md:col-span-3"
                        ></textarea>


                        <button
                            type="submit"
                            className="md:col-span-3 bg-red-600 text-white px-6 py-3
                            rounded-lg hover:bg-red-700 transition"
                        >
                            Book Now
                        </button>

                    </form>


                </div>
            </section>
        </>
    )
}

export default BookATable