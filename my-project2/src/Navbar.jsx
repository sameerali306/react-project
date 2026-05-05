import React, { useEffect, useState } from 'react'
import { Link, useLocation } from "react-router-dom";

function Navbar() {

    const [open, setOpen] = useState(false);
    const [scroll, setScroll] = useState(false);

    const location = useLocation();

    const toggleNavbar = () => {
        setOpen(!open);
    };

    const handleScroll = () => {
        if (window.scrollY > 100) {
            setScroll(true);
        } else {
            setScroll(false);
        }
    };

    const closeNavbar = () => {
        setOpen(false);
    };

    useEffect(() => {
        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const NavItem = [
        { id: 1, name: "Home", path: "/" },
        { id: 2, name: "About", path: "/about" },
        { id: 3, name: "Product", path: "/product" },
        { id: 4, name: "Contact", path: "/contact" },
    ];

    return (
        <>
            {/* Navbar */}
            <div
                id="navbar"
                className={`w-full h-[8ch] backdrop-blur-sm flex items-center justify-between md:px-16 sm:px-10 px-4 fixed top-0 transition-all duration-300 z-50 border-b ${
                    scroll ? 'bg-sky-50/30 border-neutral-200' : 'bg-transparent border-transparent'
                }`}
            >
                {/* Logo */}
                <Link
                    to="/"
                    className="text-lg font-semibold flex items-center gap-x-2 text-sky-700"
                >
                    <i className="fa fa-book text-2xl"></i>
                    <span>LearnHub</span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-6">
                    {NavItem.map((item) => (
                        <Link
                            key={item.id}
                            to={item.path}
                            onClick={closeNavbar}
                            className={`text-sm font-medium transition ${
                                location.pathname === item.path
                                    ? "text-sky-600"
                                    : "text-gray-700 hover:text-sky-600"
                            }`}
                        >
                            {item.name}
                        </Link>
                    ))}
                </div>

                {/* Mobile Toggle Button */}
                <button
                    onClick={toggleNavbar}
                    className="md:hidden text-2xl text-gray-700"
                >
                    ☰
                </button>
            </div>

            {/* Mobile Menu */}
            {open && (
                <div className="md:hidden fixed top-[8ch] left-0 w-full bg-white shadow-md flex flex-col items-center gap-4 py-4 z-40">
                    {NavItem.map((item) => (
                        <Link
                            key={item.id}
                            to={item.path}
                            onClick={closeNavbar}
                            className="text-gray-700 text-base font-medium hover:text-sky-600"
                        >
                            {item.name}
                        </Link>
                    ))}
                </div>
            )}

        </>
    );
}

export default Navbar;