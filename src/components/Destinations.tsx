import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const BENTOS = [
    {
        id: 1,
        title: 'Pulau Komodo',
        category: 'Adventure',
        img: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=2070&auto=format&fit=crop',
        span: 'md:col-span-2 md:row-span-2',
    },
    {
        id: 2,
        title: 'Raja Ampat',
        category: 'Diving',
        img: 'https://images.unsplash.com/photo-1516690553959-71a414d6b9b6?q=80&w=2070&auto=format&fit=crop',
        span: 'md:col-span-1 md:row-span-1',
    },
    {
        id: 3,
        title: 'Ubud, Bali',
        category: 'Relaxation',
        img: 'https://images.unsplash.com/photo-1560258018-c7db7645254e?q=80&w=2070&auto=format&fit=crop',
        span: 'md:col-span-1 md:row-span-2',
    },
    {
        id: 4,
        title: 'Bromo Tengger',
        category: 'Trekking',
        img: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?q=80&w=2071&auto=format&fit=crop',
        span: 'md:col-span-1 md:row-span-1',
    },
];

const Destinations = () => {
    return (
        <section id="destinations" className="py-32 px-4 bg-white text-deep-earth">
            <div className="max-w-7xl mx-auto w-full">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div className="max-w-2xl">
                        <h2 className="text-4xl md:text-6xl font-heading mb-4">Destinasi Pilihan</h2>
                        <p className="text-lg text-deep-earth/70">
                            Temukan tempat-tempat magis yang telah kami kurasi khusus untuk pengalaman menginap dan berwisata yang tiada duanya.
                        </p>
                    </div>
                    <button className="flex items-center gap-2 pb-1 border-b border-sage-mist text-sage-mist hover:text-deep-earth hover:border-deep-earth transition-colors">
                        Lihat Semua <ArrowUpRight size={18} />
                    </button>
                </div>

                {/* Bento Grid layout */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4" style={{ gridAutoRows: '300px' }}>
                    {BENTOS.map((item, idx) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6, delay: idx * 0.1 }}
                            className={`group relative rounded-3xl overflow-hidden cursor-pointer ${item.span}`}
                        >
                            <img
                                src={item.img}
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 brightness-90 saturate-50 group-hover:saturate-100"
                                alt={item.title}
                            />
                            {/* Glassmorphism Overlay */}
                            <div className="absolute inset-x-4 bottom-4 inset-y-auto bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-6 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                                <p className="text-white/80 text-sm font-medium mb-1 tracking-wider uppercase">{item.category}</p>
                                <h3 className="text-2xl text-white font-heading">{item.title}</h3>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Destinations;
