import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
    return (
        <>
            <footer id="contact" className="bg-gray-900 text-white py-8">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                    
                    <div>
                        <h3 className="font-bold text-lg">
                            Mother’s Kitchen — Inspired by a Mother’s Love
                        </h3>
                        <p className="mt-2 text-sm text-gray-300">
                            Ghar jaisa swaad, pyar aur parampara ke saath – Mother’s Kitchen..
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold">Quick Links</h4>
                        <ul className="mt-2 text-sm text-gray-300 space-y-1">
                            <li>
                                <Link to="#menu" className="hover:text-white">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link to="#outlook" className="hover:text-white">
                                    Outlets
                                </Link>
                            </li>
                            <li>
                                <Link to="#book" className="hover:text-white">
                                    Book a Table
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold">Follow</h4>
                        <div className="mt-2 flex gap-2">
                            <Link to="#" className="px-2 py-1 border rounded text-sm text-gray-300">
                                Facebook
                            </Link>
                            <Link to="#" className="px-2 py-1 border rounded text-sm text-gray-300">
                                Instagram
                            </Link>
                        </div>
                    </div>

                </div>

                <div className="mt-8 text-center text-sm text-gray-400">
                    Copyright © 2025 Mother's kitchen — Template. Powered by You.
                </div>
            </footer>
        </>
    )
}

export default Footer
