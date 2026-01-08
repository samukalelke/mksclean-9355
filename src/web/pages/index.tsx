import { useState, useEffect, useRef } from "react";

// Product data
const products = [
  {
    id: 1,
    name: "Aspirador Portátil MKS",
    price: "R$ 189,90",
    rating: 5,
    image: "./Amazon.com_-_Auloea_Wireless_Mini_Car_Vacuum_Cleaner(400g_....png",
    isStar: true,
  },
  {
    id: 2,
    name: "Suporte de Celular Magnético",
    price: "R$ 79,90",
    rating: 5,
    image: "./Amazon.com__Bestrix_Premium_Magnetic_Phone_Mount_for_Car_–_Car_....png",
  },
  {
    id: 3,
    name: "Aromatizante Premium",
    price: "R$ 49,90",
    rating: 5,
    image: "./Amazon.com__Ceeniu_Car_Air_Freshener,_CF3_Luxury_Perfume_Refill_....png",
  },
  {
    id: 4,
    name: "Gel de Limpeza",
    price: "R$ 39,90",
    rating: 5,
    image: "./Sticky_Icky_Car_Cleaning_Gel_2-Pack___Chemical_Guys.png",
  },
];

// Trust badges data
const trustBadges = [
  {
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Envio Rápido",
    description: "Entrega expressa",
  },
  {
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Garantia",
    description: "Satisfação garantida",
  },
  {
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    title: "Compra Segura",
    description: "Pagamento protegido",
  },
];

