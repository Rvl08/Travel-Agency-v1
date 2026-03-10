import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > window.innerHeight * 0.8);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 flex items-center justify-between px-8 py-6 ${isScrolled
                ? 'bg-soft-parchment/90 backdrop-blur-md shadow-sm text-deep-earth'
                : 'bg-transparent text-white'
                }`}
        >
            <div className="text-2xl font-heading font-semibold tracking-wide">
                NusaStay<span className="text-sage-mist">.</span>
            </div>

            <div className="hidden md:flex gap-10 font-medium text-sm">
                {['Destinations', 'Packages', 'About', 'Journal'].map((item) => (
                    <a
                        key={item}
                        href={`#${item.toLowerCase()}`}
                        className={`relative group transition-opacity hover:opacity-70 ${isScrolled ? 'text-deep-earth' : 'text-white'}`}
                    >
                        {item}
                        <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-current transition-all duration-300 group-hover:w-full"></span>
                    </a>
                ))}
            </div>

            <button className={`px-6 py-2 rounded-full font-medium text-sm transition-all duration-300 ${isScrolled
                ? 'bg-deep-earth text-soft-parchment hover:bg-deep-earth/80'
                : 'bg-white text-deep-earth hover:bg-white/90'
                }`}>
                Book Now
            </button>
        </motion.nav>
    );
};

export default Navbar;
