import { dataNavbar } from "@/data/DataNavbar";
import { Button } from "../ui/button";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";

export function Header(): JSX.Element {
    const [isOpen, setIsOpen] = useState<boolean>(false)
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent backdrop-blur-md border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <div className="flex-shrink-0">
                        <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                            Sekolah Terpadu
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        {dataNavbar.map((item, index) => (
                            <a
                                key={index}
                                href={item.link}
                                className="text-gray-700 hover:accent transition-colors duration-200 font-medium relative group"
                            >
                                {item.title}
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
                            </a>
                        ))}
                        <Button className="bg-gradient-to-r from-primary to-accent hover:from-primary hover:to-accent text-white">
                            Masuk
                        </Button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-700 hover:accent transition-colors p-2"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu Dropdown */}
                <div
                    className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                        }`}
                >
                    <div className="px-2 pt-2 pb-4 space-y-1 bg-white/95 backdrop-blur-md rounded-b-lg">
                        {dataNavbar.map((item, index) => (
                            <Link
                                key={index}
                                href={item.link}
                                onClick={() => setIsOpen(false)}
                                className="block px-4 py-3 text-gray-700 hover:accent hover:bg-blue-50 rounded-lg transition-all duration-200 font-medium"
                            >
                                {item.title}
                            </Link>
                        ))}
                        <div className="px-4 pt-2">
                            <Button className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary hover:to-accent text-white">
                                Masuk
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    )
}