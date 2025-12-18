import { Button } from "@/components/ui/button";
import { ChevronDown, Shield, Clock, Zap, Lock } from "lucide-react";
import { useState, useRef } from "react";

/**
 * Design Philosophy: Minimalist Therapeutic
 * - Clean, spacious layout with generous whitespace
 * - Terracotta accent color (#C67C4E) for natural, warm feeling
 * - Poppins for headlines (bold, confident), Inter for body (readable, calm)
 * - Smooth animations and transitions (300-400ms)
 * - Asymmetric layout with clear hierarchy
 * - Mobile-first responsive design with optimized spacing
 */

export default function Home() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const priceRef = useRef<HTMLDivElement>(null);

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  const scrollToPrice = () => {
    priceRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const faqItems = [
    {
      question: "Isso substitui médico ou tratamento?",
      answer:
        "Não. Este material não substitui acompanhamento médico. Se você tem condições de saúde específicas, consulte seu médico antes de começar.",
    },
    {
      question: "Preciso fazer exercício?",
      answer:
        "Não. O protocolo não exige treino. É um material focado em aplicação prática e observação do corpo.",
    },
    {
      question: "Preciso tomar cápsulas?",
      answer:
        "Não. O protocolo utiliza preparo simples com ingredientes naturais que você pode encontrar facilmente.",
    },
    {
      question: "Posso usar continuamente?",
      answer:
        "Não. O uso é feito em ciclos curtos, com pausa obrigatória. Isso é importante para o corpo se recuperar.",
    },
    {
      question: "Quanto tempo leva para ver resultados?",
      answer:
        "O protocolo dura 7 dias. Algumas pessoas relatam mudanças já nos primeiros dias, mas cada corpo responde de forma diferente.",
    },
    {
      question: "Existe garantia?",
      answer:
        "Sim. Se você acessar o material e perceber que ele não é para você, pode solicitar reembolso dentro do prazo da plataforma.",
    },
  ];

  const modules = [
    {
      number: "0",
      title: "Boas-vindas",
      description: "Orientação calma e como usar o material",
    },
    {
      number: "1",
      title: "Plausibilidade",
      description: "Por que isso faz sentido e não é milagre",
    },
    {
      number: "2",
      title: "Diagnóstico",
      description: "Por que o corpo para de responder",
    },
    {
      number: "3",
      title: "O Protocolo",
      description: "O que usar, como preparar e como tomar",
    },
    {
      number: "4",
      title: "Segurança e Continuidade",
      description: "Contraindicações, pausa e próximos passos",
    },
  ];

  const forWho = [
    "Sente o corpo pesado mesmo sem doença",
    "Acorda cansado mesmo dormindo",
    "Já tentou 'começar' várias vezes e travou",
    "Não quer academia, dieta ou pressão agora",
    "Quer um primeiro passo possível",
  ];

  const notForWho = [
    "Pessoas com doenças cardíacas",
    "Hipertensos diagnosticados",
    "Diabéticos em uso de medicação",
    "Pessoas com doença renal ou hepática",
    "Gestantes ou lactantes",
    "Quem busca resultados extremos ou rápidos",
  ];

  const canNotice = [
    "Mais clareza em partes do dia",
    "Menos sensação de peso corporal",
    "Disposição mais estável",
    "Menor resistência para pequenas ações",
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: "url(/images/hero-background.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-white/40"></div>
        <div className="relative z-10 max-w-2xl mx-auto px-4 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 md:mb-6 leading-tight">
            Para quem sente que o corpo não responde como antes
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-700 mb-2">
            Sem doença clara.
          </p>
          <p className="text-base sm:text-lg md:text-xl text-gray-700 mb-2">
            Sem energia.
          </p>
          <p className="text-base sm:text-lg md:text-xl text-gray-700 mb-8 md:mb-12">
            Sem disposição para começar de novo do zero.
          </p>
          <Button
            size="lg"
            onClick={scrollToPrice}
            className="w-full sm:w-auto bg-[#C67C4E] hover:bg-[#B86A3D] text-white px-6 md:px-8 py-4 md:py-6 text-base md:text-lg rounded-lg transition-all duration-300"
          >
            Quero acessar o Corpo Que Responde
          </Button>
          <div className="mt-12 md:mt-16 animate-bounce">
            <ChevronDown className="w-6 h-6 text-gray-600 mx-auto" />
          </div>
        </div>
      </section>

      {/* Subheadline Section */}
      <section className="py-12 md:py-20 px-4 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-8 leading-tight">
            Um protocolo natural de 7 dias
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
            Simples e direto, para ajudar o corpo a sair da inércia —{" "}
            <span className="font-semibold">
              sem treino, sem cápsulas e sem pressão.
            </span>
          </p>
        </div>
      </section>

      {/* Context Section (I.A.P.) */}
      <section className="py-12 md:py-20 px-4 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <p className="text-base md:text-lg text-gray-700 mb-6 md:mb-8 leading-relaxed">
            Se você chegou até aqui, provavelmente não está procurando motivação.
          </p>
          <p className="text-base md:text-lg text-gray-700 mb-6 md:mb-8 leading-relaxed">
            Você está procurando algo que:
          </p>
          <ul className="space-y-3 md:space-y-4 mb-10 md:mb-12">
            <li className="flex items-start">
              <span className="text-[#C67C4E] font-bold mr-4 flex-shrink-0">
                •
              </span>
              <span className="text-base md:text-lg text-gray-700">
                Faça sentido
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-[#C67C4E] font-bold mr-4 flex-shrink-0">
                •
              </span>
              <span className="text-base md:text-lg text-gray-700">
                Seja possível aplicar
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-[#C67C4E] font-bold mr-4 flex-shrink-0">
                •
              </span>
              <span className="text-base md:text-lg text-gray-700">
                Não prometa o que não pode entregar
              </span>
            </li>
          </ul>
          <p className="text-base md:text-lg text-gray-700 leading-relaxed">
            O <span className="font-semibold">Corpo Que Responde</span> não foi
            criado para transformar sua vida. Foi criado para{" "}
            <span className="font-semibold">
              testar se o seu corpo ainda responde
            </span>{" "}
            quando é tratado com respeito.
          </p>
        </div>
      </section>

      {/* What is Section */}
      <section className="py-12 md:py-20 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-6 md:mb-12 leading-tight">
            O que é o Corpo Que Responde
          </h2>
          <p className="text-base md:text-lg text-gray-700 mb-6 md:mb-8 leading-relaxed">
            O Corpo Que Responde é um material digital prático, organizado em
            módulos curtos, que ensina:
          </p>
          <ul className="space-y-3 md:space-y-4 mb-10 md:mb-12">
            <li className="flex items-start">
              <span className="text-[#C67C4E] font-bold mr-4 flex-shrink-0">
                •
              </span>
              <span className="text-base md:text-lg text-gray-700">
                Por que o corpo entra em estado de cansaço constante
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-[#C67C4E] font-bold mr-4 flex-shrink-0">
                •
              </span>
              <span className="text-base md:text-lg text-gray-700">
                Por que forçar costuma piorar
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-[#C67C4E] font-bold mr-4 flex-shrink-0">
                •
              </span>
              <span className="text-base md:text-lg text-gray-700">
                Como aplicar um protocolo natural simples e observável
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-[#C67C4E] font-bold mr-4 flex-shrink-0">
                •
              </span>
              <span className="text-base md:text-lg text-gray-700">
                Como identificar sinais reais de resposta do corpo
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-[#C67C4E] font-bold mr-4 flex-shrink-0">
                •
              </span>
              <span className="text-base md:text-lg text-gray-700">
                Quando parar, pausar ou não continuar
              </span>
            </li>
          </ul>
          <div className="bg-gray-50 p-6 md:p-8 rounded-lg">
            <p className="text-base md:text-lg text-gray-700 mb-3 md:mb-4">
              <span className="font-semibold">Não é curso.</span>
            </p>
            <p className="text-base md:text-lg text-gray-700 mb-3 md:mb-4">
              <span className="font-semibold">Não é desafio.</span>
            </p>
            <p className="text-base md:text-lg text-gray-700 mb-3 md:mb-4">
              <span className="font-semibold">Não é promessa.</span>
            </p>
            <p className="text-base md:text-lg text-gray-700">
              É <span className="font-semibold">aplicação prática.</span>
            </p>
          </div>
        </div>
      </section>

      {/* For Who Section */}
      <section className="py-12 md:py-20 px-4 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-6 md:mb-12 leading-tight">
            Para quem é
          </h2>
          <p className="text-base md:text-lg text-gray-700 mb-6 md:mb-8 leading-relaxed">
            Este material é para você que:
          </p>
          <ul className="space-y-3 md:space-y-4 mb-10 md:mb-12">
            {forWho.map((item, index) => (
              <li key={index} className="flex items-start">
                <span className="text-[#C67C4E] font-bold mr-4 flex-shrink-0">
                  ✓
                </span>
                <span className="text-base md:text-lg text-gray-700">
                  {item}
                </span>
              </li>
            ))}
          </ul>
          <p className="text-base md:text-lg text-gray-700 font-semibold">
            Se você se reconhece aqui, continue.
          </p>
        </div>
      </section>

      {/* Not For Who Section */}
      <section className="py-12 md:py-20 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-6 md:mb-12 leading-tight">
            Para quem não é
          </h2>
          <p className="text-base md:text-lg text-gray-700 mb-6 md:mb-8 leading-relaxed">
            Este material <span className="font-semibold">não é indicado</span>{" "}
            para:
          </p>
          <ul className="space-y-3 md:space-y-4 mb-10 md:mb-12">
            {notForWho.map((item, index) => (
              <li key={index} className="flex items-start">
                <span className="text-red-500 font-bold mr-4 flex-shrink-0">
                  ✕
                </span>
                <span className="text-base md:text-lg text-gray-700">
                  {item}
                </span>
              </li>
            ))}
          </ul>
          <p className="text-base md:text-lg text-gray-700 font-semibold text-red-600">
            Se esse for o seu caso, este material não é para você.
          </p>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-12 md:py-20 px-4 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-6 md:mb-12 leading-tight">
            Como funciona
          </h2>
          <p className="text-base md:text-lg text-gray-700 mb-6 md:mb-8 leading-relaxed">
            O protocolo atua em três pontos básicos:
          </p>
          <div className="space-y-4 md:space-y-6 mb-10 md:mb-12">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-10 w-10 md:h-12 md:w-12 rounded-lg bg-[#C67C4E] text-white font-bold text-sm md:text-base">
                  1
                </div>
              </div>
              <div className="ml-3 md:ml-4">
                <h3 className="text-base md:text-xl font-semibold text-gray-900">
                  Circulação
                </h3>
              </div>
            </div>
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-10 w-10 md:h-12 md:w-12 rounded-lg bg-[#C67C4E] text-white font-bold text-sm md:text-base">
                  2
                </div>
              </div>
              <div className="ml-3 md:ml-4">
                <h3 className="text-base md:text-xl font-semibold text-gray-900">
                  Inflamação leve
                </h3>
              </div>
            </div>
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-10 w-10 md:h-12 md:w-12 rounded-lg bg-[#C67C4E] text-white font-bold text-sm md:text-base">
                  3
                </div>
              </div>
              <div className="ml-3 md:ml-4">
                <h3 className="text-base md:text-xl font-semibold text-gray-900">
                  Ritmo corporal
                </h3>
              </div>
            </div>
          </div>
          <p className="text-base md:text-lg text-gray-700 mb-4 leading-relaxed">
            <span className="font-semibold">Não cria energia artificial.</span>{" "}
            Remove bloqueios simples.
          </p>
          <p className="text-base md:text-lg text-gray-700 leading-relaxed">
            Você aplica por 7 dias, observa, pausa e decide.
          </p>
        </div>
      </section>

      {/* What You Receive Section */}
      <section className="py-12 md:py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-6 md:mb-12 leading-tight">
            O que você recebe
          </h2>
          <p className="text-base md:text-lg text-gray-700 mb-8 md:mb-12 leading-relaxed">
            Ao acessar o Corpo Que Responde, você recebe:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 mb-10 md:mb-12">
            {modules.map((module) => (
              <div
                key={module.number}
                className="border border-gray-200 rounded-lg p-4 md:p-6 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 md:h-16 md:w-16 rounded-lg bg-[#C67C4E] text-white font-bold text-lg md:text-2xl">
                      {module.number}
                    </div>
                  </div>
                  <div className="ml-3 md:ml-4">
                    <h3 className="text-base md:text-xl font-bold text-gray-900 mb-1 md:mb-2">
                      {module.title}
                    </h3>
                    <p className="text-sm md:text-base text-gray-700">
                      {module.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-base md:text-lg text-gray-700 leading-relaxed">
            Todo o conteúdo é em formato digital, para leitura simples e
            aplicação imediata.
          </p>
        </div>
      </section>

      {/* What You Can Notice Section */}
      <section className="py-12 md:py-20 px-4 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-6 md:mb-12 leading-tight">
            O que você pode perceber
          </h2>
          <p className="text-base md:text-lg text-gray-700 mb-6 md:mb-8 leading-relaxed">
            Algumas pessoas relatam:
          </p>
          <ul className="space-y-3 md:space-y-4 mb-10 md:mb-12">
            {canNotice.map((item, index) => (
              <li key={index} className="flex items-start">
                <span className="text-[#C67C4E] font-bold mr-4 flex-shrink-0">
                  •
                </span>
                <span className="text-base md:text-lg text-gray-700">
                  {item}
                </span>
              </li>
            ))}
          </ul>
          <div className="bg-white p-6 md:p-8 rounded-lg border border-gray-200">
            <p className="text-base md:text-lg text-gray-700 mb-3 md:mb-4">
              <span className="font-semibold">
                Nada é garantido. Cada corpo responde de um jeito.
              </span>
            </p>
            <p className="text-base md:text-lg text-gray-700">
              O objetivo aqui é{" "}
              <span className="font-semibold">observar</span>, não forçar.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section ref={priceRef} className="py-16 md:py-20 px-4 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-4xl font-bold text-gray-900 mb-6 md:mb-8 leading-tight">
            Preço
          </h2>
          <p className="text-base md:text-lg text-gray-700 mb-8 md:mb-12">
            Acesso completo ao{" "}
            <span className="font-semibold">Corpo Que Responde</span> por:
          </p>
          <div className="mb-10 md:mb-12">
            <p className="text-5xl sm:text-6xl md:text-6xl font-bold text-[#C67C4E] mb-3 md:mb-4">
              R$ 57,00
            </p>
            <p className="text-sm md:text-lg text-gray-700">
              Pagamento único. Sem mensalidade. Sem compromisso futuro.
            </p>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-10 md:mb-12">
            <div className="flex flex-col items-center">
              <Shield className="w-6 h-6 md:w-8 md:h-8 text-[#C67C4E] mb-2" />
              <p className="text-xs md:text-sm font-semibold text-gray-900 text-center leading-tight">
                Compra
              </p>
              <p className="text-xs md:text-sm font-semibold text-gray-900 text-center leading-tight">
                Segura
              </p>
            </div>
            <div className="flex flex-col items-center">
              <Clock className="w-6 h-6 md:w-8 md:h-8 text-[#C67C4E] mb-2" />
              <p className="text-xs md:text-sm font-semibold text-gray-900 text-center leading-tight">
                7 dias de
              </p>
              <p className="text-xs md:text-sm font-semibold text-gray-900 text-center leading-tight">
                Garantia
              </p>
            </div>
            <div className="flex flex-col items-center">
              <Zap className="w-6 h-6 md:w-8 md:h-8 text-[#C67C4E] mb-2" />
              <p className="text-xs md:text-sm font-semibold text-gray-900 text-center leading-tight">
                Acesso
              </p>
              <p className="text-xs md:text-sm font-semibold text-gray-900 text-center leading-tight">
                Imediato
              </p>
            </div>
            <div className="flex flex-col items-center">
              <Lock className="w-6 h-6 md:w-8 md:h-8 text-[#C67C4E] mb-2" />
              <p className="text-xs md:text-sm font-semibold text-gray-900 text-center leading-tight">
                Pagamento
              </p>
              <p className="text-xs md:text-sm font-semibold text-gray-900 text-center leading-tight">
                Único
              </p>
            </div>
          </div>

          <Button
            size="lg"
            className="w-full md:w-auto bg-[#C67C4E] hover:bg-[#B86A3D] text-white px-6 md:px-8 py-4 md:py-6 text-base md:text-lg rounded-lg transition-all duration-300"
          >
            Quero acessar o Corpo Que Responde
          </Button>
        </div>
      </section>

      {/* Guarantee Section */}
      <section className="py-12 md:py-20 px-4 bg-gray-50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-6 md:mb-8 leading-tight">
            Garantia
          </h2>
          <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-6 md:mb-8">
            Se você acessar o material e perceber que ele não é para você, pode
            solicitar reembolso dentro do prazo da plataforma.
          </p>
          <p className="text-base md:text-lg text-gray-700 font-semibold">
            Simples. Sem perguntas desnecessárias.
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 md:py-20 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-6 md:mb-12 leading-tight">
            Perguntas frequentes
          </h2>
          <div className="space-y-3 md:space-y-4">
            {faqItems.map((item, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-4 md:px-6 py-3 md:py-4 flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
                >
                  <span className="text-base md:text-lg font-semibold text-gray-900 text-left">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 md:w-5 md:h-5 text-[#C67C4E] transition-transform duration-300 flex-shrink-0 ml-3 md:ml-4 ${
                      expandedFaq === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {expandedFaq === index && (
                  <div className="px-4 md:px-6 py-3 md:py-4 bg-gray-50 border-t border-gray-200">
                    <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Section */}
      <section className="py-12 md:py-20 px-4 bg-gray-50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-6 md:mb-8 leading-tight">
            Um último pensamento
          </h2>
          <p className="text-base md:text-lg text-gray-700 mb-6 md:mb-8 leading-relaxed">
            Este não é um produto para "mudar tudo".
          </p>
          <p className="text-base md:text-lg text-gray-700 mb-6 md:mb-8 leading-relaxed">
            É um material para{" "}
            <span className="font-semibold">testar um passo possível</span>,
            com respeito ao corpo que você tem hoje.
          </p>
          <p className="text-base md:text-lg text-gray-700 mb-10 md:mb-12 leading-relaxed">
            Se fizer sentido, ótimo. Se não fizer, você ganhou clareza.
          </p>
          <p className="text-lg md:text-xl font-semibold text-[#C67C4E]">
            E clareza já é um começo.
          </p>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-12 md:py-20 px-4 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-6 md:mb-8 leading-tight">
            Pronto para começar?
          </h2>
          <Button
            size="lg"
            className="w-full md:w-auto bg-[#C67C4E] hover:bg-[#B86A3D] text-white px-6 md:px-8 py-4 md:py-6 text-base md:text-lg rounded-lg transition-all duration-300"
          >
            Quero acessar o Corpo Que Responde
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 md:py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-400 mb-3 md:mb-4 text-sm md:text-base">
            © 2025 Corpo Que Responde. Todos os direitos reservados.
          </p>
          <p className="text-gray-500 text-xs md:text-sm">
            Este material não substitui acompanhamento médico. Consulte seu
            médico antes de começar qualquer protocolo.
          </p>
        </div>
      </footer>
    </div>
  );
}
