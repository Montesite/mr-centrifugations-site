import { useEffect, useState } from "react";
import Header from "@/components/Header";

const Vitrine = () => {
  const [iframeHeight, setIframeHeight] = useState(0);

  useEffect(() => {
    // Travar rolagem do body
    document.body.style.overflow = 'hidden';
    
    const calculateHeight = () => {
      // Header: 80px, Badge inferior: 63px
      const height = window.innerHeight - 80 - 63;
      setIframeHeight(height);
    };

    calculateHeight();
    window.addEventListener('resize', calculateHeight);

    return () => {
      window.removeEventListener('resize', calculateHeight);
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    // Carregar o script do badge MonteSite
    const script = document.createElement('script');
    script.src = 'https://vaabpicspdbolvutnscp.supabase.co/functions/v1/get-footer-iframe';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <div className="h-screen overflow-hidden">
      <Header />
      
      <main className="w-full" style={{ marginTop: '80px' }}>
        <iframe 
          src="https://amcentrifugas.egestor.com.br/vitrine/" 
          style={{ 
            width: '100%', 
            height: `${iframeHeight}px`, 
            border: 'none',
            display: 'block'
          }}
          title="Demonstração de Vitrine"
        />
      </main>

      {/* Rodapé MonteSite - Atualização Automática */}
      <div id="montesite-footer-badge" className="h-[63px]"></div>
    </div>
  );
};

export default Vitrine;