// Star Rating Component
const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex gap-0.5">
    {[...Array(5)].map((_, i) => (
      <svg
        key={i}
        className={`w-4 h-4 ${i < rating ? "text-[#00ffff]" : "text-[#3a3a3a]"}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

// Product Card Component
const ProductCard = ({ product }: { product: typeof products[0] }) => (
  <div className="glass rounded-xl p-5 card-hover group relative overflow-hidden">
    {product.isStar && (
      <span className="absolute top-3 right-3 bg-[#00ffff] text-[#0a0a0a] text-xs font-bold px-2 py-1 rounded-full">
        ⭐ DESTAQUE
      </span>
    )}
    <div className="aspect-square bg-[#2a2a2a] rounded-lg mb-4 overflow-hidden flex items-center justify-center">
      {product.image ? (
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-500"
        />
      ) : (
        <div className="w-16 h-16 rounded-full bg-[#3a3a3a] flex items-center justify-center">
          <svg className="w-8 h-8 text-[#00ffff]/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
        </div>
      )}
    </div>
    <h3 className="text-lg font-semibold text-white mb-2">{product.name}</h3>
    <StarRating rating={product.rating} />
    <p className="text-2xl font-bold text-[#00ffff] mt-3 mb-4">{product.price}</p>
    <button className="w-full py-3 bg-[#00ffff] text-[#0a0a0a] font-bold rounded-lg hover:bg-[#00d9ff] transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,255,255,0.4)]">
      Comprar
    </button>
  </div>
);

// Sticky Video Widget Component with Mobile Optimization
const StickyVideoWidget = () => {
  const [isMinimized, setIsMinimized] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isVisible, setIsVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [swipeOffset, setSwipeOffset] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Detect mobile device
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Handle scroll for minimizing
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const threshold = isMobile ? 200 : 300;
      if (scrollY > threshold && !isMinimized) {
        setIsMinimized(true);
      } else if (scrollY <= threshold && isMinimized) {
        setIsMinimized(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMinimized, isMobile]);

  // Swipe to dismiss handler
  const handleTouchStart = (e: React.TouchEvent) => {
    if (!isMinimized) return;
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isMinimized || touchStart === null) return;
    const diff = e.touches[0].clientX - touchStart;
    // Only allow swipe right (positive diff) on mobile
    if (diff > 0) {
      setSwipeOffset(Math.min(diff, 150));
    }
  };

  const handleTouchEnd = () => {
    if (swipeOffset > 80) {
      setIsVisible(false);
    }
    setSwipeOffset(0);
    setTouchStart(null);
  };

  // Toggle play/pause
  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  if (!isVisible) return null;

  // Mobile-optimized classes
  const minimizedClasses = isMobile
    ? "fixed bottom-24 right-4 w-24 h-40 z-40 rounded-xl overflow-hidden shadow-2xl"
    : "fixed bottom-20 left-4 w-32 h-56 z-40 rounded-xl overflow-hidden shadow-2xl";

  const expandedClasses = isMobile
    ? "w-full max-w-[280px] mx-auto aspect-[9/16] rounded-2xl overflow-hidden"
    : "w-full max-w-xs mx-auto aspect-[9/16] rounded-2xl overflow-hidden";

  // Sample car vacuum demonstration video (vertical format)
  const videoUrl = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4";

  return (
    <div
      ref={containerRef}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className={`transition-all duration-500 ease-out ${
        isMinimized ? minimizedClasses : expandedClasses
      }`}
      style={isMinimized && swipeOffset > 0 ? {
        transform: `translateX(${swipeOffset}px)`,
        opacity: 1 - (swipeOffset / 150),
        transition: swipeOffset > 0 ? 'none' : undefined
      } : undefined}
    >
      <div className="relative w-full h-full bg-[#1a1a1a]">
        {/* Actual Video */}
        <video
          ref={videoRef}
          src={videoUrl}
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />

        {/* Gradient overlay for better control visibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

        {/* Swipe indicator for mobile minimized state */}
        {isMinimized && isMobile && (
          <div className="absolute top-1/2 left-1 -translate-y-1/2 opacity-50">
            <svg className="w-4 h-4 text-white animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        )}

        {/* Controls - larger touch targets on mobile */}
        <div className={`absolute left-2 right-2 flex justify-between items-center ${
          isMinimized && isMobile ? "bottom-1" : "bottom-2"
        }`}>
          <button
            onClick={togglePlayPause}
            className={`rounded-full bg-black/50 flex items-center justify-center active:bg-black/80 transition backdrop-blur-sm ${
              isMobile ? "w-10 h-10" : "w-8 h-8"
            } ${isMinimized && isMobile ? "w-8 h-8" : ""}`}
          >
            {isPlaying ? (
              <svg className={`text-white ${isMobile && !isMinimized ? "w-5 h-5" : "w-4 h-4"}`} fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
              </svg>
            ) : (
              <svg className={`text-white ${isMobile && !isMinimized ? "w-5 h-5" : "w-4 h-4"}`} fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>
          {isMinimized && (
            <button
              onClick={() => setIsVisible(false)}
              className={`rounded-full bg-black/50 flex items-center justify-center active:bg-black/80 transition backdrop-blur-sm ${
                isMobile ? "w-10 h-10" : "w-8 h-8"
              } ${isMinimized && isMobile ? "w-8 h-8" : ""}`}
            >
              <svg className={`text-white ${isMobile && !isMinimized ? "w-5 h-5" : "w-4 h-4"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// WhatsApp Button Component
const WhatsAppButton = () => (
  <a
    href="https://wa.me/5500000000000"
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#00ffff] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 whatsapp-pulse"
    aria-label="Contato WhatsApp"
  >
    <svg className="w-7 h-7 text-[#0a0a0a]" fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  </a>
);

function Index() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] grid-bg">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <img
            src="./e25a0435-069d-4340-931c-a81f545a58a9.png"
            alt="MKS CLEAN"
            className="h-12"
          />
          <nav className="hidden md:flex items-center gap-8">
            <a href="#produtos" className="text-white/80 hover:text-[#00ffff] transition font-medium">
              Produtos
            </a>
            <a href="#sobre" className="text-white/80 hover:text-[#00ffff] transition font-medium">
              Sobre
            </a>
            <a href="#contato" className="text-white/80 hover:text-[#00ffff] transition font-medium">
              Contato
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center pt-20 relative overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0 pointer-events-none">
          <img 
            src="./Interior_Car_Detailing__The_Details_are_in_the_Service!.png" 
            alt="" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/90 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]/80" />
        </div>
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#00ffff]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#00ffff]/3 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left content */}
            <div className="reveal-up" style={{ animationDelay: "0.1s" }}>
              <span className="inline-block px-4 py-1 bg-[#00ffff]/10 border border-[#00ffff]/30 rounded-full text-[#00ffff] text-sm font-medium mb-6">
                🚗 Acessórios Automotivos Premium
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Tecnologia que{" "}
                <span className="text-[#00ffff] neon-text">Mantém seu Carro</span>{" "}
                Novo
              </h1>
              <p className="text-lg text-white/70 mb-8 max-w-lg">
                Descubra a linha completa de produtos MKS CLEAN. Qualidade premium para cuidar do seu veículo com tecnologia de ponta.
              </p>
              <a
                href="#produtos"
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#00ffff] text-[#0a0a0a] font-bold text-lg rounded-xl pulse-glow hover:bg-[#00d9ff] transition-colors"
              >
                Ver Ofertas
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>

            {/* Right content - Product showcase + Video */}
            <div className="reveal-up flex flex-col items-center gap-6" style={{ animationDelay: "0.3s" }}>
              {/* Main product image */}
              <div className="relative">
                <div className="absolute inset-0 bg-[#00ffff]/20 rounded-full blur-3xl scale-75" />
                <img
                  src="./cfa17806-0c10-4400-849b-4c5e9f7910d9.jpg"
                  alt="Aspirador Portátil MKS"
                  className="relative z-10 w-full max-w-md float"
                />
              </div>
              
              {/* Sticky Video Widget */}
              <StickyVideoWidget />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges Section */}
      <section className="py-16 bg-[#1a1a1a]/50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            {trustBadges.map((badge, index) => (
              <div
                key={index}
                className="glass rounded-xl p-6 text-center card-hover"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#00ffff]/10 flex items-center justify-center text-[#00ffff]">
                  {badge.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{badge.title}</h3>
                <p className="text-white/60">{badge.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers Section */}
      <section id="produtos" className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1 bg-[#00ffff]/10 border border-[#00ffff]/30 rounded-full text-[#00ffff] text-sm font-medium mb-4">
              🔥 Mais Vendidos
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Nossos <span className="text-[#00ffff]">Produtos</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#001a1a] via-[#0a0a0a] to-[#001a1a]" />
        <div className="absolute inset-0 grid-bg opacity-50" />
        
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Pronto para ter o melhor para seu{" "}
            <span className="text-[#00ffff] neon-text">carro</span>?
          </h2>
          <p className="text-lg text-white/70 mb-8 max-w-2xl mx-auto">
            Entre em contato conosco pelo WhatsApp e tire todas as suas dúvidas. Atendimento rápido e personalizado!
          </p>
          <a
            href="https://wa.me/5500000000000"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#00ffff] text-[#0a0a0a] font-bold text-lg rounded-xl hover:bg-[#00d9ff] transition-all hover:shadow-[0_0_30px_rgba(0,255,255,0.4)]"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Falar no WhatsApp
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t border-[#2a2a2a]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <img
              src="./e25a0435-069d-4340-931c-a81f545a58a9.png"
              alt="MKS CLEAN"
              className="h-10"
            />
            <p className="text-white/50 text-sm">
              © 2024 MKS CLEAN. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <WhatsAppButton />
    </div>
  );
}

export default Index;
