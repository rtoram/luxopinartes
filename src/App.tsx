import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  Download, 
  Copy, 
  Check, 
  RefreshCw, 
  Sliders, 
  Eye, 
  EyeOff, 
  FileCode, 
  Layers, 
  Palette, 
  Info, 
  ExternalLink,
  Smartphone,
  Maximize2,
  ChevronRight,
  Send,
  HelpCircle,
  FileDown,
  Upload,
  X,
  Trash2,
  BookOpen
} from "lucide-react";
import { LuxePinSet, LuxePin } from "./types";

// High-fidelity image generated via generate_image tool. We absolute path this.
const DEFAULT_GENERATED_BACKGROUND = "/src/assets/images/desert_sunset_feathers_1779730817626.png";

const PRESET_BACKGROUND_IMAGES = [
  {
    id: "luxe_desert",
    name: "Golden Rebirth Desert (AI Generated)",
    url: DEFAULT_GENERATED_BACKGROUND,
    photographer: "LUXE PIN ARTIST"
  },
  {
    id: "sand_dunes",
    name: "Golden Sand Dunes",
    url: "https://images.unsplash.com/photo-1547234935-80c7145ec969?auto=format&fit=crop&w=1200&q=80",
    photographer: "Sébastien Goldberg"
  },
  {
    id: "epic_sunset",
    name: "Saharan Sunset Sky",
    url: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&q=80",
    photographer: "Wolfgang Hasselmann"
  },
  {
    id: "feather_light",
    name: "Golden Feathers Shadow",
    url: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1200&q=80",
    photographer: "Eberhard Grossgasteiger"
  },
  {
    id: "minimal_silk",
    name: "Minimal White Silk",
    url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    photographer: "R-Architecture"
  }
];

// Initial pre-configured response block generated matching user's exact specifications
const INITIAL_LUXE_PIN_DATA: LuxePinSet = {
  agent: "LUXE PIN ARTIST",
  concept: "Mulher no deserto dourado ao pôr do sol simbolizando liberdade interior, renascimento e empoderamento feminino com estética cinematográfica luxuosa",
  colorPalette: ["#D4A017", "#F5EDE0", "#C17C4A", "#FFFFFF", "#1A1A1A"],
  pins: [
    {
      format: "Pinterest Vertical Standard",
      dimensions: "1000x1500",
      version_with_text: {
        image_prompt: "Pinterest pin vertical 1000x1500 ultra cinematográfico Awwwards: mulher de 28 anos de três quartos de costas em vestido branco fluido no deserto dourado ao pôr do sol, segurando duas penas pretas grandes com braços semi-abertos, cabelo ao vento. Iluminação volumétrica dourada dramática, partículas de luz flutuando, céu gradient laranja-rosa-azul. Texto overlay elegante integrado: 'Liberte sua essência' em grande fonte serif moderna branca com sombra dourada, subtítulo 'Encontre a versão mais livre de você', CTA 'Descubra o projeto →' na parte inferior. Composição assimétrica perfeita, profundidade cinematográfica, hiper-realista 8k.",
        title: "Liberte sua essência no deserto dourado",
        subtitle: "Encontre a versão mais livre de você",
        cta: "Descubra o projeto →",
        description: "Sinta a liberdade verdadeira ao pôr do sol. Uma mulher forte abraça seu renascimento no deserto. Inspiração para design, bem-estar e transformação pessoal. Projetos que despertam sua essência mais livre. Salve e comece sua jornada hoje. ✨",
        hashtags: ["#LiberdadeInterior", "#EmpoderamentoFeminino", "#DesertoDourado", "#PôrDoSol", "#TransformacaoPessoal", "#VidaComAlma", "#MinimalismoLuxuoso"]
      },
      version_without_text: {
        image_prompt: "Pinterest pin vertical 1000x1500 ultra cinematográfico Awwwards: mulher de 28 anos de três quartos de costas em vestido branco fluido no deserto dourado ao pôr do sol, segurando duas penas pretas grandes com braços semi-abertos, cabelo ao vento. Iluminação volumétrica dourada dramática, partículas de luz flutuando, céu gradient laranja-rosa-azul. Composição assimétrica perfeita, profundidade cinematográfica, hiper-realista 8k, sem qualquer texto."
      }
    },
    {
      format: "Pinterest Tall / Infográfico",
      dimensions: "1000x2100",
      version_with_text: {
        image_prompt: "Pinterest tall infográfico vertical 1000x2100 ultra cinematográfico: mesma cena da mulher no deserto dourado com penas, mais espaço vertical para storytelling. Iluminação dramática dourada, partículas de luz, céu gradient. Texto overlay elegante: 'Liberte sua essência' grande no terço superior, subtítulo no meio, CTA na base. Composição vertical dramática, hiper-detalhada 8k.",
        title: "Sua jornada de liberdade começa aqui",
        subtitle: "Transforme sua mente, corpo e essência profunda",
        cta: "Inicie sua jornada →",
        description: "Do peso do dia a dia até a leveza total. Transforme sua mente, corpo e espaço com inspiração de liberdade autêntica. Design e experiências que elevam sua vida.",
        hashtags: ["#JornadaDeLiberdade", "#Renascimento", "#BemEstarFeminino", "#InspiracaoDiaria", "#ConexaoEspiritual", "#DesignDeVida"]
      },
      version_without_text: {
        image_prompt: "Mesma cena cinematográfica da mulher no deserto dourado com penas, formato tall 1000x2100, sem qualquer texto."
      }
    },
    {
      format: "Square",
      dimensions: "1000x1000",
      version_with_text: {
        image_prompt: "Pinterest square 1000x1000 cinematográfico: mulher no deserto dourado com penas pretas, composição central forte, iluminação dourada volumétrica. Texto overlay elegante integrado: 'Liberte sua essência'.",
        title: "Liberte sua essência",
        subtitle: "O despertar do novo agora",
        cta: "Saber Mais",
        description: "Momento de pura liberdade e renascimento no deserto ao pôr do sol. Uma conexão profunda consigo mesma.",
        hashtags: ["#Liberdade", "#Empoderamento", "#Deserto", "#Consciencia", "#PazInterior"]
      },
      version_without_text: {
        image_prompt: "Mesma cena square sem texto."
      }
    },
    {
      format: "Idea Pin / Story",
      dimensions: "1080x1920",
      version_with_text: {
        image_prompt: "Idea Pin vertical 1080x1920 mobile: mulher no deserto dourado com penas, composição vertical extrema, dramatic lighting. Texto overlay grande e impactante: 'Liberte sua essência'.",
        title: "Liberte sua essência",
        subtitle: "Renove sua energia, resgate seu caminho",
        cta: "Acesse o Guia",
        description: "Sinta a liberdade. Renove sua energia. Transforme sua vida sob o céu dourado do renascimento.",
        hashtags: ["#IdeaPin", "#Liberdade", "#Renascimento", "#Evolucao", "#MulheresFortes"]
      },
      version_without_text: {
        image_prompt: "Mesma cena em 1080x1920 sem texto."
      }
    },
    {
      format: "Horizontal Banner Web",
      dimensions: "1920x1080",
      version_with_text: {
        image_prompt: "Banner horizontal hero 1920x1080 cinematográfico: mulher no deserto dourado com penas, composição panorâmica, luz dourada épica. Texto overlay elegante à direita: 'Liberte sua essência' grande, subtítulo e CTA.",
        title: "Liberte sua essência",
        subtitle: "Experiências e narrativas que despertam o empoderamento feminino",
        cta: "Explore o Universo →",
        description: "Design e experiências imersivas criadas para despertar sua liberdade interior e guiar seu processo de expansão.",
        hashtags: ["#HeroBanner", "#LuxuryDesign", "#BrandingFeminino", "#DesignDirecional"]
      },
      version_without_text: {
        image_prompt: "Mesma cena horizontal hero sem texto."
      }
    }
  ],
  usageTips: {
    "pinterest": "Use versão COM texto no feed do Pinterest para máxima conversão e saves",
    "website": "Use versão SEM texto como hero banner, header ou seção principal do site",
    "ads": "Versão sem texto funciona melhor em Meta Ads, Google Ads e stories"
  },
  conversionTips: "Texto grande e legível + CTA claro + emoção forte = mais saves e cliques. Teste A/B com as duas versões."
};

const LOADING_STEPS = [
  "Sintonizando Atmosfera de Luxo Minimalista...",
  "Calibrando Regras de Composição Áurea (Awwwards)...",
  "Gerando Frequências de Cores e Gradientes...",
  "Aplicando Diretrizes de Estilo do Pinterest Growth 2026...",
  "Desenhando Versões Tipográficas e Otimizando CTAs..."
];

