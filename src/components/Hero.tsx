import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, Calendar, Users } from 'lucide-react';

const IMAGES = [
    'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=2070&auto=format&fit=crop', // Bali
    'https://images.unsplash.com/photo-1516690553959-71a414d6b9b6?q=80&w=2070&auto=format&fit=crop', // Beach
    'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=2071&auto=format&fit=crop', // Ocean
];

const Hero = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % IMAGES.length);
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="relative w-full h-screen overflow-hidden bg-deep-earth/20">
            {/* Background Slider */}
            <AnimatePresence mode="popLayout">
                <motion.img
                    key={currentIndex}
                    src={IMAGES[currentIndex]}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 2, ease: "easeInOut" }}
                    className="absolute inset-0 w-full h-full object-cover"
                    alt="NusaStay Destination"
                />
            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/50" />

            {/* Hero Content */}
            <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center text-white">
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="text-5xl md:text-7xl lg:text-8xl font-heading mb-6 max-w-5xl leading-tight"
                >
                    Temukan <span className="text-white italic">ritme alam</span> Anda bersama kami
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="text-lg md:text-xl font-light max-w-2xl mb-12 text-white/90"
                >
                    Eksplorasi kepulauan tropis dengan kenyamanan sejati. Perjalanan backpacker atau wisata keluarga, dirancang untuk jiwa yang mendamba ketenangan.
                </motion.p>

                {/* Minimal Search Form */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
                    className="bg-white/20 backdrop-blur-md p-2 rounded-full border border-white/30 flex items-center w-full max-w-4xl shadow-2xl hover:bg-white/30 transition-colors duration-300"
                >
                    <div className="flex-1 flex px-6 border-r border-white/30">
                        <MapPin className="text-white mr-3 min-w-5" />
                        <input
                            type="text"
                            placeholder="Ke mana tujuan Anda?"
                            className="bg-transparent border-none outline-none text-white placeholder:text-white/80 w-full font-medium"
                        />
                    </div>
                    <div className="hidden md:flex flex-1 px-6 border-r border-white/30">
                        <Calendar className="text-white mr-3 min-w-5" />
                        <input
                            type="text"
                            placeholder="Tanggal perjalanan"
                            className="bg-transparent border-none outline-none text-white placeholder:text-white/80 w-full font-medium"
                        />
                    </div>
                    <div className="hidden md:flex flex-1 px-6">
                        <Users className="text-white mr-3 min-w-5" />
                        <input
                            type="text"
                            placeholder="Tamu"
                            className="bg-transparent border-none outline-none text-white placeholder:text-white/80 w-full font-medium"
                        />
                    </div>
                    <button className="bg-sage-mist hover:bg-[#7a968a] text-white rounded-full p-4 md:px-8 transition-colors font-medium flex items-center gap-2">
                        <Search size={20} />
                        <span className="hidden md:block">Cari</span>
                    </button>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
