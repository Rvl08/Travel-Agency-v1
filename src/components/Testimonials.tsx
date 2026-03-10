import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const Testimonials = () => {
    return (
        <section className="py-32 bg-white text-deep-earth overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 mb-20 text-center">
                <h2 className="text-4xl md:text-6xl font-heading mb-4">Kata <span className="italic text-sage-mist">Mereka</span></h2>
                <p className="text-lg text-deep-earth/70">Pengalaman nyata dari keluarga pengelana kami.</p>
            </div>

            <div className="relative flex whitespace-nowrap overflow-hidden">
                {/* Infinite Marquee */}
                <motion.div
                    animate={{ x: [0, -1000] }}
                    transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
                    className="flex gap-8 px-4"
                >
                    {/* Duplicated for infinite scroll effect */}
                    {[1, 2, 3, 4, 1, 2, 3, 4].map((item, idx) => (
                        <div key={idx} className="w-[400px] whitespace-normal bg-soft-parchment p-8 rounded-3xl flex flex-col justify-between shrink-0">
                            <div>
                                <div className="flex text-sage-mist mb-6">
                                    {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
                                </div>
                                <p className="text-xl font-heading leading-relaxed mb-8">
                                    "Sebuah perjalanan yang benar-benar mengubah cara saya melihat alam."
                                </p>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-deep-earth/10 rounded-full flex items-center justify-center font-bold text-deep-earth">
                                    A
                                </div>
                                <div>
                                    <h4 className="font-bold">Ayu Lestari</h4>
                                    <p className="text-sm text-deep-earth/60">Trekking Bromo, 2024</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Testimonials;
