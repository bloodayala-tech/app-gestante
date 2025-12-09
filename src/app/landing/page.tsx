"use client"

import { Baby, Calendar, Heart, Users, Sparkles, Check, ArrowRight, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

export default function LandingPage() {
  const features = [
    {
      icon: Calendar,
      title: "Calendário Semanal",
      description: "Acompanhe cada semana da gestação com informações detalhadas sobre o desenvolvimento do bebê"
    },
    {
      icon: Sparkles,
      title: "Dicas Personalizadas",
      description: "Receba orientações específicas para cada trimestre sobre saúde, nutrição e bem-estar"
    },
    {
      icon: Heart,
      title: "Suporte Emocional",
      description: "Acesse conteúdo sobre saúde mental e dicas para lidar com as mudanças emocionais"
    },
    {
      icon: Users,
      title: "Comunidade Ativa",
      description: "Conecte-se com outras gestantes, compartilhe experiências e tire dúvidas"
    }
  ]

  const benefits = [
    "Acompanhamento semana a semana da gestação",
    "Informações sobre desenvolvimento fetal",
    "Dicas nutricionais para cada trimestre",
    "Respostas para perguntas frequentes",
    "Comunidade de apoio entre gestantes",
    "Interface intuitiva e responsiva",
    "Dados salvos localmente com segurança",
    "Acesso gratuito a recursos essenciais"
  ]

  const testimonials = [
    {
      name: "Maria Silva",
      role: "Mamãe de primeira viagem",
      content: "Este app me ajudou muito durante toda a gestação! As informações são claras e as dicas são muito úteis.",
      rating: 5
    },
    {
      name: "Ana Costa",
      role: "Gestante de 28 semanas",
      content: "Adoro a comunidade! É reconfortante saber que não estou sozinha e poder compartilhar experiências.",
      rating: 5
    },
    {
      name: "Julia Santos",
      role: "Mamãe recente",
      content: "Usei durante toda minha gravidez. O calendário semanal me manteve informada sobre cada fase.",
      rating: 5
    }
  ]

  const pricingPlans = [
    {
      name: "Gratuito",
      price: "R$ 0",
      period: "/mês",
      description: "Recursos essenciais para acompanhar sua gestação",
      features: [
        "Calendário de gestação básico",
        "Dicas gerais por trimestre",
        "Acesso à comunidade",
        "FAQ completo"
      ],
      cta: "Começar Grátis",
      highlighted: false
    },
    {
      name: "Premium",
      price: "R$ 5",
      period: "/mês",
      description: "Experiência completa com recursos avançados",
      features: [
        "Tudo do plano gratuito",
        "Dicas personalizadas diárias",
        "Acompanhamento nutricional",
        "Lembretes de consultas",
        "Diário de gestação",
        "Conteúdo exclusivo",
        "Suporte prioritário"
      ],
      cta: "Assinar Premium",
      highlighted: true
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header/Navigation */}
      <header className="fixed top-0 w-full bg-white/80 backdrop-blur-lg border-b border-gray-100 z-50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center">
                <Baby className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                Minha Gestação
              </span>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" className="hidden sm:inline-flex">
                  Entrar
                </Button>
              </Link>
              <Link href="/">
                <Button className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700">
                  Começar Agora
                </Button>
              </Link>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-block">
                <span className="px-4 py-2 bg-gradient-to-r from-pink-100 to-purple-100 text-pink-700 rounded-full text-sm font-semibold">
                  ✨ Seu guia completo de gestação
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Acompanhe sua gestação com{" "}
                <span className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                  carinho e segurança
                </span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Um aplicativo completo que guia você semana a semana durante toda a gestação, 
                com informações confiáveis, dicas personalizadas e uma comunidade acolhedora.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/">
                  <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-lg px-8 py-6">
                    Começar Gratuitamente
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 py-6 border-2">
                  Ver Demonstração
                </Button>
              </div>
              <div className="flex items-center gap-8 pt-4">
                <div>
                  <p className="text-3xl font-bold text-gray-900">10k+</p>
                  <p className="text-sm text-gray-600">Mamães felizes</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-gray-900">4.9</p>
                  <p className="text-sm text-gray-600">Avaliação média</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-gray-900">100%</p>
                  <p className="text-sm text-gray-600">Gratuito</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative z-10 bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-purple-500 rounded-2xl flex items-center justify-center">
                      <Baby className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">Semana 24</h3>
                      <p className="text-gray-600">2º Trimestre</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="h-3 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full" style={{ width: "60%" }} />
                    <p className="text-sm text-gray-600">60% da jornada completa</p>
                  </div>
                  <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-4">
                    <p className="text-sm font-semibold text-gray-900 mb-2">Desenvolvimento do Bebê</p>
                    <p className="text-sm text-gray-700">
                      O bebê tem chances de sobreviver fora do útero com cuidados médicos. 
                      Os pulmões estão em desenvolvimento.
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-br from-pink-300 to-purple-400 rounded-full blur-3xl opacity-50" />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-blue-300 to-purple-400 rounded-full blur-3xl opacity-50" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Tudo que você precisa em um só lugar
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Recursos pensados especialmente para tornar sua gestação mais tranquila e informada
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300 bg-gradient-to-br from-white to-gray-50">
                  <CardContent className="pt-6 space-y-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-pink-400 to-purple-500 rounded-2xl flex items-center justify-center">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                Por que escolher o Minha Gestação?
              </h2>
              <p className="text-lg text-gray-600">
                Desenvolvido com carinho por especialistas, nosso app oferece tudo que você 
                precisa para uma gestação saudável e bem informada.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <p className="text-gray-700">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <Card className="border-none shadow-2xl bg-white">
                <CardContent className="p-8 space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center">
                      <Heart className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">Dicas Diárias</h4>
                      <p className="text-sm text-gray-600">Personalizadas para você</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="p-4 bg-pink-50 rounded-xl">
                      <p className="text-sm text-gray-700">
                        💧 Beba pelo menos 2 litros de água hoje para manter-se hidratada
                      </p>
                    </div>
                    <div className="p-4 bg-purple-50 rounded-xl">
                      <p className="text-sm text-gray-700">
                        🥗 Inclua vegetais verdes escuros no almoço para aumentar o ferro
                      </p>
                    </div>
                    <div className="p-4 bg-blue-50 rounded-xl">
                      <p className="text-sm text-gray-700">
                        🧘‍♀️ Reserve 10 minutos para relaxar e respirar profundamente
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              O que as mamães estão dizendo
            </h2>
            <p className="text-xl text-gray-600">
              Milhares de gestantes já confiam no Minha Gestação
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-none shadow-lg bg-gradient-to-br from-white to-gray-50">
                <CardContent className="pt-6 space-y-4">
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 leading-relaxed italic">
                    "{testimonial.content}"
                  </p>
                  <div className="pt-4 border-t border-gray-100">
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-4 sm:px-6 bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Escolha o plano ideal para você
            </h2>
            <p className="text-xl text-gray-600">
              Comece gratuitamente ou desbloqueie recursos premium
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <Card 
                key={index} 
                className={`border-none shadow-xl ${
                  plan.highlighted 
                    ? "bg-gradient-to-br from-pink-500 to-purple-600 text-white scale-105" 
                    : "bg-white"
                }`}
              >
                <CardContent className="pt-8 pb-8 space-y-6">
                  {plan.highlighted && (
                    <div className="inline-block px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
                      Mais Popular
                    </div>
                  )}
                  <div>
                    <h3 className={`text-2xl font-bold mb-2 ${plan.highlighted ? "text-white" : "text-gray-900"}`}>
                      {plan.name}
                    </h3>
                    <p className={`text-sm ${plan.highlighted ? "text-white/80" : "text-gray-600"}`}>
                      {plan.description}
                    </p>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className={`text-5xl font-bold ${plan.highlighted ? "text-white" : "text-gray-900"}`}>
                      {plan.price}
                    </span>
                    <span className={`text-lg ${plan.highlighted ? "text-white/80" : "text-gray-600"}`}>
                      {plan.period}
                    </span>
                  </div>
                  <ul className="space-y-3">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                          plan.highlighted ? "bg-white/20" : "bg-gradient-to-br from-pink-400 to-purple-500"
                        }`}>
                          <Check className={`w-3 h-3 ${plan.highlighted ? "text-white" : "text-white"}`} />
                        </div>
                        <span className={plan.highlighted ? "text-white/90" : "text-gray-700"}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/">
                    <Button 
                      size="lg" 
                      className={`w-full ${
                        plan.highlighted 
                          ? "bg-white text-purple-600 hover:bg-gray-100" 
                          : "bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white"
                      }`}
                    >
                      {plan.cta}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="text-center text-sm text-gray-600 mt-8">
            💳 Pagamento seguro via Payoneer • Cancele quando quiser
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <Card className="border-none shadow-2xl bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500 text-white">
            <CardContent className="pt-12 pb-12 space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold">
                Pronta para começar sua jornada?
              </h2>
              <p className="text-xl text-white/90 max-w-2xl mx-auto">
                Junte-se a milhares de gestantes que já estão usando o Minha Gestação 
                para acompanhar cada momento especial da gravidez.
              </p>
              <Link href="/">
                <Button 
                  size="lg" 
                  className="bg-white text-purple-600 hover:bg-gray-100 text-lg px-8 py-6"
                >
                  Começar Agora Gratuitamente
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <p className="text-sm text-white/80">
                Sem cartão de crédito necessário • Acesso imediato
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center">
                  <Baby className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold">Minha Gestação</span>
              </div>
              <p className="text-gray-400 text-sm">
                Seu guia completo durante toda a gestação, com carinho e segurança.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Produto</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Recursos</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Preços</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Empresa</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Sobre</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contato</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Privacidade</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Termos</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookies</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>© 2024 Minha Gestação. Todos os direitos reservados.</p>
            <p className="mt-2">💕 Feito com carinho para você e seu bebê</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
