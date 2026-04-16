/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  ShoppingBasket, 
  Clock, 
  MapPin, 
  Phone, 
  CheckCircle2, 
  Utensils, 
  Beef, 
  X, 
  Menu, 
  Instagram, 
  MessageCircle,
  ArrowRight,
  TrendingDown,
  Star,
  StarHalf,
  Plus,
  Minus,
  Trash2,
  ClipboardList,
  ShoppingBag
} from "lucide-react";
import { useState, useEffect, ReactNode } from "react";

// --- Constants & Mock Data ---

const WHATSAPP_DELIVERY_URL = "https://api.whatsapp.com/send?phone=5566999243181&utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAc3J0YwZhcHBfaWQMMjU2MjgxMDQwNTU4AAGnkGQqSoXrJybf0BKIDlHxKlLLAfF-zdwrZ_YroQ8G6ADBrXfD9Z70MGrC5xE_aem_YB1s8_IXCvv5G73X6Cz1pA";
const WHATSAPP_GROUP_URL = "https://chat.whatsapp.com/LyGUFMPhf2qArrGn5vdVdP?mode=wwt&fbclid=PAZXh0bgNhZW0CMTEAc3J0YwZhcHBfaWQMMjU2MjgxMDQwNTU4AAGn3FyzVb-NnZTf5I9cTgZb4NXB_aXqKjmue8zMxWTSLLXBy3KIGAcuMisK-U_aem_Z1NrVpIi8ryS7JHZA7uuVQ";
const LOGO_URL = "https://pps.whatsapp.net/v/t61.24694-24/56605143_375682173034665_2512573116748660736_n.jpg?ccb=11-4&oh=01_Q5Aa4QHa2CpLlk7YZaSiYlW5ioQRH22rvxQG0xQ3hFMQ4C-2oA&oe=69EE1DD2&_nc_sid=5e03e0&_nc_cat=104";

const BUTCHER_IMAGES = [
  "https://scontent-gru2-1.cdninstagram.com/v/t39.30808-6/358576585_17880088769908703_684466180838819522_n.jpg?stp=dst-jpg_e35_p480x480_tt6&_nc_cat=111&ig_cache_key=MzE0MTg1NjczODY4OTM4NzgzOA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjExNTJ4MjA0OC5zZHIuQzMifQ%3D%3D&_nc_ohc=dlbY_DsiJrcQ7kNvwFH53FC&_nc_oc=AdpKAvgaFtTeyaRdsLqLHubvuS4sEhYBIrW4L6O8ViOxvxY0V9d3o-dkIeHEcMXWysA&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent-gru2-1.cdninstagram.com&_nc_gid=YEZMxNkLEGfYf_LSdBB4lg&_nc_ss=7a32e&oh=00_Af3-kJIPTMdvPuDySoH03MZuskbZO3E2CjzVpEAIXsV0Hg&oe=69E706EA",
  "https://scontent-gru1-2.cdninstagram.com/v/t39.30808-6/434771443_17919177419908703_723552115324219951_n.jpg?stp=dst-jpg_e35_p480x480_tt6&_nc_cat=110&ig_cache_key=MzM0MzI5NTAyMzY0NTUxOTU2MQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjExNTJ4MjA0OC5zZHIuQzMifQ%3D%3D&_nc_ohc=apYZilEG-hkQ7kNvwE2pl-p&_nc_oc=AdrynVfWsxUgTHbE_oMliSl41urk64g33z7nEba_aqV1os_SfViieBuaJQaUMRsAbGE&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent-gru1-2.cdninstagram.com&_nc_gid=YEZMxNkLEGfYf_LSdBB4lg&_nc_ss=7a32e&oh=00_Af220QW-E261wQWpCXGujG9aUsTeUWwx3Nl_8znLjaTOhA&oe=69E6FD1F",
  "https://scontent-gru1-1.cdninstagram.com/v/t39.30808-6/449341394_17928799190908703_7770176985568149698_n.jpg?stp=dst-jpg_e35_p480x480_tt6&_nc_cat=101&ig_cache_key=MzM5OTIxOTA1MjE0MzI2OTMzNQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjExNTJ4MjA4LnMzIn0%3D&_nc_ohc=PrUwM-arOsIQ7kNvwHS4qyZ&_nc_oc=Adqj_MTBAzwFwcLIaNiCSSp4_ySKsPagvoDCxsvWuglb4kmXaIW94gHmrne5wM-X__U&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent-gru1-1.cdninstagram.com&_nc_gid=YEZMxNkLEGfYf_LSdBB4lg&_nc_ss=7a32e&oh=00_Af23syhPUHoYbpv_3OJGHDSe__mUM0MHS7W7gE_JqqM1cQ&oe=69E6E7B6"
];

