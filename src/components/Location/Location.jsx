import React from 'react'

function Location() {
    return (
        <>
            <section className="py-12 bg-gray-100" id='location'>
                <div className="max-w-7xl mx-auto px-6">

                    <h2 className="text-3xl md:text-4xl font-bold mt-2 text-center mb-10">
                        Locate Us
                    </h2>

                    <div className="grid md:grid-cols-2 gap-8 items-center">

                        <div className="w-full h-80  bg-white rounded-xl overflow-hidden shadow-md p-8">
                            <h3 className="text-xl font-bold mb-4">
                                Mother’s Kitchen
                            </h3>

                            <p className="text-gray-700 mb-3">
                                📍 Main Market Nirvan Street, Kharar, India
                            </p>

                            <p className="text-gray-700 mb-3">
                                📞 +91 0000000000
                            </p>

                            <p className="text-gray-700">
                                ⏰ Open: 10:00 AM – 10:00 PM
                            </p>
                        </div>

                        <div className="w-full h-80 rounded-xl overflow-hidden shadow-md">
                            <iframe
                                title="Mother Kitchen Location"
                                className="w-full h-full border-0"
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4848.487951225326!2d76.61524186326955!3d30.763387289365138!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ffb007a1246b1%3A0x6cf4710772eb0886!2sMother&#39;s%20kitchen!5e0!3m2!1sen!2sus!4v1766759514530!5m2!1sen!2sus"
                            ></iframe>
                        </div>

                    </div>
                </div>
            </section>
        </>
    )
}

export default Location