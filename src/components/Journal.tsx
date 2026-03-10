import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const IMAGES = [
    'https://images.unsplash.com/photo-1542332213-31f87348057f?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1526485856375-9110812fbf35?q=80&w=2070&auto=format&fit=crop',
];

const Journal = () => {
    const containerRef = useRef<HTMLElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const sm = useTransform(scrollYProgress, [0, 1], [0, -100]);
    const md = useTransform(scrollYProgress, [0, 1], [0, -200]);
    const lg = useTransform(scrollYProgress, [0, 1], [0, -300]);

    return (
        <section ref={containerRef} id="journal" className="py-32 px-4 bg-soft-parchment text-deep-earth overflow-hidden relative">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16 relative z-10">
                    <p className="text-sage-mist font-medium tracking-widest uppercase mb-4">Jurnal Kami</p>
                    <h2 className="text-5xl md:text-7xl font-heading mb-6">Kisah dari <span className="italic">Jejak</span></h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start relative z-0">
                    <motion.div style={{ y: sm }} className="flex flex-col gap-8 mt-12">
                        <div className="group cursor-pointer">
                            <div className="overflow-hidden rounded-2xl mb-4 h-[300px]">
                                <img src={IMAGES[0]} alt="Journal 1" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                            </div>
                            <p className="text-sm text-deep-earth/60 mb-2">10 Okt 2025 • Oleh Sarah</p>
                            <h3 className="text-2xl font-heading group-hover:text-sage-mist transition-colors">Menemukan Ketenangan di Tepi Pantai Tersembunyi</h3>
                        </div>

                        <div className="group cursor-pointer">
                            <div className="overflow-hidden rounded-2xl mb-4 h-[400px]">
                                <img src={IMAGES[3]} alt="Journal 2" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                            </div>
                            <p className="text-sm text-deep-earth/60 mb-2">04 Okt 2025 • Oleh Budi</p>
                            <h3 className="text-2xl font-heading group-hover:text-sage-mist transition-colors">Panduan Lengkap Trekking di Pegunungan Timur</h3>
                        </div>
                    </motion.div>

                    <motion.div style={{ y: lg }} className="flex flex-col gap-8 md:-mt-8">
                        <div className="group cursor-pointer">
                            <div className="overflow-hidden rounded-2xl mb-4 h-[500px]">
                                <img src={IMAGES[1]} alt="Journal 3" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                            </div>
                            <p className="text-sm text-deep-earth/60 mb-2">28 Sep 2025 • Oleh Tim NusaStay</p>
                            <h3 className="text-3xl font-heading group-hover:text-sage-mist transition-colors">Kearifan Lokal dan Harmoni: Pelajaran dari Desa Tradisional</h3>
                        </div>
                    </motion.div>

                    <motion.div style={{ y: md }} className="flex flex-col gap-8 mt-4">
                        <div className="group cursor-pointer">
                            <div className="overflow-hidden rounded-2xl mb-4 h-[350px]">
                                <img src={IMAGES[2]} alt="Journal 4" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                            </div>
                            <p className="text-sm text-deep-earth/60 mb-2">15 Sep 2025 • Oleh Maya</p>
                            <h3 className="text-2xl font-heading group-hover:text-sage-mist transition-colors">Menyelami Terumbu Karang Terbaik di Timur Indonesia</h3>
                        </div>

                        <div className="p-10 bg-white rounded-2xl shadow-sm border border-deep-earth/5">
                            <h3 className="text-3xl font-heading mb-4 leading-relaxed">Punya Cerita Perjalanan Sendiri?</h3>
                            <p className="text-deep-earth/70 mb-8">Bagikan pengalamanmu bersama komunitas NusaStay dan inspirasi penjelajah lainnya.</p>
                            <button className="w-full py-4 px-6 rounded-full bg-deep-earth text-white font-medium hover:bg-sage-mist transition-colors">
                                Kirim Cerita
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Journal;