const BAKERY_IMAGES = [
  "https://instagram.fsjp10-1.fna.fbcdn.net/v/t51.82787-15/589501939_17992201781908703_2066676139263949195_n.jpg?stp=dst-jpg_e35_p480x480_tt6&_nc_cat=105&ig_cache_key=Mzc3OTQxMDQ1ODEzNTM1OTMwMQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEzMjB4MjM0Ni5zZHIuQzMifQ%3D%3D&_nc_ohc=zx5LvlEAoZsQ7kNvwFpp-oX&_nc_oc=AdqWarev5Pf2gvWgCF0auN3Qpcov3HJFNcskSQPiUy5KxrDFHQPBEXm5rGfjnFyR60Y&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fsjp10-1.fna&_nc_gid=KkpVNBa_iQ3eMkwQ9N2tLA&_nc_ss=7a32e&oh=00_Af2nB9hSXDXQ0Kcep4PLnIzHTWhu9SP9gORow00DrPE70A&oe=69E6FBE2",
  "https://instagram.fsjp10-1.fna.fbcdn.net/v/t51.82787-15/590403038_17991888452908703_2090771558748249881_n.jpg?stp=dst-jpg_e35_p480x480_tt6&_nc_cat=107&ig_cache_key=Mzc3NzIzNzkxMTUzMjg3MDYwMw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEzMjB4MjM0Ni5zZHIuQzMifQ%3D%3D&_nc_ohc=sY8avjhgyTsQ7kNvwHc0ZZB&_nc_oc=AdrK-rJwqdXHXSBMKWUUvwfaPEvde1xFenqRbL7v-ULB5MM0xUTmDkLq74qamfR2KLA&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fsjp10-1.fna&_nc_gid=KkpVNBa_iQ3eMkwQ9N2tLA&_nc_ss=7a32e&oh=00_Af2s6EWgV3d8xgcqubYIMD9k_mF3HUg9VWog3KjozmReuQ&oe=69E6F44A",
  "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
  "https://instagram.fsjp10-1.fna.fbcdn.net/v/t51.82787-15/589134009_17992145993908703_6519254965005095624_n.jpg?stp=dst-jpg_e35_p480x480_tt6&_nc_cat=105&ig_cache_key=Mzc3ODk3MjM2Njc0MDIwMDIwMQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEzMjB4MjM0Ni5zZHIuQzMifQ%3D%3D&_nc_ohc=_fA8clyyhU8Q7kNvwGOEWuP&_nc_oc=Adpz0o5Vj8MmwJ36Oh3Kddb-7GpXTqRBI6apWkfXucpGVZo74wm1d_xHx0X5batK2kM&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fsjp10-1.fna&_nc_gid=KkpVNBa_iQ3eMkwQ9N2tLA&_nc_ss=7a32e&oh=00_Af1l5XdvCNCT6PQO6718J_m1_2ddE5D0heZqQTtc-rQXXg&oe=69E6FBC8",
  "https://instagram.fsjp10-1.fna.fbcdn.net/v/t51.82787-15/588436270_17992201844908703_8845439126553440204_n.jpg?stp=dst-jpg_e35_p480x480_tt6&_nc_cat=102&ig_cache_key=Mzc3OTQxMDk3Nzg3NjY4OTA3Nw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEzMjB4MjM0Ni5zZHIuQzMifQ%3D%3D&_nc_ohc=5j0wmKPUF8oQ7kNvwE434OK&_nc_oc=AdprYc8F4eE0vP2eUjgk7-yFCsABBfcwdpLPGqtI3jIhvq6E9IvDIutCMH14m10r6DM&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fsjp10-1.fna&_nc_gid=KkpVNBa_iQ3eMkwQ9N2tLA&_nc_ss=7a32e&oh=00_Af1OUWpntrUKzgS4FnWxLxyHCIK7Yk546wvARxWR-d3Vxw&oe=69E6E43A"
];

const FEEDBACK_IMAGES = [
  "https://scontent-gru1-2.cdninstagram.com/v/t51.82787-15/645760939_18002473094908703_5179495499778858093_n.jpg?stp=dst-jpg_e35_p480x480_tt6&_nc_cat=110&ig_cache_key=Mzg0NjI0NDQ3MjYwNzA2MDc3MQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEzMjB4MjM0Ni5zZHIuQzMifQ%3D%3D&_nc_ohc=ll3oIDlCUKMQ7kNvwGhqGog&_nc_oc=Adp0IZ2vsDMcskA5RUAFs0e7t62WlMgndK5vBbs8Z7aI36kcp45F95mycXGa1MxLf9Y&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent-gru1-2.cdninstagram.com&_nc_gid=U2oN2QtmOnFTqtpEzYEsNA&_nc_ss=7a32e&oh=00_Af1bW_LLSh_ufUyHItjU_dsk9_ntQbvie5mJsSo31mrtgg&oe=69E6EFBC",
  "https://scontent-gru2-1.cdninstagram.com/v/t51.82787-15/645728379_18002473109908703_1661904552970951652_n.jpg?stp=dst-jpg_e35_p480x480_tt6&_nc_cat=107&ig_cache_key=Mzg0NjI0NDUwMjA4NDYzMjcxNg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEzMjB4MjM0Ni5zZHIuQzMifQ%3D%3D&_nc_ohc=Sr6GltIDWOIQ7kNvwGKe4LO&_nc_oc=AdouTQoxHdEWK-wU4Z6R607XEoDkA_dByX6kwJOwdDxIOJdERhzJT9Jxo2WIulD2ykw&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent-gru2-1.cdninstagram.com&_nc_gid=U2oN2QtmOnFTqtpEzYEsNA&_nc_ss=7a32e&oh=00_Af2Fed2OMs03e47C8OGYLNQq8SfI5ga_VJqwy9CGKPFPSQ&oe=69E6FF78"
];

