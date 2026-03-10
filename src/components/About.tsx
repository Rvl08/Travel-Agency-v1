import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const About = () => {
    const containerRef = useRef<HTMLElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
    const y2 = useTransform(scrollYProgress, [0, 1], [200, -200]);
    const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

    return (
        <section ref={containerRef} id="about" className="relative py-32 px-4 bg-soft-parchment text-deep-earth overflow-hidden min-h-screen flex items-center">
            {/* Background Texture/Noise could go here */}

            <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <motion.div style={{ y: y1, opacity }} className="flex flex-col gap-8">
                    <h2 className="text-5xl md:text-7xl font-heading leading-tight">
                        Lebih dari sekadar <br />
                        <span className="text-sage-mist italic">Perjalanan</span>
                    </h2>
                    <p className="text-lg md:text-xl font-light text-deep-earth/80 max-w-md">
                        Misi kami adalah menyelaraskan ritme harian Anda dengan ketenangan alam. Dari pendakian ringan di pelosok hingga pantai tersembunyi, NusaStay menghadirkan kurasi pengalaman yang tak terlupakan.
                    </p>
                    <div>
                        <button className="group relative overflow-hidden rounded-full bg-sage-mist px-8 py-4 text-white font-medium">
                            <span className="relative z-10">Mulai Eksplorasi</span>
                            <div className="absolute inset-0 bg-deep-earth transform scale-x-0 origin-left transition-transform duration-500 ease-out group-hover:scale-x-100 z-0" />
                        </button>
                    </div>
                </motion.div>

                <div className="relative h-[600px] w-full hidden md:block">
                    <motion.img
                        style={{ y: y2 }}
                        src="https://images.unsplash.com/photo-1542332213-31f87348057f?q=80&w=2070&auto=format&fit=crop"
                        alt="Nature Exploration"
                        className="absolute top-10 right-10 w-3/4 h-[400px] object-cover rounded-2xl shadow-2xl brightness-90 sepia-[.1]"
                    />
                    <motion.img
                        style={{ y: y1 }}
                        src="https://images.unsplash.com/photo-1499696010180-025ef6e1a8f9?q=80&w=2070&auto=format&fit=crop"
                        alt="Relaxing View"
                        className="absolute bottom-10 left-10 w-2/3 h-[300px] object-cover rounded-2xl shadow-xl hover:z-10 transition-all duration-500 hover:scale-105 brightness-90 sepia-[.1]"
                    />
                </div>
            </div>

            {/* Kinetic Typography Background */}
            <motion.div
                className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 w-full whitespace-nowrap opacity-5"
                animate={{ x: [0, -1000] }}
                transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            >
                <span className="text-[200px] font-heading font-bold px-4">RELAX EXPLORE DISCOVER RELAX EXPLORE DISCOVER</span>
            </motion.div>
        </section>
    );
};

export default About;
