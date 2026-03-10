import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const PACKAGES = [
    {
        id: '01',
        title: 'The Explorer',
        duration: '4 Hari 3 Malam',
        desc: 'Menjelajahi hutan tropis dan air terjun tersembunyi dengan pemandu lokal berpengalaman.',
        img: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=2070&auto=format&fit=crop',
    },
    {
        id: '02',
        title: 'Ocean Retreat',
        duration: '5 Hari 4 Malam',
        desc: 'Berenang bersama pari manta dan bersantai di resort apung eksklusif kami.',
        img: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?q=80&w=2070&auto=format&fit=crop',
    },
    {
        id: '03',
        title: 'Cultural Immersive',
        duration: '3 Hari 2 Malam',
        desc: 'Menyelami tradisi kuno, seni, dan kuliner otentik bersama penduduk lokal.',
        img: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=2071&auto=format&fit=crop',
    },
];

const Packages = () => {
    const targetRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    const x = useTransform(scrollYProgress, [0, 1], ["10%", "-65%"]);

    return (
        <section ref={targetRef} id="packages" className="relative h-[300vh] bg-deep-earth text-soft-parchment">
            <div className="sticky top-0 flex h-screen items-center overflow-hidden">

                <div className="absolute top-20 left-4 md:left-24 z-10 w-full max-w-md">
                    <h2 className="text-5xl md:text-7xl font-heading mb-4 text-white">Paket <br /><span className="italic text-sage-mist">Premium</span></h2>
                    <p className="text-lg text-white/70">Pilih ritme perjalanan yang sesuai dengan kebutuhan Anda. Scroll perlahan untuk menemukan perjalanan Anda berikutnya.</p>
                </div>

                <motion.div style={{ x }} className="flex gap-12 px-4 md:px-24 pt-40 md:pt-0">
                    {PACKAGES.map((pkg, idx) => (
                        <div
                            key={pkg.id}
                            className="relative w-[85vw] md:w-[600px] h-[60vh] md:h-[70vh] flex-shrink-0 rounded-3xl overflow-hidden group"
                        >
                            <img
                                src={pkg.img}
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 brightness-75"
                                alt={pkg.title}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-deep-earth via-transparent to-transparent opacity-80" />

                            <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end">
                                <div className="flex items-center gap-4 mb-4">
                                    <span className="text-sage-mist text-lg font-bold">{pkg.id}</span>
                                    <div className="h-[1px] w-12 bg-sage-mist/50" />
                                    <span className="text-white/80 text-sm uppercase tracking-widest">{pkg.duration}</span>
                                </div>
                                <h3 className="text-4xl md:text-5xl text-white font-heading mb-4">{pkg.title}</h3>
                                <p className="text-white/80 max-w-sm mb-8 leading-relaxed opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                                    {pkg.desc}
                                </p>
                                <button className="flex items-center gap-2 text-white font-medium hover:text-sage-mist transition-colors group-hover:translate-x-2 duration-300">
                                    Lihat Detail <ArrowRight size={20} />
                                </button>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Packages;