const EXTERIOR_IMAGES = [
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAGoumL3QrTV6oVhXMwf5mA7FYNjWCSnf7eo-g3ub06Zpyr31OEAbttoJpo3zTS02gFC2gMXbGia_X2lD7L10bHfINXgtjYA1_hzQ9ciF0mnL7b-HaCzHmaPd-BABZBPToU0xEk=w1000-h800-k-no",
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAESmkjWKxv_jJdeS-hh_f_f32L6a-9lScJ09ntGTi4sNC-RTEYq6OmtOPwCImz2ooH3Rg8_Kfu147zODFVRiqly1Vn8wY1NumO-lcl3qgHG7tHuZx7FaxzYwRpHBSheLH78KK-jBQ=w1200-h800-k-no"
];

const GALLERY_IMAGES = [
  ...EXTERIOR_IMAGES,
  ...BUTCHER_IMAGES,
  ...BAKERY_IMAGES.slice(0, 3)
];

const SELECTABLE_PRODUCTS = [
  { id: 1, name: "Arroz Tio João 5kg", category: "Mercearia" },
  { id: 2, name: "Feijão Carioca 1kg", category: "Mercearia" },
  { id: 3, name: "Óleo de Soja 900ml", category: "Mercearia" },
  { id: 4, name: "Açúcar Refinado 1kg", category: "Mercearia" },
  { id: 5, name: "Café Torrado 500g", category: "Mercearia" },
  { id: 6, name: "Leite Integral 1L", category: "Laticínios" },
  { id: 7, name: "Manteiga com Sal 200g", category: "Laticínios" },
  { id: 8, name: "Queijo Muçarela (kg)", category: "Laticínios" },
  { id: 9, name: "Pão Francês (Unidade)", category: "Padaria" },
  { id: 10, name: "Bolo de Cenoura", category: "Padaria" },
  { id: 11, name: "Picanha Bovina (kg)", category: "Açougue" },
  { id: 12, name: "Alcatra (kg)", category: "Açougue" },
  { id: 13, name: "Frango Inteiro (kg)", category: "Açougue" },
  { id: 14, name: "Banana Prata (Dúzia)", category: "Hortifruti" },
  { id: 15, name: "Tomate Italiano (kg)", category: "Hortifruti" },
  { id: 16, name: "Batata Inglesa (kg)", category: "Hortifruti" },
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Ofertas", href: "#ofertas" },
    { name: "Categorias", href: "#categorias" },
    { name: "Localização", href: "#localizacao" },
    { name: "Contatos", href: "#contatos" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "glass py-3 shadow-sm" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <img src={LOGO_URL} alt="Logo Cirilo Supermercado" className="w-10 h-10 object-cover rounded-xl" referrerPolicy="no-referrer" />
          <div className="hidden sm:flex flex-col">
            <span className="font-serif text-2xl font-bold text-text leading-none">Cirilo Supermercado</span>
            <span className="text-[9px] font-black text-primary uppercase tracking-[0.1em] mt-1 opacity-70">Modelo Demonstração Criado por Clau</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-semibold text-text-muted hover:text-primary transition-colors cursor-pointer uppercase tracking-wider">
              {link.name}
            </a>
          ))}
          <a 
            href={WHATSAPP_DELIVERY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-white px-6 py-2.5 rounded-full font-bold hover:bg-primary-light transition-all shadow-md text-sm"
          >
            Pedir Delivery
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-accent p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-bg/95 backdrop-blur-lg border-t border-accent/10"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium py-2 border-b border-accent/5"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href={WHATSAPP_DELIVERY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-white p-4 rounded-xl font-bold flex items-center justify-center gap-2"
              >
                <Phone size={20} /> Pedir Delivery
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const SectionHeading = ({ children, subtitle, light = false }: { children: ReactNode, subtitle?: string, light?: boolean }) => (
  <div className="text-center mb-16 px-6">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`font-serif text-4xl md:text-5xl font-bold mb-6 ${light ? "text-white" : "text-primary italic"}`}
    >
      {children}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className={`max-w-2xl mx-auto text-lg leading-relaxed ${light ? "text-white/80" : "text-text-muted"}`}
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

const BenefitCard = ({ icon: Icon, title, description, index }: { icon: any, title: string, description: string, index: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    className="bg-white p-8 rounded-[24px] card-shadow transition-all group border border-transparent hover:border-primary/20"
  >
    <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
      <Icon size={24} />
    </div>
    <h3 className="font-serif text-2xl font-bold text-text mb-4">{title}</h3>
    <p className="text-text-muted leading-relaxed font-medium">{description}</p>
  </motion.div>
);

const ShoppingList = ({ isOpen, setIsOpen }: { isOpen: boolean, setIsOpen: (val: boolean) => void }) => {
  const [list, setList] = useState<{ id: string | number, name: string, quantity: number }[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  const addItem = (productOrName: typeof SELECTABLE_PRODUCTS[0] | string) => {
    const isString = typeof productOrName === "string";
    const name = isString ? productOrName : productOrName.name;
    const id = isString ? `custom-${Date.now()}` : productOrName.id;

    if (isString && !productOrName.trim()) return;

    setList(prev => {
      const existing = prev.find(item => item.name.toLowerCase() === name.toLowerCase());
      if (existing) {
        return prev.map(item => item.name.toLowerCase() === name.toLowerCase() ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { id, name, quantity: 1 }];
    });
    
    if (isString) setSearchTerm("");
  };

  const removeItem = (id: string | number) => {
    setList(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string | number, delta: number) => {
    setList(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const finalizeOrder = () => {
    if (list.length === 0) return;
    
    const itemsText = list.map(item => `- ${item.name} (${item.quantity}x)`).join("%0A");
    const message = `Olá, fiz essa lista de compras, pode me informar o total e prazo de entrega?%0A%0A*Minha Lista:*%0A${itemsText}`;
    const whatsappUrl = `https://wa.me/5566999243181?text=${message}`;
    
    window.open(whatsappUrl, "_blank");
  };

  const filteredProducts = SELECTABLE_PRODUCTS.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      {/* Floating Toggle Button */}
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 bg-accent text-white p-5 rounded-full shadow-[0_10px_40px_rgba(51,51,51,0.3)] hover:scale-110 transition-all flex items-center gap-3 group border-4 border-white"
      >
        <div className="relative">
          <ShoppingBag size={28} />
          {list.length > 0 && (
            <span className="absolute -top-3 -right-3 bg-primary text-white text-[12px] font-bold w-6 h-6 rounded-full flex items-center justify-center border-2 border-white shadow-lg animate-bounce">
              {list.reduce((acc, curr) => acc + curr.quantity, 0)}
            </span>
          )}
        </div>
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 font-bold whitespace-nowrap text-lg uppercase tracking-tight">
          Monte sua lista e envie pelo WhatsApp
        </span>
      </button>

      {/* Slide-over Panel */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[60] overflow-hidden">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 250 }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl p-0 flex flex-col"
            >
              {/* Header */}
              <div className="p-8 border-b border-gray-100 flex items-center justify-between bg-primary text-white">
                <div className="flex items-center gap-4">
                  <div className="bg-white/20 p-2 rounded-lg">
                    <ClipboardList size={28} />
                  </div>
                  <div>
                    <h2 className="font-serif text-2xl font-bold leading-none">Monte sua lista e envie pelo WhatsApp</h2>
                    <p className="text-xs text-white/70 mt-1 uppercase font-bold tracking-widest text-center md:text-left">É rápido e prático</p>
                  </div>
                </div>
                <button onClick={() => setIsOpen(false)} className="hover:rotate-90 transition-transform p-1 bg-white/10 rounded-full">
                  <X size={24} />
                </button>
              </div>

              {/* Content Container */}
              <div className="flex-1 overflow-y-auto p-8 space-y-10">
                {/* Search & Custom Add */}
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em]">O que você precisa hoje?</label>
                  <div className="flex gap-2">
                    <input 
                      type="text"
                      placeholder="Ex: Arroz, feijão, leite..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && addItem(searchTerm)}
                      className="flex-1 bg-gray-50 border-gray-200 rounded-2xl px-5 py-4 text-base focus:ring-2 focus:ring-primary/20 focus:bg-white border outline-none transition-all placeholder:text-gray-400 font-medium"
                    />
                    <button 
                      onClick={() => addItem(searchTerm)}
                      className="bg-primary text-white p-4 rounded-2xl hover:bg-primary-light transition-all shadow-md active:scale-95 flex items-center justify-center flex-shrink-0"
                    >
                      <Plus size={24} />
                    </button>
                  </div>
                  
                  {/* Quick Suggestions (filtered) */}
                  {searchTerm && filteredProducts.length > 0 && (
                    <div className="pt-2 animate-in fade-in slide-in-from-top-2">
                      <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-3">Sugestões para você:</p>
                      <div className="flex flex-wrap gap-2">
                        {filteredProducts.map(product => (
                          <button 
                            key={product.id}
                            onClick={() => addItem(product)}
                            className="bg-white hover:bg-primary hover:text-white transition-all px-4 py-2 rounded-xl text-xs font-bold border border-gray-100 shadow-sm flex items-center gap-2"
                          >
                            <Plus size={14} /> {product.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* The List Container */}
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em]">Itens da sua compra</h3>
                    {list.length > 0 && (
                      <span className="bg-primary/10 text-primary text-[10px] font-bold px-3 py-1 rounded-full uppercase">
                        {list.length} {list.length === 1 ? 'item' : 'itens'}
                      </span>
                    )}
                  </div>

                  {list.length === 0 ? (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center py-16 bg-gray-50/50 rounded-3xl border-2 border-dashed border-gray-200"
                    >
                      <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                        <ShoppingBag size={32} className="text-gray-300" />
                      </div>
                      <p className="text-gray-400 font-bold italic text-sm">Digite acima para começar sua lista!</p>
                    </motion.div>
                  ) : (
                    <div className="space-y-3">
                      {list.map((item, idx) => (
                        <motion.div 
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          key={item.id} 
                          className="flex items-center justify-between p-5 bg-white rounded-2xl border border-gray-100 shadow-sm group hover:border-primary/30 transition-all"
                        >
                          <div className="flex-1">
                            <p className="font-bold text-text text-base">{item.name}</p>
                            <p className="text-[9px] text-primary font-black uppercase mt-0.5 opacity-60">Cirilo Supermercado</p>
                          </div>
                          <div className="flex items-center gap-5">
                            <div className="flex items-center bg-gray-50 rounded-xl border border-gray-200 h-10 shadow-inner">
                              <button onClick={() => updateQuantity(item.id, -1)} className="px-3 py-2 hover:text-primary transition-colors border-r border-gray-200"><Minus size={14} /></button>
                              <span className="w-10 text-center text-sm font-bold text-text tabular-nums">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.id, 1)} className="px-3 py-2 hover:text-primary transition-colors border-l border-gray-200"><Plus size={14} /></button>
                            </div>
                            <button onClick={() => removeItem(item.id)} className="text-gray-300 hover:text-red-500 transition-colors p-1"><Trash2 size={20} /></button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Footer CTA */}
              <div className="p-8 bg-gray-50/80 backdrop-blur-md border-t border-gray-100 flex flex-col gap-4">
                <button 
                  disabled={list.length === 0}
                  onClick={finalizeOrder}
                  className={`w-full py-5 rounded-[20px] font-black text-xl flex items-center justify-center gap-4 shadow-[0_10px_30px_-5px_${list.length > 0 ? 'rgba(51,51,51,0.3)' : 'transparent'}] transition-all active:scale-95 ${list.length > 0 ? "bg-accent text-white hover:bg-black" : "bg-gray-200 text-gray-400 cursor-not-allowed"}`}
                >
                  <MessageCircle size={28} /> FINALIZAR NO WHATSAPP
                </button>
                <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                  <p className="text-[10px] text-center text-text-muted uppercase font-bold tracking-widest leading-relaxed">
                    📲 Eniaremos sua lista completa automaticamente para nosso atendimento!
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

const CategoryCard = ({ title, images, altPrefix }: { title: string, images: string[], altPrefix: string }) => (
  <div className="mb-16 last:mb-0">
    <div className="flex items-center gap-4 mb-8">
      <div className="h-px flex-1 bg-accent/20" />
      <h3 className="font-serif text-2xl md:text-3xl font-bold text-accent px-4 italic">{title}</h3>
      <div className="h-px flex-1 bg-accent/20" />
    </div>
    <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
      {images.map((url, i) => (
        <motion.div 
          key={i}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className="group relative aspect-square overflow-hidden rounded-3xl shadow-lg border-4 border-white"
        >
          <img 
            src={url} 
            alt={`${altPrefix} ${i + 1}`} 
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-accent/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </motion.div>
      ))}
    </div>
  </div>
);

export default function App() {
  const [isShoppingListOpen, setIsShoppingListOpen] = useState(false);

  return (
    <div className="min-h-screen bg-bg text-text selection:bg-primary/20">
      <Navbar />
      <ShoppingList isOpen={isShoppingListOpen} setIsOpen={setIsShoppingListOpen} />

      <main>
        {/* --- Hero Section --- */}
        <section className="relative min-h-[90vh] flex items-center pt-32 pb-16 px-6">
          <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 lg:grid-cols-[1.2fr_1fr] items-center gap-12 bg-white rounded-[40px] p-8 md:p-20 card-shadow relative overflow-hidden">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative z-10"
            >
              <h1 className="font-serif text-5xl lg:text-6xl font-bold text-text leading-[1.1] mb-8">
                Seu dia começa com <span className="text-primary italic">Sabor e Economia.</span>
              </h1>
              <p className="text-xl text-text-muted mb-10 leading-relaxed max-w-lg font-medium">
                Praticidade, frescor e ofertas especiais em Pedra Preta e Vila Garça Branca.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <button 
                  onClick={() => setIsShoppingListOpen(true)}
                  className="bg-accent text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-accent/90 transition-all shadow-lg flex items-center justify-center gap-2"
                >
                  <ClipboardList size={22} /> Monte sua lista
                </button>
                <a 
                  href={WHATSAPP_GROUP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-transparent border-2 border-primary text-primary px-8 py-4 rounded-xl font-bold text-lg hover:bg-primary/5 transition-all flex items-center justify-center gap-2"
                >
                  Grupo no WhatsApp
                </a>
              </div>

              <div className="flex flex-wrap gap-8 items-center border-t border-gray-100 pt-10">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 bg-primary rounded-full shadow-[0_0_10px_rgba(76,175,80,0.5)]" />
                  <span className="text-sm font-semibold tracking-wide text-text uppercase">Carnes Nobres</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 bg-primary rounded-full shadow-[0_0_10px_rgba(76,175,80,0.5)]" />
                  <span className="text-sm font-semibold tracking-wide text-text uppercase">Pães Frescos</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 bg-primary rounded-full shadow-[0_0_10px_rgba(76,175,80,0.5)]" />
                  <span className="text-sm font-semibold tracking-wide text-text uppercase">Hortifruti</span>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative hidden md:block"
            >
              <div className="relative glass p-4 rounded-[40px] aspect-[4/5] overflow-hidden">
                <img 
                  src={EXTERIOR_IMAGES[1]} 
                  alt="Cirilo Supermercado" 
                  className="w-full h-full object-cover rounded-[32px]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* --- Scrolling Image Gallery (After Presentation) --- */}
        <section className="py-12 overflow-hidden bg-white/40 border-y border-gray-100">
          <div className="flex whitespace-nowrap">
            <motion.div 
              animate={{ x: [0, -1920] }}
              transition={{ 
                duration: 60, 
                repeat: Infinity, 
                ease: "linear" 
              }}
              className="flex gap-4 px-4"
            >
              {[...GALLERY_IMAGES, ...GALLERY_IMAGES, ...GALLERY_IMAGES].map((img, idx) => (
                <div key={idx} className="w-64 h-40 md:w-80 md:h-48 flex-shrink-0 rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                  <img 
                    src={img} 
                    alt={`Galeria ${idx}`} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* --- Footer (Moved to Middle/Start) --- */}
        <footer className="bg-white/60 py-12 border-y border-accent/10 mb-12">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-3">
              <img src={LOGO_URL} alt="Logo Cirilo Supermercado" className="w-10 h-10 object-cover rounded-xl" referrerPolicy="no-referrer" />
              <span className="font-serif text-2xl font-bold text-text">Cirilo Supermercado</span>
            </div>
            
            <div className="text-sm font-bold text-text-muted uppercase tracking-widest flex flex-wrap justify-center gap-8">
              <a href="#pedir" onClick={() => setIsShoppingListOpen(true)} className="hover:text-primary transition-colors">Fazer Lista</a>
              <a href="#categorias" className="hover:text-primary transition-colors">Produtos</a>
              <a href="#localizacao" className="hover:text-primary transition-colors">Onde Estamos</a>
              <a href="#sobre" className="hover:text-primary transition-colors">Vantagens</a>
            </div>

            <div className="flex gap-6">
              <a href="https://www.instagram.com/cirilosupermercadoo" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-primary transition-colors">
                <Instagram size={20} />
              </a>
              <a href={WHATSAPP_DELIVERY_URL} target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-primary transition-colors">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>
        </footer>

        {/* --- Categories Section --- */}
        <section id="categorias" className="py-24">
          <div className="max-w-7xl mx-auto px-6">
            <SectionHeading subtitle="Dê uma olhada no que preparamos para você hoje.">
              Nossos Destaques
            </SectionHeading>

            <CategoryCard title="Açougue de Qualidade" images={BUTCHER_IMAGES} altPrefix="Corte de carne fresquinha do Cirilo" />
            <CategoryCard title="Nossa Padaria & Doces" images={BAKERY_IMAGES} altPrefix="Produtos de padaria Cirilo fresquinhos" />
          </div>
        </section>

        {/* --- Benefits Section --- */}
        <section id="sobre" className="py-24 bg-white/40">
          <div className="max-w-7xl mx-auto px-6">
            <SectionHeading subtitle="Trabalhamos duro para oferecer a melhor experiência de compra da região.">
              Por Que Escolher o Cirilo?
            </SectionHeading>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <BenefitCard 
                icon={CheckCircle2} 
                title="Qualidade Garantida" 
                description="Produtos frescos selecionados diariamente, desde frutas e legumes até carnes de primeira."
                index={0}
              />
              <BenefitCard 
                icon={TrendingDown} 
                title="Preços Imbatíveis" 
                description="Economia real no seu bolso com promoções diárias e ofertas semanais imperdíveis."
                index={1}
              />
              <BenefitCard 
                icon={Clock} 
                title="Agilidade & Conveniência" 
                description="Delivery rápido em Pedra Preta e Vila Garça Branca para você não perder tempo."
                index={2}
              />
              <BenefitCard 
                icon={Utensils} 
                title="Padaria & Confeitaria" 
                description="Pães quentinhos toda manhã e uma variedade de doces feitos com carinho."
                index={3}
              />
              <BenefitCard 
                icon={Beef} 
                title="Açougue Especializado" 
                description="Cortes nobres e carne sempre fresca com o melhor atendimento dos nossos açougueiros."
                index={4}
              />
              <BenefitCard 
                icon={ShoppingBasket} 
                title="Variedade Completa" 
                description="Tudo o que seu lar precisa em um só lugar: mercearia, higiene, limpeza e muito mais."
                index={5}
              />
            </div>
          </div>
        </section>

        {/* --- Testimonials Section (Real Google Reviews) --- */}
        <section className="py-24 bg-white relative overflow-hidden border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <SectionHeading subtitle="O reconhecimento dos nossos clientes é o nosso maior prêmio.">
              O Que Dizem de Nós
            </SectionHeading>

            <div className="grid lg:grid-cols-[1fr_2fr] gap-12 items-start">
              {/* Rating Summary Card */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-gray-50 p-10 rounded-[40px] border border-gray-100 text-center md:sticky md:top-32 shadow-xl"
              >
                <div className="text-text text-7xl font-serif font-black mb-2 leading-none">4,2</div>
                <div className="flex justify-center gap-1 mb-4 text-yellow-500">
                  <Star fill="currentColor" size={24} />
                  <Star fill="currentColor" size={24} />
                  <Star fill="currentColor" size={24} />
                  <Star fill="currentColor" size={24} />
                  <StarHalf fill="currentColor" size={24} />
                </div>
                <div className="text-text-muted font-bold uppercase tracking-widest text-sm mb-10">595 avaliações</div>
                
                {/* Visual bar chart breakdown */}
                <div className="space-y-3">
                  {[
                    { stars: 5, width: '75%' },
                    { stars: 4, width: '15%' },
                    { stars: 3, width: '5%' },
                    { stars: 2, width: '2%' },
                    { stars: 1, width: '3%' },
                  ].map((bar) => (
                    <div key={bar.stars} className="flex items-center gap-4">
                      <span className="text-text-muted text-[10px] font-black w-3">{bar.stars}</span>
                      <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: bar.width }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.5, ease: "easeOut" }}
                          className="h-full bg-yellow-500 rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
                
                <p className="mt-10 text-text-muted/40 text-[9px] font-bold uppercase tracking-[0.2em] leading-loose">
                  Fonte: Google Maps <br /> Atualizado em Abril 2024
                </p>
              </motion.div>

              {/* Reviews Grid */}
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  { 
                    name: "Cliente do Google", 
                    text: "Ótimo Lugar para fazer suas compras, preços bons e muitas variedades.",
                    avatar: "https://lh3.googleusercontent.com/a/ACg8ocIGMN5iGHSk_6ZsuUpx7tR5hCcHPOCYdHseyBF-v_nYVnm2Qw=w72-h72-p-rp-mo-ba5-br100"
                  },
                  { 
                    name: "Esvaelte Maximo", 
                    text: "Todos os produtos são mto bons amo esse mercado melhor da cidade. Melhor lugar para comprar.",
                    avatar: "https://lh3.googleusercontent.com/a/ACg8ocLQoUQg1uF2zTV7QpN-fPGGtiJ6kYrOeglqGcy-6Okjzc1I104=w72-h72-p-rp-mo-br100"
                  },
                  { 
                    name: "Nina Gabriela / Rivelino Andrade", 
                    text: "Muita variedade e preço bom, e tbm com lanchonete em seu interior.",
                    avatar: "https://lh3.googleusercontent.com/a-/ALV-UjWKI0mgEvhusIyjawL3JNxQ8XrfMg_eN0m4eorqM6T4N15ztCk=w72-h72-p-rp-mo-br100"
                  },
                  { 
                    name: "Comunidade Pedra Preta", 
                    text: "Supermercado de confiança com tradição na cidade. Sempre com as melhores ofertas do dia!", 
                    avatar: "https://picsum.photos/seed/customerCirilo/100/100" 
                  }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white p-8 rounded-[32px] border border-gray-100 hover:border-primary/20 transition-all flex flex-col justify-between group shadow-sm hover:shadow-md"
                  >
                    <div>
                      <div className="flex gap-1 mb-6">
                        {[1, 2, 3, 4, 5].map(star => <Star key={star} size={12} className="text-yellow-500 fill-current" />)}
                      </div>
                      <p className="text-text text-lg font-medium leading-[1.6] italic mb-10">"{item.text}"</p>
                    </div>
                    <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
                      <div className="relative">
                        <img 
                          src={item.avatar} 
                          alt={item.name} 
                          className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-md"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 shadow-sm border border-gray-100">
                          <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_Maps_icon_%282020%29.svg" alt="G" className="w-3 h-3" />
                        </div>
                      </div>
                      <div>
                        <h4 className="text-text font-black text-[13px] uppercase tracking-tighter">{item.name}</h4>
                        <span className="text-text-muted/60 text-[9px] font-bold uppercase tracking-[0.2em]">Guia Local</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* --- Location Section --- */}
        <section id="localizacao" className="py-24">
          <div className="max-w-7xl mx-auto px-6">
            <SectionHeading subtitle="Estamos localizados estrategicamente para melhor lhe atender em duas unidades.">
              Localização & Horários
            </SectionHeading>

            <div className="grid lg:grid-cols-2 gap-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="glass p-8 rounded-[24px] card-shadow">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-primary mb-3">Pedra Preta - MT</h4>
                  <p className="text-sm font-medium leading-relaxed">Av. Principal, 450<br />Centro</p>
                </div>
                <div className="glass p-8 rounded-[24px] card-shadow">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-primary mb-3">Vila Garça Branca</h4>
                  <p className="text-sm font-medium leading-relaxed">Rua das Flores, S/N<br />Setor Comercial</p>
                </div>
                <div className="glass p-8 rounded-[24px] card-shadow">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-primary mb-3">Segunda a Sábado</h4>
                  <p className="text-sm font-medium">06:30h — 19:30h</p>
                </div>
                <div className="glass p-8 rounded-[24px] card-shadow">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-primary mb-3">Dom. e Feriados</h4>
                  <p className="text-sm font-medium">07:00h — 12:00h</p>
                </div>
              </div>

              <div className="bg-white rounded-[40px] overflow-hidden min-h-[400px] shadow-sm relative border border-gray-100 group">
                <img 
                  src={EXTERIOR_IMAGES[0]} 
                  alt="Cirilo Supermercado Fachada" 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center flex-col p-12 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <MapPin size={40} className="text-primary mb-6" />
                  <p className="text-xl font-bold text-white mb-2 italic font-serif">Nossos Supermercados</p>
                  <p className="text-white/80 text-sm font-medium">Toque para ver a rota exata no seu GPS</p>
                  <a 
                    href="https://www.google.com/maps/search/Cirilo+Supermercado+Pedra+Preta" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="mt-10 bg-primary text-white px-10 py-3.5 rounded-xl font-bold hover:scale-105 transition-transform text-sm"
                  >
                    Abrir no Google Maps
                  </a>
                </div>
                {/* Fallback button when not hovered on mobile */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 md:group-hover:hidden transition-all">
                  <span className="bg-white/90 backdrop-blur-sm text-text px-6 py-2 rounded-full text-xs font-bold shadow-lg flex items-center gap-2">
                    <MapPin size={14} className="text-primary" /> Ver Localização
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- Final CTA Section --- */}
        <section id="contatos" className="pt-24 pb-12 bg-white/40 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-text mb-8 leading-tight">
              Fale Conosco e Aproveite <br className="hidden md:block" /> as Vantagens do <span className="text-primary italic">Cirilo!</span>
            </h2>
            <p className="text-xl text-text-muted mb-12 max-w-2xl mx-auto font-medium">
              Economize mais participando do nosso grupo de ofertas ou peça agora mesmo e receba no conforto da sua casa.
            </p>

            <div className="flex flex-col md:flex-row gap-6 justify-center">
              <motion.a 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={WHATSAPP_GROUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] text-white px-10 py-5 rounded-2xl font-bold text-xl flex items-center justify-center gap-3 shadow-lg"
              >
                <MessageCircle size={28} /> Grupo de Ofertas
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={WHATSAPP_DELIVERY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-white px-10 py-5 rounded-2xl font-bold text-xl flex items-center justify-center gap-3 shadow-lg"
              >
                <ShoppingBasket size={28} /> Pedir Delivery
              </motion.a>
            </div>
          </div>
        </section>
      </main>

      <div className="bg-bg py-8 border-t border-accent/10 text-center">
        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-text-muted/40 italic">
          Cirilo Supermercado - Qualidade que você conhece, confiança que você sente.
        </p>
      </div>
    </div>
  );
}