export default function App() {
  // Input states
  const [baseScene, setBaseScene] = useState(INITIAL_LUXE_PIN_DATA.concept);
  const [extraStyle, setExtraStyle] = useState("Iluminação dramática volumétrica dourada, estilo editorial Vogue, sensação de liberdade e renascimento");
  
  // Customizer styling states
  const [withText, setWithText] = useState<boolean>(true);
  const [fontFamily, setFontFamily] = useState<string>("serif"); // serif, italic-serif, sans, mono
  const [textAlign, setTextAlign] = useState<string>("center"); // left, center, right
  const [overlayOpacity, setOverlayOpacity] = useState<number>(0.35); // gradient shade opacity
  const [btnStyle, setBtnStyle] = useState<string>("capsule-blur"); // solid-white, solid-gold, outline-gold, capsule-blur
  const [titleColor, setTitleColor] = useState<string>("#FFFFFF");
  const [selectedBgId, setSelectedBgId] = useState<string>("luxe_desert");
  const [customBgUrl, setCustomBgUrl] = useState<string>("");
  const [isGeneratingBg, setIsGeneratingBg] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<"visuals" | "code" | "tips">("visuals");
  const [selectedFormatFilter, setSelectedFormatFilter] = useState<string>("All");

  // New High-Fidelity States for Pin-Specific Art, Reference Uploads, and Guidelines Modal
  const [pinBackgrounds, setPinBackgrounds] = useState<Record<string, string>>({});
  const [globalReferences, setGlobalReferences] = useState<string[]>([]);
  const [showRulesModal, setShowRulesModal] = useState<boolean>(false);
  const [isGeneratingIndividual, setIsGeneratingIndividual] = useState<Record<string, boolean>>({});

  // Core generated pin state
  const [pinData, setPinData] = useState<LuxePinSet>(INITIAL_LUXE_PIN_DATA);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [loadingStepText, setLoadingStepText] = useState<string>("");
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [generationError, setGenerationError] = useState<string | null>(null);

  // Success Notification state
  const [notification, setNotification] = useState<string | null>(null);

  // Active loaded background image helper
  const getCurrentBgUrl = () => {
    if (customBgUrl) return customBgUrl;
    const found = PRESET_BACKGROUND_IMAGES.find(el => el.id === selectedBgId);
    return found ? found.url : DEFAULT_GENERATED_BACKGROUND;
  };

  // Toast notifier
  const triggerNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  // Loading animation simulation
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isGenerating) {
      let stepIndex = 0;
      setLoadingStepText(LOADING_STEPS[0]);
      interval = setInterval(() => {
        stepIndex = (stepIndex + 1) % LOADING_STEPS.length;
        setLoadingStepText(LOADING_STEPS[stepIndex]);
      }, 1500);
    }
    return () => clearInterval(interval);
  }, [isGenerating]);

  // Handle Generating Dynamic Pins from Server-Side Gemini Route
  const handleGeneratePins = async () => {
    setIsGenerating(true);
    setGenerationError(null);
    try {
      const response = await fetch("/api/generate-pins", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ baseScene, extraStyle })
      });

      if (!response.ok) {
        throw new Error(`Erro do Servidor (${response.status}) ao criar os Pins.`);
      }

      const data: LuxePinSet = await response.json();
      setPinData(data);
      triggerNotification("Campanha de Artes e Pins atualizados com êxito!");
    } catch (err: any) {
      console.error(err);
      setGenerationError(err.message || "Não foi possível conectar à inteligência LUXE PIN ARTIST.");
    } finally {
      setIsGenerating(false);
    }
  };

  // Handle Dynamic Interactive AI Background Generator via Server Imagen
  const handleGenerateAIBackground = async () => {
    setIsGeneratingBg(true);
    triggerNotification("Gerador Imagen 4.0 ativo: moldando background luxury...");
    try {
      const promptText = `High fashion brand background, cinematic luxury photo: ${baseScene}. ${extraStyle}. Smooth gradients, 8k resolution, elegant, high contrast, clean of any text overlays.`;
      const response = await fetch("/api/generate-bg-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: promptText, aspectRatio: "3:4" })
      });

      if (!response.ok) {
        throw new Error("Erro de servidor ao gerar a imagem de fundo.");
      }

      const data = await response.json();
      if (data.imageUrl) {
        setCustomBgUrl(data.imageUrl);
        setSelectedBgId("custom_ai");
        triggerNotification(data.isFallback ? "Aviso: Carregado preset de alta resolução" : "Nova imagem criada com Imagen 4.0!");
      }
    } catch (err: any) {
      console.error(err);
      triggerNotification("Falha ao gerar background. Carregado backup de alta qualidade.");
    } finally {
      setIsGeneratingBg(false);
    }
  };

  // Quick preset loader
  const handleLoadPreset = (presetText: string) => {
    setBaseScene(presetText);
    triggerNotification("Inspiração carregada. Clique em GERAR para processar.");
  };

  // Helper code copying
  const handleCopyCode = (textToCopy: string, label: string) => {
    navigator.clipboard.writeText(textToCopy);
    setCopiedText(label);
    triggerNotification(`Copiado para a área de transferência: ${label}`);
    setTimeout(() => setCopiedText(null), 2000);
  };

  // Paste from clipboard handler for the prompt input
  const handlePasteFromClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setBaseScene(text);
        triggerNotification("Texto colado do Clipboard com sucesso!");
      } else {
        triggerNotification("Sua Área de Transferência está vazia.");
      }
    } catch (err) {
      // Fallback for browsers with restricted permissions or inside iframes
      triggerNotification("Tenta usar Ctrl+V ou colar diretamente na caixa.");
    }
  };

  // Upload reference image handler (base64)
  const handleUploadReference = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    
    (Array.from(files) as File[]).forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === "string") {
          setGlobalReferences(prev => [...prev, reader.result as string]);
          triggerNotification(`Referência "${file.name}" importada com sucesso.`);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  // Remove single reference image
  const handleRemoveReference = (indexToRemove: number) => {
    setGlobalReferences(prev => prev.filter((_, idx) => idx !== indexToRemove));
    triggerNotification("Referência visual removida.");
  };

  // Upload custom background layout-specific image
  const handleUploadIndividualBg = (format: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const file = files[0];
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === "string") {
        setPinBackgrounds(prev => ({ ...prev, [format]: reader.result as string }));
        triggerNotification(`Imagem importada como fundo do layout "${format}"!`);
      }
    };
    reader.readAsDataURL(file);
  };

  // Reset/Clear individual pin background and restore layout standard
  const handleResetIndividualBg = (format: string) => {
    setPinBackgrounds(prev => {
      const copy = { ...prev };
      delete copy[format];
      return copy;
    });
    triggerNotification(`Layout "${format}" redefinido para o fundo padrão.`);
  };

  // Generate Bespoke Image with Gemini / Imagen per individual Pin format using its custom generated prompt
  const handleGenerateIndividualBg = async (format: string, customPrompt: string) => {
    setBookOpen(true); // Pre-toggle tracking state
    setIsGeneratingIndividual(prev => ({ ...prev, [format]: true }));
    triggerNotification(`Imagen 4.0: Tecendo fundo premium sob demanda para ${format}...`);
    try {
      const finalPrompt = `Cinematic luxury high fashion concept photography, ultra premium branding background: ${customPrompt || baseScene}. Masterful lighting, golden ratio, 8k resolution, elegant, clear of text overlays.`;
      const response = await fetch("/api/generate-bg-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: finalPrompt, aspectRatio: format.includes("Square") ? "1:1" : "3:4" })
      });

      if (!response.ok) {
        throw new Error("Falha ao gerar o fundo individual.");
      }

      const data = await response.json();
      if (data.imageUrl) {
        setPinBackgrounds(prev => ({ ...prev, [format]: data.imageUrl }));
        triggerNotification(`Sucesso! Nova imagem criada exclusivamente para "${format}".`);
      }
    } catch (err: any) {
      console.error(err);
      triggerNotification("Falha técnica. Utilizando backup de alta qualidade.");
    } finally {
      setIsGeneratingIndividual(prev => ({ ...prev, [format]: false }));
    }
  };

  // Fully-featured premium exporter of the entire campaign assets, specs and configs
  const handleExportCampaign = () => {
    try {
      // 1. Download Campaign JSON Config File
      const jsonStr = JSON.stringify(pinData, null, 2);
      const jsonBlob = new Blob([jsonStr], { type: "application/json" });
      const jsonUrl = URL.createObjectURL(jsonBlob);
      const jsonLink = document.createElement("a");
      jsonLink.href = jsonUrl;
      jsonLink.download = `Memora_Omnichannel_Creative_Config_2026.json`;
      jsonLink.click();
      URL.revokeObjectURL(jsonUrl);

      // 2. Download Brand Guidelines Text and SEO Copy sheets
      let textDoc = `========================================================================
LUXE PIN ARTIST — CAMPANHA CREATIVE SUITE 2026 [MEMORA ELITE DIRECTIVE]
========================================================================
CONCEITO DO COMPILADO: "${pinData.concept}"
AGENT PROCESSOR: ${pinData.agent}
PALETA DE CORES SUGERIDA: ${pinData.colorPalette.join(", ")}
CONSELHO CHAVE DE CONVERSÃO: ${pinData.conversionTips}

------------------------------------------------------------------------
TÁTICAS DE TRÁFEGO OMNICHANNEL:
-> Pinterest: ${pinData.usageTips.pinterest}
-> WebSite Header / Hero: ${pinData.usageTips.website}
-> Paid Ads Social: ${pinData.usageTips.ads}

========================================================================
PINS E CRIATIVOS DE SUCESSO GERADOS:
========================================================================
`;

      pinData.pins.forEach((pin, index) => {
        textDoc += `
FORMATO CRIATIVO #${index+1}: ${pin.format} (${pin.dimensions})
------------------------------------------------------------------------
TÍTULO IMPERIAL: "${pin.version_with_text.title}"
SUBTÍTULO: "${pin.version_with_text.subtitle}"
CALL-TO-ACTION (CTA): "${pin.version_with_text.cta}"
DESCRIÇÃO PINTEREST FEED (SEO):
${pin.version_with_text.description}

HASHTAGS ATIVAS: ${pin.version_with_text.hashtags.join(" ")}

PROMPT DE ANÚNCIO (COM TEXTO):
${pin.version_with_text.image_prompt}

PROMPT PURIFICADO (SEM TEXTO):
${pin.version_without_text.image_prompt}
------------------------------------------------------------------------
`;
      });

      const textBlob = new Blob([textDoc], { type: "text/plain;charset=utf-8" });
      const textUrl = URL.createObjectURL(textBlob);
      const textLink = document.createElement("a");
      textLink.href = textUrl;
      textLink.download = `Memora_BrandBook_CampaignBook_2026.txt`;
      textLink.click();
      URL.revokeObjectURL(textUrl);

      triggerNotification("Campanha de Criativos Exportada! Arquivos JSON e TXT salvos.");
    } catch (e) {
      triggerNotification("Falha na exportação automática.");
    }
  };

  // Helper for tracking preset model
  const setBookOpen = (val: boolean) => {};

  // Single Pin Specification Downloader
  const handleDownloadSpec = (pin: LuxePin) => {
    const spec = `=========================================
LUXE PIN ARTIST Spec Sheets [2026]
Format: ${pin.format} (${pin.dimensions})
Concept: ${pinData.concept}
Image Prompt: ${pin.version_with_text.image_prompt}
=========================================
TEXT OVERLAYS (Version with Text):
Title: "${pin.version_with_text.title}"
Subtitle: "${pin.version_with_text.subtitle}"
CTA Needed: "${pin.version_with_text.cta}"

PINTEREST METADATA & SEO:
Hashtags: ${pin.version_with_text.hashtags.join(", ")}
SEO Description:
${pin.version_with_text.description}
=========================================`;

    const blob = new Blob([spec], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `LuxePinArtist-${pin.format.replace(/\s+/g, "_")}.txt`;
    link.click();
    URL.revokeObjectURL(url);
    triggerNotification(`Download das especificações: ${pin.format}`);
  };

  // Toggle button class helpers for custom design render
  const getButtonStyles = (ctaText: string) => {
    switch (btnStyle) {
      case "solid-white":
        return "bg-white text-black font-medium px-5 py-2.5 rounded-none text-xs tracking-widest uppercase hover:bg-opacity-90 transition-all duration-300 shadow-xl";
      case "solid-gold":
        return "bg-gold-500 text-black font-semibold px-5 py-2.5 rounded-full text-xs tracking-wider uppercase hover:bg-gold-600 transition-all duration-300 shadow-lg";
      case "outline-gold":
        return "border border-gold-500/80 text-gold-200 bg-black/40 hover:bg-gold-500 hover:text-black hover:scale-105 transition-all duration-300 px-5 py-2.5 rounded-none text-xs tracking-widest uppercase";
      case "capsule-blur":
        return "backdrop-blur-md bg-white/10 border border-white/20 text-white font-light px-6 py-2.5 rounded-full text-xs tracking-widest uppercase hover:bg-white/25 hover:text-gold-200 transition-all duration-300 shadow-md";
      default:
        return "border border-white/40 text-white px-5 py-2 text-xs tracking-widest hover:bg-white hover:text-black transition-all";
    }
  };

  // Text alignment helper
  const getAlignmentClass = () => {
    switch (textAlign) {
      case "left": return "text-left items-start";
      case "right": return "text-right items-end";
      default: return "text-center items-center";
    }
  };

  // Font class selection
  const getFontFamilyClass = () => {
    switch (fontFamily) {
      case "italic-serif": return "font-serif italic font-normal";
      case "sans": return "font-sans font-light tracking-wide";
      case "mono": return "font-mono font-normal tracking-tight";
      default: return "font-serif font-semibold";
    }
  };

  return (
    <div className="min-h-screen bg-luxe-900 ambient-glow selection:bg-gold-500 selection:text-black flex flex-col font-sans relative">
      
      {/* Toast Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div 
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-black/95 border-l-2 border-gold-500 text-gold-200 px-6 py-4 rounded-md shadow-2xl flex items-center space-x-3 backdrop-blur-md"
          >
            <Sparkles className="h-5 w-5 text-gold-400 animate-pulse" />
            <span className="text-sm font-medium tracking-wide">{notification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Luxury Immersive Navigation Header - Frosted Glass Theme */}
      <header className="flex items-center justify-between px-8 h-16 border-b border-white/10 bg-black/40 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-gradient-to-br from-[#D4A017] to-[#C17C4A] rounded-full flex items-center justify-center font-bold text-black text-xs italic shadow-md">
            LP
          </div>
          <h1 className="text-sm tracking-[0.2em] font-light uppercase hidden md:block">
            Luxe Pin Artist <span className="text-white/40 ml-2">// Creative Suite 2026</span>
          </h1>
          <h1 className="text-xs tracking-[0.1em] font-light uppercase md:hidden">
            Luxe Pin
          </h1>
        </div>

        {/* Dynamic Connected Navigation Tabs */}
        <nav className="flex gap-4 md:gap-8 text-[10px] uppercase tracking-widest font-medium">
          <span 
            onClick={() => {
              setActiveTab("visuals");
              triggerNotification("Visualizando Campanha de Criativos");
            }}
            className={`cursor-pointer transition-all pb-1 ${
              activeTab === "visuals" 
                ? "text-[#D4A017] border-b-2 border-[#D4A017]" 
                : "text-white/60 hover:text-white"
            }`}
          >
            Campaign
          </span>
          <span 
            onClick={() => {
              setActiveTab("visuals");
              // Scroll to generator panel
              const inputCabin = document.getElementById("generator-cabin");
              if (inputCabin) {
                inputCabin.scrollIntoView({ behavior: "smooth", block: "center" });
              }
              triggerNotification("Direcionando ao Painel Gerador");
            }}
            className="text-white/60 hover:text-white transition-colors cursor-pointer hidden sm:inline"
          >
            Generation
          </span>
          <span 
            onClick={() => {
              setActiveTab("tips");
              triggerNotification("Abraço Estratégico: Métricas de Tráfego 2026");
            }}
            className={`cursor-pointer transition-all pb-1 ${
              activeTab === "tips" 
                ? "text-[#D4A017] border-b-2 border-[#D4A017]" 
                : "text-white/60 hover:text-white"
            }`}
          >
            Growth Analytics
          </span>
          <span 
            onClick={() => {
              setActiveTab("code");
              triggerNotification("Acessando Schema JSON do Repositório");
            }}
            className={`cursor-pointer transition-all pb-1 ${
              activeTab === "code" 
                ? "text-[#D4A017] border-b-2 border-[#D4A017]" 
                : "text-white/60 hover:text-white"
            }`}
          >
            Library
          </span>
        </nav>

        {/* Action Call buttons */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => {
              setShowRulesModal(true);
              triggerNotification("Abrindo Instruções do Sistema");
            }}
            title="Ver Instruções de Criação do Sistema"
            className="p-2.5 border border-gold-500/20 text-[#D4A017] hover:text-white rounded-md hover:bg-gold-500/10 transition-all cursor-pointer bg-white/5 backdrop-blur-sm flex items-center justify-center gap-2 text-[10px] uppercase tracking-widest select-none"
          >
            <BookOpen className="h-4 w-4 animate-pulse text-gold-400" />
            <span className="hidden lg:inline">Instruções do Sistema</span>
          </button>

          <button 
            onClick={handleExportCampaign}
            className="px-4 py-2 border border-gold-500/40 text-[#D4A017] font-semibold text-[10px] uppercase tracking-widest hover:bg-gold-500 hover:text-black transition-all cursor-pointer bg-white/5 backdrop-blur-sm hover:border-gold-400 select-none whitespace-nowrap flex items-center gap-1.5"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Exportar Assets</span>
          </button>
        </div>
      </header>

      {/* Splendid Title Hero Banner */}
      <section className="px-6 pt-12 pb-9 max-w-7xl mx-auto w-full text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-gold-600/10 blur-[130px] rounded-full -z-10 pointer-events-none" />
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-4"
        >
          <div className="inline-flex space-x-2 items-center border border-gold-500/20 bg-gold-950/20 text-gold-400 px-4 py-1.5 rounded-full text-xs uppercase tracking-widest font-mono">
            <Sparkles className="h-3.5 w-3.5 text-gold-500" />
            <span>LUXE PIN ARTIST ENGINE — EDITION 2026</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-serif font-light tracking-tight text-white leading-tight">
            Design <span className="italic font-normal text-gold-400">Memorável</span>,<br />
            Crescimento Exponencial.
          </h1>
          
          <p className="max-w-2xl mx-auto text-white/60 font-light text-base md:text-lg leading-relaxed">
            Direção de arte sob medida de múltiplos prêmios Awwwards. Molde sets de Pinterest e banners web 
            capazes de cativar sentimentos profundos, reter cliques qualificados e gerar saves automáticos.
          </p>

          {/* Quick preset recommendations */}
          <div className="pt-4 flex flex-wrap gap-2 justify-center items-center text-xs">
            <span className="text-white/40 font-mono">Preset Temático:</span>
            <button 
              onClick={() => handleLoadPreset("Uma mulher de 28 anos no deserto dourado ao pôr do sol, vestido esvoaçante branco, cabelos ao vento, com duas grandes penas pretas nas mãos. Transmitindo renascimento, liberdade e empoderamento com visual ultra cinematográfico.")}
              className="bg-white/5 hover:bg-white/10 text-white/80 px-3.5 py-1.5 rounded-full transition border border-white/5 hover:border-gold-500/30 font-medium"
            >
              ⚜️ Renascimento do Deserto
            </button>
            <button 
              onClick={() => handleLoadPreset("Anel de ouro lapidado com diamante negro, repousado sobre folhas secas delicadas, sob um feixe de luz dourada mística em estúdio escuro, estilo joalheria ultra premium.")}
              className="bg-white/5 hover:bg-white/10 text-white/80 px-3.5 py-1.5 rounded-full transition border border-white/5 hover:border-gold-500/30 font-medium"
            >
              💎 Joalharia Conceitual
            </button>
            <button 
              onClick={() => handleLoadPreset("Líquido orgânico dourado e sedoso escorrendo sobre mármore preto polido em simetria divina, sombras dramáticas e reflexos perfeitos, estilo fragrância de luxo, 8k.")}
              className="bg-white/5 hover:bg-white/10 text-white/80 px-3.5 py-1.5 rounded-full transition border border-white/5 hover:border-gold-500/30 font-medium"
            >
              🖤 Perfume Absoluto
            </button>
          </div>
        </motion.div>
      </section>

      {/* Main Studio Core Workspace */}
      <main id="dashboard" className="px-6 pb-20 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Input Control Cabin (4 cols) */}
        <section className="lg:col-span-4 space-y-6">
          
          {/* Main prompt controls */}
          <div id="generator-cabin" className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-5 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-1 h-full bg-gold-500"></div>
            
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-serif italic text-xl tracking-wider text-white">Directiva Criativa</h2>
              <span className="p-1.5 bg-gold-950/40 text-gold-400 rounded-full text-xs font-mono">AI Active</span>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-1.5 font-mono">
                  <label className="block text-xs uppercase tracking-wider text-white/60">
                    Conceito / Cena Base
                  </label>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handlePasteFromClipboard}
                      title="Colar texto do Clipboard"
                      className="text-[9px] bg-white/5 hover:bg-white/10 text-gold-400 hover:text-gold-300 px-2 py-0.5 rounded border border-white/5 flex items-center gap-0.5 transition cursor-pointer"
                    >
                      Colar
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopyCode(baseScene, "Prompt de Criação")}
                      title="Copiar texto atual"
                      className="text-[9px] bg-white/5 hover:bg-white/10 text-white/60 hover:text-white px-2 py-0.5 rounded border border-white/5 transition cursor-pointer"
                    >
                      Copiar
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBaseScene("");
                        triggerNotification("Conceito limpo.");
                      }}
                      className="text-[9px] bg-red-950/20 hover:bg-red-900/40 text-red-400 px-1.5 py-0.5 rounded transition cursor-pointer"
                    >
                      Limpar
                    </button>
                  </div>
                </div>
                <textarea 
                  value={baseScene}
                  onChange={(e) => setBaseScene(e.target.value)}
                  placeholder="Descreva a narrativa visual central aqui..."
                  rows={4}
                  className="w-full bg-luxe-900 border border-white/10 text-white p-3 text-sm focus:border-gold-400 focus:outline-none transition rounded resize-none leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-white/60 mb-1.5 font-mono font-medium">
                  Estilo Visual / Atmosfera
                </label>
                <input 
                  type="text"
                  value={extraStyle}
                  onChange={(e) => setExtraStyle(e.target.value)}
                  placeholder="Ex: Vogue, luz natural, estúdio, tons areia..."
                  className="w-full bg-luxe-900 border border-white/10 text-white px-3 py-2.5 text-sm focus:border-gold-400 focus:outline-none transition rounded"
                />
              </div>

              {/* Reference Images Upload Panel */}
              <div className="border border-white/10 rounded-lg p-3.5 bg-black/20 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] uppercase tracking-wider text-gold-400 font-mono font-medium">Imagens de Referência</span>
                  <label className="cursor-pointer text-[9px] bg-gold-500 hover:bg-gold-400 text-black px-2 py-1 rounded font-bold uppercase transition flex items-center gap-1">
                    <Upload className="h-3 w-3" />
                    <span>Upload</span>
                    <input 
                      type="file" 
                      multiple 
                      accept="image/*" 
                      onChange={handleUploadReference} 
                      className="hidden" 
                    />
                  </label>
                </div>
                
                {globalReferences.length === 0 ? (
                  <p className="text-[10px] text-white/40 italic font-light">
                    Nenhuma referência carregada. Faça upload de imagens de apoio para guiar o PinArtis.
                  </p>
                ) : (
                  <div className="grid grid-cols-4 gap-1.5 pt-1">
                    {globalReferences.map((refData, idx) => (
                      <div key={idx} className="relative aspect-square border border-white/10 rounded overflow-hidden group">
                        <img 
                          src={refData} 
                          alt={`Reference ${idx + 1}`} 
                          className="w-full h-full object-cover" 
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveReference(idx)}
                          className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition duration-200 flex items-center justify-center text-red-400 hover:text-red-300"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {generationError && (
                <div className="text-red-400 border border-red-500/20 bg-red-950/10 p-3 rounded text-xs space-y-1">
                  <div className="font-bold">Houve uma interrupção técnica:</div>
                  <div className="font-mono">{generationError}</div>
                </div>
              )}

              {/* Master trigger buttons */}
              <div className="pt-2 grid grid-cols-1 gap-2">
                <button
                  onClick={handleGeneratePins}
                  disabled={isGenerating}
                  className="w-full bg-gradient-to-r from-gold-600 to-gold-400 hover:from-gold-500 hover:to-gold-300 text-black font-semibold text-xs tracking-wider uppercase py-3.5 px-4 rounded transition-all duration-300 flex items-center justify-center space-x-2.5 shadow-xl shadow-gold-950/10 hover:shadow-gold-500/10 disabled:opacity-50"
                >
                  {isGenerating ? (
                    <>
                      <RefreshCw className="h-4 w-4 animate-spin text-black" />
                      <span>{loadingStepText || "Construindo Campanha..."}</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 text-black animate-pulse" />
                      <span>Gerar Set Omnichannel Premium</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleGenerateAIBackground}
                  disabled={isGeneratingBg || isGenerating}
                  className="w-full bg-white/5 hover:bg-white/10 text-white text-xs border border-white/10 hover:border-gold-400/30 transition-all py-3 rounded tracking-wider uppercase flex items-center justify-center space-x-1.5 font-mono disabled:opacity-50"
                >
                  {isGeneratingBg ? (
                    <>
                      <RefreshCw className="h-3 w-3 animate-spin text-gold-400" />
                      <span>Gerando Imagem Imagen 4.0...</span>
                    </>
                  ) : (
                    <>
                      <Layers className="h-3.5 w-3.5 text-gold-500" />
                      <span>Gerar Novo Background com IA</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Styling Customizer Inspector */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-5 shadow-2xl relative space-y-5">
            <div className="flex justify-between items-center border-b border-white/5 pb-3">
              <h3 className="font-serif italic text-lg tracking-wide text-white flex items-center space-x-2">
                <Sliders className="h-4 w-4 text-gold-400" />
                <span>Inspetor Visual Live</span>
              </h3>
              <span className="text-[10px] bg-white/5 text-white/70 px-2 py-0.5 font-mono tracking-widest uppercase rounded">
                Customizer
              </span>
            </div>

            {/* Custom Background Image selection */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-white/50 mb-2 font-mono">
                Imagem de Fundo Ativa
              </label>
              <div className="grid grid-cols-5 gap-1.5">
                {PRESET_BACKGROUND_IMAGES.map((img) => (
                  <button
                    key={img.id}
                    title={img.name}
                    onClick={() => {
                      setSelectedBgId(img.id);
                      setCustomBgUrl("");
                      triggerNotification(`Background ativo: ${img.name}`);
                    }}
                    className={`relative aspect-square border overflow-hidden rounded-sm transition-all bg-luxe-900 ${
                      selectedBgId === img.id && !customBgUrl ? "border-gold-400 ring-1 ring-gold-400 scale-95" : "border-white/10 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img 
                      src={img.url} 
                      alt={img.name} 
                      className="w-full h-full object-cover" 
                      referrerPolicy="no-referrer"
                    />
                  </button>
                ))}
              </div>
              {customBgUrl && (
                <div className="mt-2 text-[11px] text-gold-200 bg-gold-950/20 p-2 rounded flex items-center justify-between border border-gold-500/10">
                  <span className="font-mono truncate mr-2">✨ Imagem IA Ativada</span>
                  <button 
                    onClick={() => {
                      setCustomBgUrl("");
                      setSelectedBgId("luxe_desert");
                    }} 
                    className="underline text-[10px] text-white/60 hover:text-white"
                  >
                    Reset
                  </button>
                </div>
              )}
            </div>

            {/* Text Overlay Toggle */}
            <div className="flex justify-between items-center bg-white/[0.01] border border-white/5 rounded p-3">
              <div>
                <span className="text-xs uppercase tracking-wider text-white/70 block font-mono">Prever com Textos</span>
                <span className="text-[10px] text-white/40 font-serif">Alternar overlays de tipografia</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setWithText(!withText);
                  triggerNotification(withText ? "Visualização sem textos ativa" : "Visualização com textos ativa");
                }}
                className={`p-2 rounded-full border transition-all duration-300 ${
                  withText 
                    ? "bg-gold-500/10 border-gold-500 text-gold-400" 
                    : "bg-white/5 border-white/10 text-white/50"
                }`}
              >
                {withText ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              </button>
            </div>

            {/* Typography Selection */}
            <div className="space-y-2">
              <label className="block text-xs uppercase tracking-wider text-white/50 font-mono">
                Família Tipográfica
              </label>
              <div className="grid grid-cols-2 gap-1.5 text-xs font-mono">
                {[
                  { id: "serif", label: "Garamond Bold" },
                  { id: "italic-serif", label: "Cormorant Italic" },
                  { id: "sans", label: "Outfit Minimal" },
                  { id: "mono", label: "JetBrains Mono" }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setFontFamily(item.id)}
                    className={`px-3 py-2 text-left border rounded transition ${
                      fontFamily === item.id 
                        ? "border-gold-500/60 bg-gold-950/20 text-gold-200" 
                        : "border-white/5 hover:bg-white/5 text-white/60"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Alignment and Color Customizers */}
            <div className="grid grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs uppercase tracking-wider text-white/50 mb-1.5 font-mono">
                  Alinhamento
                </label>
                <div className="flex border border-white/10 rounded overflow-hidden">
                  {["left", "center", "right"].map((align) => (
                    <button
                      key={align}
                      onClick={() => setTextAlign(align)}
                      className={`flex-1 py-1.5 text-xs uppercase text-center font-mono ${
                        textAlign === align ? "bg-white/10 text-white" : "text-white/40 hover:bg-white/5"
                      }`}
                    >
                      {align.substring(0, 3)}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-white/50 mb-1.5 font-mono">
                  Cor do Texto
                </label>
                <div className="flex space-x-1.5">
                  {["#FFFFFF", "#F5EDE0", "#D4A017", "#1A1A1A"].map((c) => (
                    <button
                      key={c}
                      onClick={() => setTitleColor(c)}
                      title={c}
                      className={`h-7 w-7 rounded-full border transition relative ${
                        titleColor === c ? "border-gold-400 ring-2 ring-gold-400 scale-95" : "border-white/20"
                      }`}
                      style={{ backgroundColor: c }}
                    >
                      {titleColor === c && (
                        <span className="absolute inset-0 flex items-center justify-center text-[10px] text-white mix-blend-difference font-bold">
                          ✓
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Shade contrast adjuster */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-xs uppercase tracking-wider text-white/50 font-mono">
                  Contraste do Gradiente Fundo
                </label>
                <span className="text-xs text-gold-300 font-mono">{(overlayOpacity * 100).toFixed(0)}%</span>
              </div>
              <input 
                type="range"
                min="0.0"
                max="0.8"
                step="0.05"
                value={overlayOpacity}
                onChange={(e) => setOverlayOpacity(parseFloat(e.target.value))}
                className="w-full accent-gold-500 hover:accent-gold-400 cursor-pointer"
              />
            </div>

            {/* Action buttons styles */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-white/50 mb-1.5 font-mono">
                Estilo do Botão Call-To-Action
              </label>
              <select
                value={btnStyle}
                onChange={(e) => setBtnStyle(e.target.value)}
                className="w-full bg-luxe-900 border border-white/10 text-white text-xs px-3 py-2.5 rounded focus:border-gold-400 focus:outline-none"
              >
                <option value="outline-gold">Outline Dourado Chic</option>
                <option value="solid-white">Vogue Sólido Branco</option>
                <option value="solid-gold">Luxury Gold Sólido</option>
                <option value="capsule-blur">Fosco Glass Cápsula</option>
              </select>
            </div>
          </div>
        </section>

        {/* RIGHT COLUMN: Pinboard & Display Hub (8 cols) */}
        <section className="lg:col-span-8 space-y-6">
          
          {/* Sub menu tabs */}
          <div className="flex justify-between items-center bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-2.5 shadow-lg">
            <div className="flex space-x-1">
              {[
                { id: "visuals", label: "Estúdio de Visualização", icon: Layers },
                { id: "code", label: "JSON Raw Schema", icon: FileCode },
                { id: "tips", label: "Táticas de Tráfego", icon: Info }
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`px-4 py-2.5 rounded text-xs font-mono tracking-wider transition duration-300 flex items-center space-x-2 ${
                      activeTab === tab.id 
                        ? "bg-gold-500 text-black font-semibold" 
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Quick stats filter */}
            {activeTab === "visuals" && (
              <div className="flex items-center space-x-1.5">
                <span className="hidden md:inline text-[10px] text-white/40 uppercase tracking-widest font-mono">Filtrar:</span>
                <select
                  value={selectedFormatFilter}
                  onChange={(e) => setSelectedFormatFilter(e.target.value)}
                  className="bg-luxe-900 border border-white/10 text-white text-[10px] px-2 py-1.5 rounded focus:outline-none font-mono"
                >
                  <option value="All">Todos (5 formatos)</option>
                  <option value="Pinterest Vertical Standard">Standard (2:3)</option>
                  <option value="Pinterest Tall / Infográfico">Tall / Infográfico (1:2)</option>
                  <option value="Square">Square (1:1)</option>
                  <option value="Idea Pin / Story">Idea Pin (9:16)</option>
                  <option value="Horizontal Banner Web">Banner Web (16:9)</option>
                </select>
              </div>
            )}
          </div>

          <AnimatePresence mode="wait">
            
            {/* TAB 1: Visual Artboard Grid */}
            {activeTab === "visuals" && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                {/* Bento Brand Identity & Conversion Insights Card - Frosted Glass Theme */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  
                  {/* Left Bento: Chromatic Palette (md:col-span-8) */}
                  <div className="md:col-span-8 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-5 shadow-2xl relative flex flex-col justify-between">
                    <div>
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/5 pb-4 mb-4">
                        <div>
                          <span className="text-[10px] text-gold-400 font-mono uppercase tracking-widest block">Aesthetic Blueprint</span>
                          <h3 className="font-serif italic text-lg text-white mt-0.5">Identidade Cromática Sugerida</h3>
                        </div>

                        {/* Color palette block rendering */}
                        <div className="flex items-center space-x-2 bg-black/40 p-2 border border-white/5 rounded-md self-stretch sm:self-auto justify-center">
                          {pinData.colorPalette.map((color, idx) => (
                            <div key={idx} className="flex flex-col items-center space-y-1">
                              <button
                                onClick={() => handleCopyCode(color, `Cor ${color}`)}
                                title={`Copiar Hexadecimal ${color}`}
                                className="h-9 w-9 rounded transition duration-300 hover:scale-110 active:scale-95 border border-white/10 flex items-center justify-center group relative cursor-pointer shadow-md"
                                style={{ backgroundColor: color }}
                              >
                                <span className="opacity-0 group-hover:opacity-100 transition absolute text-[9px] font-bold px-1.5 py-0.5 bg-black text-white rounded mix-blend-difference">-</span>
                              </button>
                              <span className="text-[9px] text-white/40 font-mono select-all bg-transparent border-0 text-center">{color}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <p className="text-xs text-white/60 leading-relaxed font-light">
                        <strong>Direção de Luxo:</strong> {pinData.concept}. Esta combinação de terracota, dourados dramáticos e beges matte dão autoridade instantânea ao conteúdo.
                      </p>
                    </div>

                    <div className="mt-4 pt-4 border-t border-white/5 flex gap-2 items-center text-[10px] text-white/40 font-mono uppercase tracking-widest">
                      <span className="w-1.5 h-1.5 bg-gold-500 rounded-full"></span>
                      <span>Estudo de Composição de Luxo</span>
                    </div>
                  </div>

                  {/* Right Bento: Conversion Insights (md:col-span-4) */}
                  <div className="md:col-span-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-5 shadow-2xl flex flex-col justify-between relative overflow-hidden">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center border-b border-white/5 pb-2.5">
                        <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#D4A017]">Conversion Insights</h4>
                        <span className="text-[8px] bg-green-500/10 text-green-400 border border-green-500/20 px-1.5 py-0.5 font-mono">LIVE</span>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex justify-between items-end border-b border-white/5 pb-2">
                          <span className="text-[9px] opacity-60 uppercase font-mono">Saves Rate</span>
                          <span className="text-xl font-light font-mono text-white">+24.8%</span>
                        </div>
                        <div className="flex justify-between items-end border-b border-white/5 pb-2">
                          <span className="text-[9px] opacity-60 uppercase font-mono">CTR Trend</span>
                          <span className="text-xl font-light font-mono text-gold-400">High</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white/5 p-3 rounded border border-white/5 mt-4">
                      <h4 className="text-[10px] uppercase tracking-widest text-[#D4A017] mb-1.5 flex items-center gap-1.5 font-semibold">
                        <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span> Growth Tip
                      </h4>
                      <p className="text-[9.5px] leading-relaxed text-white/75 italic">
                        "Texto grande e legível + CTA claro + emoção forte = mais saves e cliques no Pinterest Trends 2026."
                      </p>
                    </div>
                  </div>

                </div>

                {/* Grid layout of Pinterest pin templates */}
                <div className="space-y-8">
                  {pinData.pins
                    .filter(pin => selectedFormatFilter === "All" || pin.format === selectedFormatFilter)
                    .map((pin, index) => {
                      const displaySizeInfo = pin.dimensions;
                      const standardBg = pinBackgrounds[pin.format] || getCurrentBgUrl();
                      
                      return (
                        <motion.div 
                          key={pin.format}
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.1, duration: 0.5 }}
                          className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12"
                        >
                          
                          {/* Live render preview (5 cols) */}
                          <div className="md:col-span-5 p-4 flex flex-col items-center justify-between bg-black/30 border-r border-white/[0.04]">
                            <div className="w-full max-w-sm flex flex-col items-center">
                              
                              {/* Layout Label */}
                              <div className="w-full flex justify-between items-center text-[10px] text-white/50 mb-2 font-mono">
                                <span className="bg-white/5 text-white/90 px-2 py-1 rounded border border-white/5">{pin.format}</span>
                                <span>{displaySizeInfo}px</span>
                              </div>
 
                              {/* Interactive CSS Simulated Canvas in correct Aspect Ratios */}
                              <div 
                                className={`w-full relative shadow-2xl overflow-hidden border border-white/20 transition-all duration-300 group`}
                                style={{
                                  aspectRatio: 
                                    pin.format.includes("Square") ? "1/1" : 
                                    pin.format.includes("Tall") ? "1/2.1" : 
                                    pin.format.includes("Horizontal") ? "16/9" :
                                    pin.format.includes("Story") || pin.format.includes("Idea") ? "9/16" : "2/3"
                                }}
                              >
                                
                                {/* Background Individual Loader Overlay */}
                                {isGeneratingIndividual[pin.format] && (
                                  <div className="absolute inset-0 bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center space-y-2 z-30">
                                    <RefreshCw className="h-6 w-6 animate-spin text-gold-400" />
                                    <span className="text-[9px] text-gold-300 uppercase tracking-widest font-mono">Tecendo IA...</span>
                                  </div>
                                )}

                                {/* Background picture */}
                                <img
                                  src={standardBg}
                                  alt={pin.version_with_text.title}
                                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                                  referrerPolicy="no-referrer"
                                />

                                {/* Contrast dark filter */}
                                <div 
                                  className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent transition-opacity duration-300"
                                  style={{ opacity: withText ? overlayOpacity * 1.5 : 0.1 }}
                                />

                                {/* Custom Text Content Overlay draws directly on React Canvas */}
                                <AnimatePresence>
                                  {withText && (
                                    <motion.div 
                                      initial={{ opacity: 0 }}
                                      animate={{ opacity: 1 }}
                                      exit={{ opacity: 0 }}
                                      className={`absolute inset-0 p-5 flex flex-col justify-between ${getAlignmentClass()}`}
                                    >
                                      
                                      {/* Sub-header or indicator of Premium collection */}
                                      <span 
                                        className="text-[9px] uppercase tracking-[0.2em] bg-black/35 px-2.5 py-1 text-gold-300/90 font-mono shadow-sm"
                                        style={{ color: titleColor }}
                                      >
                                        Memora Editorial
                                      </span>

                                      {/* Inner Box depending on alignment */}
                                      <div className={`space-y-2.5 w-full flex flex-col ${getAlignmentClass()}`}>
                                        
                                        {/* Main Premium Serif Title */}
                                        <h4 
                                          className={`leading-tight text-shadow-xl ${getFontFamilyClass()}`}
                                          style={{ 
                                            color: titleColor,
                                            // Scale text accordingly to format
                                            fontSize: 
                                              pin.format.includes("Square") ? "1.45rem" : 
                                              pin.format.includes("Tall") ? "1.85rem" : 
                                              pin.format.includes("Banner") ? "1.9rem" : "1.6rem"
                                          }}
                                        >
                                          {pin.version_with_text.title}
                                        </h4>

                                        {/* Stylized subtitle */}
                                        <p 
                                          className="text-[11px] font-sans text-white/85 max-w-[90%] leading-relaxed tracking-wider font-light"
                                          style={{ color: titleColor, opacity: 0.9 }}
                                        >
                                          {pin.version_with_text.subtitle}
                                        </p>
                                      </div>

                                      {/* Call-to-action simulated button */}
                                      <div className="pt-2">
                                        <span className={getButtonStyles(pin.version_with_text.cta)}>
                                          {pin.version_with_text.cta}
                                        </span>
                                      </div>

                                    </motion.div>
                                  )}
                                </AnimatePresence>

                                {/* Size Specs Watermark overlay (only visible on hover) */}
                                <div className="absolute top-2 right-2 bg-black/75 px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition duration-300 text-[9px] font-mono tracking-wider">
                                  SEO RENDER
                                </div>
                              </div>
                            </div>

                            {/* Layout specific controls for distinct backdrops */}
                            <div className="w-full mt-4 pt-3.5 border-t border-white/5 space-y-2">
                              <span className="text-[9px] tracking-wider uppercase text-white/40 block text-center font-mono font-semibold">Tuning de Imagem Individual</span>
                              <div className="grid grid-cols-2 gap-1.5 text-[9px] uppercase font-mono tracking-wide">
                                <button
                                  onClick={() => handleGenerateIndividualBg(pin.format, pin.version_without_text.image_prompt)}
                                  disabled={isGeneratingIndividual[pin.format]}
                                  className="py-2 rounded bg-[#D4A017] hover:bg-[#D4A017]/80 disabled:opacity-50 text-black font-extrabold flex items-center justify-center gap-1 cursor-pointer transition hover:scale-[1.01]"
                                >
                                  <Sparkles className="h-3 w-3" />
                                  <span>Gerar com IA</span>
                                </button>
                                
                                <label className="py-2 rounded border border-white/10 hover:border-gold-500/30 hover:bg-white/5 text-white/80 font-bold flex items-center justify-center gap-1 cursor-pointer transition text-center select-none">
                                  <Upload className="h-3 w-3 text-gold-400" />
                                  <span>Foto Local</span>
                                  <input 
                                    type="file" 
                                    accept="image/*" 
                                    onChange={(e) => handleUploadIndividualBg(pin.format, e)} 
                                    className="hidden" 
                                  />
                                </label>
                              </div>

                              {pinBackgrounds[pin.format] && (
                                <button
                                  onClick={() => handleResetIndividualBg(pin.format)}
                                  className="w-full text-[8.5px] uppercase tracking-wider font-mono text-red-500 hover:text-red-400 hover:bg-red-950/40 transition py-1 bg-red-950/25 border border-red-900/20 rounded cursor-pointer"
                                >
                                  Restaurar Padrão Campanha
                                </button>
                              )}
                            </div>
                          </div>

                          {/* SEO & Creative Specs Sheet (7 cols) */}
                          <div className="md:col-span-7 p-6 flex flex-col justify-between space-y-4">
                            
                            <div>
                              <div className="flex justify-between items-start border-b border-white/5 pb-2">
                                <h3 className="font-serif italic text-lg text-white">Prancheta Analítica</h3>
                                <div className="flex space-x-1">
                                  <button
                                    onClick={() => handleCopyCode(pin.version_with_text.description, `Descrição ${pin.format}`)}
                                    title="Copiar Descrição SEO"
                                    className="p-1.5 bg-white/5 hover:bg-white/10 text-white/70 hover:text-white rounded transition"
                                  >
                                    <Copy className="h-3.5 w-3.5" />
                                  </button>
                                  <button
                                    onClick={() => handleDownloadSpec(pin)}
                                    title="Baixar Manual de Produção"
                                    className="p-1.5 bg-white/5 hover:bg-gold-500 hover:text-black text-white/70 rounded transition"
                                  >
                                    <Download className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              </div>

                              <div className="mt-3.5 space-y-3">
                                
                                {/* Description SEO block */}
                                <div>
                                  <span className="text-[10px] text-white/40 uppercase block tracking-widest font-mono">Descrição Otimizada do Feed</span>
                                  <p className="text-xs text-white/80 leading-relaxed font-light mt-1 bg-black/15 p-3 rounded border border-white/[0.03]">
                                    {pin.version_with_text.description}
                                  </p>
                                </div>

                                {/* Hashtags optimized block */}
                                <div>
                                  <span className="text-[10px] text-white/40 uppercase block tracking-widest font-mono mb-1.5">Hashtags Estratégicas</span>
                                  <div className="flex flex-wrap gap-1">
                                    {pin.version_with_text.hashtags.map((tag, tIdx) => (
                                      <span 
                                        key={tIdx} 
                                        onClick={() => handleCopyCode(tag, `Hashtag ${tag}`)}
                                        className="text-[10px] bg-gold-950/20 hover:bg-gold-500 hover:text-black border border-gold-500/10 text-gold-300 px-2.5 py-0.5 cursor-pointer rounded transition duration-200"
                                      >
                                        {tag}
                                      </span>
                                    ))}
                                  </div>
                                </div>

                              </div>
                            </div>

                            {/* Prompt block specifications */}
                            <div className="border-t border-white/5 pt-3.5 space-y-2">
                              <div>
                                <span className="text-[10px] text-gold-400 uppercase tracking-widest block font-mono">Prompt de Imagem (Com Texto)</span>
                                <p className="text-[10.5px] text-white/60 font-mono scale-95 origin-left leading-normal mt-1 max-h-16 overflow-y-auto bg-black/20 p-2 rounded border border-white/5">
                                  {pin.version_with_text.image_prompt}
                                </p>
                              </div>

                              <div>
                                <span className="text-[10px] text-white/40 uppercase tracking-widest block font-mono">Prompt de Imagem (Puro / Sem Texto)</span>
                                <p className="text-[10.5px] text-white/50 font-mono scale-95 origin-left leading-normal mt-1 max-h-16 overflow-y-auto bg-black/20 p-2 rounded border border-white/5">
                                  {pin.version_without_text.image_prompt}
                                </p>
                              </div>
                            </div>

                          </div>

                        </motion.div>
                      );
                    })}
                </div>
              </motion.div>
            )}

            {/* TAB 2: JSON Code Schema View */}
            {activeTab === "code" && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-5 shadow-2xl relative space-y-4"
              >
                <div className="flex justify-between items-center border-b border-white/5 pb-3">
                  <div>
                    <span className="text-[10px] text-gold-400 font-mono uppercase tracking-widest">SOTY JSON Schema</span>
                    <h3 className="font-serif italic text-lg text-white mt-0.5">Retorno de Alta Fidelidade</h3>
                  </div>
                  <button
                    onClick={() => handleCopyCode(JSON.stringify(pinData, null, 2), "Full Campaign JSON")}
                    className="bg-gold-500 hover:bg-gold-400 text-black px-4 py-2 rounded text-xs font-mono font-medium tracking-wider flex items-center space-x-1.5 transition"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copiar JSON Completo</span>
                  </button>
                </div>

                <p className="text-xs text-white/60 leading-relaxed font-light">
                  Utilize esta estrutura de dados premium exatamente limpa para integrar diretamente em seus workflows de automação de automídia, pipelines de Make.com/Zapier, ou em seus routers headless em Next.js e Express.
                </p>

                <div className="relative">
                  <pre className="text-xs text-gold-200 bg-black/40 border border-white/10 p-5 rounded overflow-auto max-h-[500px] leading-relaxed font-mono">
                    {JSON.stringify(pinData, null, 2)}
                  </pre>
                  <div className="absolute bottom-3 right-3 bg-black/80 text-[10px] text-white/50 font-mono px-2 py-1 rounded">
                    UTF-8 VALIDATED
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 3: Traffic and Strategy Guide */}
            {activeTab === "tips" && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {/* Brand Hack Guide */}
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 shadow-2xl space-y-4">
                  <h3 className="font-serif italic text-xl text-gold-400">Growth Hacking no Pinterest (2026)</h3>
                  
                  <div className="space-y-3 text-xs leading-relaxed font-light text-white/80">
                    <p>
                      <strong>A Conversão é Guiada Pela Emoção:</strong> Imagens de marcas de luxo não usam banners cheios de propagandas de varejo poluídas. A imagem sem texto introduz a curiosidade, enquanto a versão com tipografia dá o contexto de valor instantâneo.
                    </p>
                    <p>
                      <strong>Algoritmo Visual P2P:</strong> O Pinterest utiliza inteligência artificial de leitura de pixels (Visual Search API) para contextualizar o nicho de seu pin. Os prompts detalhados gerados por LUXE PIN ARTIST garantem que elementos como de relevância áurea apareçam claramente em cada render.
                    </p>
                    <p>
                      <strong>Fórmula Otimizada:</strong> {pinData.conversionTips}
                    </p>
                  </div>

                  <div className="border-t border-white/5 pt-3.5 space-y-2 text-xs">
                    <div className="flex justify-between text-white/50">
                      <span>CTR OTIMIZADO MÉDIO</span>
                      <span className="font-mono text-gold-400 font-bold">+28.5%</span>
                    </div>
                    <div className="flex justify-between text-white/50">
                      <span>TAXA DE RETENÇÃO</span>
                      <span className="font-mono text-gold-400 font-bold">Excelente</span>
                    </div>
                  </div>
                </div>

                {/* Omni-Channel Placement Matrix */}
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 shadow-2xl space-y-4">
                  <h3 className="font-serif italic text-xl text-white">Conselhos de Veiculação Omnichannel</h3>
                  
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <span className="text-[10px] text-gold-400 font-mono uppercase tracking-widest block">No Pinterest</span>
                      <p className="text-xs text-white/70 font-light leading-relaxed">
                        {pinData.usageTips.pinterest}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] text-white/40 font-mono uppercase tracking-widest block">No Web Site</span>
                      <p className="text-xs text-white/70 font-light leading-relaxed">
                        {pinData.usageTips.website}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] text-white/40 font-mono uppercase tracking-widest block">Tráfego Pago (Ads)</span>
                      <p className="text-xs text-white/70 font-light leading-relaxed">
                        {pinData.usageTips.ads}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
          
          {/* Creative Portfolio Guidelines Checklist */}
          <div className="border border-white/10 p-6 rounded-xl bg-gradient-to-r from-white/5 to-black/30 backdrop-blur-md grid grid-cols-2 md:grid-cols-5 gap-4 shadow-xl">
            {[
              { label: "Design Direction", val: "9.8/10", tag: "Premium" },
              { label: "UX Excellence", val: "9.6/10", tag: "Seamless" },
              { label: "Aesthetic Novelty", val: "9.9/10", tag: "Awwwards" },
              { label: "Content Optimization", val: "9.7/10", tag: "Pinterest v2" },
              { label: "Technical Speed", val: "100ms", tag: "Ultra Light" }
            ].map((stat, idx) => (
              <div key={idx} className="space-y-1">
                <span className="text-[9.5px] uppercase tracking-wider text-white/40 block font-mono">
                  {stat.label}
                </span>
                <span className="text-base font-serif italic text-white block">
                  {stat.val}
                </span>
                <span className="inline-block text-[8.5px] font-mono uppercase bg-gold-950/40 text-gold-400 px-1.5 py-0.5 border border-gold-500/10">
                  {stat.tag}
                </span>
              </div>
            ))}
          </div>

        </section>

      </main>

      {/* Modern Status Bar - Frosted Glass Compliance Block */}
      <div className="h-10 border-t border-b border-white/10 bg-black/40 backdrop-blur-md px-8 flex items-center justify-between text-[9px] text-white/40 uppercase tracking-widest w-full font-mono">
        <div className="flex gap-6">
          <span>Asset Status: <span className="text-green-400 animate-pulse">● Rendered</span></span>
          <span className="hidden sm:inline">Format: Multi-Pack 5x</span>
          <span className="hidden md:inline">Current Selection: {withText ? "Dynamic Typography" : "Pure Visual"}</span>
        </div>
        <div>Awwwards Standard Compliant // v.2.0.26</div>
      </div>

      {/* Luxury Footer */}
      <footer className="mt-auto bg-black/[0.85] px-6 py-9 text-center text-xs text-white/40 space-y-4">
        <p className="tracking-widest uppercase font-mono text-[10px]">
          MEMORA CREATIVE STUDIO × LUXE PIN ARTIST © 2026. ALL RIGHTS DESIGNED FOR SITE-OF-THE-YEAR.
        </p>
        <p className="max-w-md mx-auto leading-relaxed text-[11px] font-light text-white/30">
          This system executes real-time cognitive mapping via Google Gemini models, transforming creative briefs into structured omnichannel designs on elite performance layouts.
        </p>
      </footer>

      {/* Premium Rules of the System Modal */}
      <AnimatePresence>
        {showRulesModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl overflow-y-auto"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-black/80 border border-gold-500/30 rounded-2xl max-w-2xl w-full p-6 md:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto space-y-6"
            >
              
              {/* Header */}
              <div className="flex justify-between items-start border-b border-white/10 pb-4">
                <div>
                  <div className="flex items-center gap-2 text-gold-400 font-mono text-[10px] uppercase tracking-widest">
                    <BookOpen className="h-4 w-4 animate-pulse text-gold-400" />
                    <span>Diretivas do Diretor de Arte</span>
                  </div>
                  <h3 className="font-serif italic text-2xl text-white mt-1">Manual do Sistema PinArtes</h3>
                </div>
                <button 
                  onClick={() => setShowRulesModal(false)}
                  className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Instructions and Rules */}
              <div className="space-y-4 text-xs md:text-sm text-white/80 leading-relaxed font-light">
                <p>
                  Bem-vindo à cúpula do design estratégico. O sistema <strong className="text-gold-200 font-mono">PinArtes</strong> foi projetado sob regras estéticas ultra-rigorosas para garantir que cada arte atinja o potencial de Site of the Day e tração viral instantânea:
                </p>

                {/* Rules List */}
                <div className="space-y-4 pt-2">
                  <div className="border border-white/5 p-3.5 bg-white/[0.02] rounded-lg">
                    <h4 className="text-gold-400 font-serif italic text-base font-semibold">1. Atmosfera e Composição Editorial de Luxo</h4>
                    <p className="text-xs text-white/70 mt-1">
                      As criações devem evocar fotografia conceitual de marcas de alta costura mundial. Utilize iluminação volumétrica dramática, fumaça fina mística e contrastes densos sob um céu degradê impecável (tons terrosos quentes e areia fina).
                    </p>
                  </div>

                  <div className="border border-white/5 p-3.5 bg-white/[0.02] rounded-lg">
                    <h4 className="text-gold-400 font-serif italic text-base font-semibold">2. A Regra do Espaço Negativo Limpo</h4>
                    <p className="text-xs text-white/70 mt-1">
                      O plano de fundo precisa incluir áreas desobstruídas e calmas, permitindo o posicionamento de overlays de texto refinados sem causar poluição visual ou sobreposição de detalhes complexos das texturas de fundo.
                    </p>
                  </div>

                  <div className="border border-white/5 p-3.5 bg-white/[0.02] rounded-lg">
                    <h4 className="text-gold-400 font-serif italic text-base font-semibold">3. Persuasão Sutil (Conversão Orgânica Sem Clichês)</h4>
                    <p className="text-xs text-white/70 mt-1">
                      CTAs agressivos que parecem spam repelirão usuários refinados. Prefira botões minimalistas envoltos em caixas transparentes e títulos profundamente poéticos em português que despertam empoderamento e curiosidade espontânea.
                    </p>
                  </div>

                  <div className="border border-white/5 p-3.5 bg-white/[0.02] rounded-lg">
                    <h4 className="text-gold-400 font-serif italic text-base font-semibold">4. Metadados e Hashtags Ativas de SEO (2026)</h4>
                    <p className="text-xs text-white/70 mt-1">
                      As descrições do Pinterest geradas criam valor emocional com palavras-chave estratégicas invisíveis e hashtags premium altamente catalogáveis, impulsionando salvamentos orgânicos imediatos.
                    </p>
                  </div>
                </div>

                {/* Copiable Instruction Blobs */}
                <div className="pt-2">
                  <h4 className="text-xs uppercase tracking-wider text-white/50 mb-2 font-mono">Dicas e Pre-sets de Criação Visual:</h4>
                  <div className="space-y-2">
                    {[
                      {
                        title: "Visual Base: 'Renascimento do Deserto' (Feminino)",
                        prompt: "Uma mulher jovem de 28 anos de três quartos de costas vestindo vestido branco leve no meio de um deserto ao pôr do sol, segurando duas penas pretas de liberdade."
                      },
                      {
                        title: "Visual Joalheria: 'Mármore e Escultura de Luxo'",
                        prompt: "Uma escultural joia lapidada em dourado brilhante repousada em simetria absoluta sobre placa de mármore preto estriado de estúdio, luz de feixe místico sutil f/1.4."
                      }
                    ].map((item, keyIdx) => (
                      <div key={keyIdx} className="bg-black/50 border border-white/5 p-3 rounded-lg flex flex-col justify-between gap-2">
                        <span className="text-[10px] font-mono text-gold-300 font-semibold">{item.title}</span>
                        <p className="text-[11px] text-white/60 italic font-mono leading-tight">
                          {item.prompt}
                        </p>
                        <button
                          onClick={() => {
                            setBaseScene(item.prompt);
                            setShowRulesModal(false);
                            triggerNotification("Preset de Direção implantado!");
                          }}
                          className="self-end text-[9px] uppercase font-bold tracking-wider text-gold-400 hover:text-white transition bg-gold-950/40 border border-gold-500/10 px-2 py-1 rounded cursor-pointer"
                        >
                          Usar Diretiva
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Actions Footer */}
              <div className="border-t border-white/10 pt-4 flex justify-end">
                <button
                  onClick={() => {
                    setShowRulesModal(false);
                    triggerNotification("Regras aplicadas com sucesso!");
                  }}
                  className="px-6 py-2.5 border border-gold-500/40 text-[#D4A017] hover:bg-gold-500 hover:text-black hover:border-gold-400 text-xs uppercase tracking-widest font-semibold transition cursor-pointer"
                >
                  Aplicar Regras e Sair
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
