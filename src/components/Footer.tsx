import { Instagram, Twitter, Facebook } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-deep-earth text-soft-parchment pt-20 pb-10 px-4">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-soft-parchment/20 pb-12 mb-8">
                <div className="col-span-1 md:col-span-2">
                    <h2 className="text-3xl font-heading mb-6">NusaStay<span className="text-sage-mist">.</span></h2>
                    <p className="text-soft-parchment/70 max-w-sm mb-8 leading-relaxed">
                        Menghadirkan pengalaman menginap dan berwisata yang menyatu dengan alam, dirancang untuk jiwa yang mendamba ketenangan.
                    </p>
                    <div className="flex gap-4">
                        <a href="#" className="w-10 h-10 rounded-full bg-soft-parchment/10 flex items-center justify-center hover:bg-sage-mist transition-colors">
                            <Instagram size={20} />
                        </a>
                        <a href="#" className="w-10 h-10 rounded-full bg-soft-parchment/10 flex items-center justify-center hover:bg-sage-mist transition-colors">
                            <Twitter size={20} />
                        </a>
                        <a href="#" className="w-10 h-10 rounded-full bg-soft-parchment/10 flex items-center justify-center hover:bg-sage-mist transition-colors">
                            <Facebook size={20} />
                        </a>
                    </div>
                </div>

                <div>
                    <h4 className="font-heading text-xl mb-6">Navigasi</h4>
                    <ul className="space-y-4 text-soft-parchment/70">
                        <li><a href="#destinations" className="hover:text-sage-mist transition-colors">Destinasi</a></li>
                        <li><a href="#packages" className="hover:text-sage-mist transition-colors">Paket Wisata</a></li>
                        <li><a href="#about" className="hover:text-sage-mist transition-colors">Tentang Kami</a></li>
                        <li><a href="#journal" className="hover:text-sage-mist transition-colors">Jurnal Perjalanan</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-heading text-xl mb-6">Kontak & Legal</h4>
                    <ul className="space-y-4 text-soft-parchment/70">
                        <li>hello@nusastay.com</li>
                        <li>+62 812 3456 7890</li>
                        <li><a href="#" className="hover:text-sage-mist transition-colors">Kebijakan Privasi</a></li>
                        <li><a href="#" className="hover:text-sage-mist transition-colors">Syarat & Ketentuan</a></li>
                    </ul>
                </div>
            </div>

            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-sm text-soft-parchment/50">
                <p>&copy; {new Date().getFullYear()} NusaStay. All rights reserved.</p>
                <p className="mt-4 md:mt-0 flex gap-6">
                    <span>Dibuat dengan ❤️ untuk Penjelajah</span>
                </p>
            </div>
        </footer>
    );
};

export default Footer;
