import React from 'react';
import { ArrowRight, Star, Users, BookOpen } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

export function BannerHomePage() {
    return (
        <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage: `radial-gradient(circle at 1px 1px, rgb(59, 130, 246) 1px, transparent 0)`,
                        backgroundSize: '40px 40px',
                    }}
                ></div>
            </div>

            {/* Content Container */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <div className="space-y-8 text-center lg:text-left">
                        {/* Badge */}
                        <div className="inline-flex items-center space-x-2 bg-blue-100 px-4 py-2 rounded-full">
                            <Star className="w-4 h-4 text-blue-600 fill-blue-600" />
                            <span className="text-sm font-semibold text-blue-600">
                                Dipercaya oleh 10.000+ Siswa
                            </span>
                        </div>

                        {/* Heading */}
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                            Membangun
                            <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                Generasi Pemimpin
                            </span>
                            Melalui Pendidikan
                        </h1>

                        {/* Description */}
                        <p className="text-lg text-gray-600 max-w-2xl">
                            Bergabunglah dengan komunitas belajar kami yang inspiratif, tempat
                            anak-anak menemukan potensi terbaiknya, membangun persahabatan,
                            serta mengembangkan keterampilan untuk masa depan.
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <Button className="group px-8 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-full transition-all duration-300 flex h-14 items-center justify-center space-x-2 shadow-lg hover:shadow-xl">
                                <span>Mulai Sekarang</span>
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                            <Button className="px-8 h-14 bg-white hover:bg-gray-50 text-gray-900 font-semibold rounded-full transition-all duration-300 border-2 border-gray-200 hover:border-gray-300 shadow-lg">
                                Pelajari Lebih Lanjut
                            </Button>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-4 pt-8">
                            <div className="text-center lg:text-left">
                                <div className="text-3xl font-bold text-gray-900">10K+</div>
                                <div className="text-sm text-gray-600">Siswa</div>
                            </div>
                            <div className="text-center lg:text-left">
                                <div className="text-3xl font-bold text-gray-900">500+</div>
                                <div className="text-sm text-gray-600">Guru</div>
                            </div>
                            <div className="text-center lg:text-left">
                                <div className="text-3xl font-bold text-gray-900">98%</div>
                                <div className="text-sm text-gray-600">Tingkat Keberhasilan</div>
                            </div>
                        </div>
                    </div>

                    {/* Right Content */}
                    <div className="relative">
                        {/* Decorative Elements */}
                        <div className="absolute -top-4 -right-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
                        <div className="absolute -bottom-8 -left-4 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>

                        {/* Image */}
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                            <Image
                                src="/children-school.jpg"
                                width={500}
                                height={500}
                                alt="Anak-anak sedang belajar di sekolah"
                                className="w-full h-auto object-cover"
                            />

                            {/* Overlay Card */}
                            <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-md rounded-2xl p-6 shadow-xl">
                                <div className="flex items-start space-x-4">
                                    <div className="flex-shrink-0">
                                        <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                                            <BookOpen className="w-6 h-6 text-white" />
                                        </div>
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-bold text-gray-900 mb-1">
                                            Pembelajaran Interaktif
                                        </h3>
                                        <p className="text-sm text-gray-600">
                                            Kurikulum menarik yang dirancang untuk pendidikan modern
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Floating Card */}
                        <div className="absolute -right-4 top-1/4 bg-white rounded-2xl p-4 shadow-xl animate-float">
                            <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                                    <Users className="w-5 h-5 text-green-600" />
                                </div>
                                <div>
                                    <div className="font-bold text-gray-900">2.500+</div>
                                    <div className="text-xs text-gray-600">Aktif Hari Ini</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex items-start justify-center p-2">
                    <div className="w-1 h-2 bg-gray-400 rounded-full"></div>
                </div>
            </div>

            <style jsx>{`
                @keyframes blob {
                    0%,
                    100% {
                        transform: translate(0, 0) scale(1);
                    }
                    33% {
                        transform: translate(30px, -50px) scale(1.1);
                    }
                    66% {
                        transform: translate(-20px, 20px) scale(0.9);
                    }
                }
                @keyframes float {
                    0%,
                    100% {
                        transform: translateY(0);
                    }
                    50% {
                        transform: translateY(-20px);
                    }
                }
                .animate-blob {
                    animation: blob 7s infinite;
                }
                .animation-delay-2000 {
                    animation-delay: 2s;
                }
                .animate-float {
                    animation: float 3s ease-in-out infinite;
                }
            `}</style>
        </section>
    );
}
