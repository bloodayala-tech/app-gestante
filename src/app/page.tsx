"use client"

import { useState, useEffect } from "react"
import { Calendar, Heart, MessageCircle, BookOpen, Baby, Sparkles, Apple, Moon, Sun, Users, Plus, ThumbsUp, MessageSquare } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"

interface UserData {
  currentWeek: number
  dueDate: string
  babyName: string
}

interface Post {
  id: string
  author: string
  content: string
  likes: number
  comments: number
  timestamp: string
}

export default function PregnancyApp() {
  const [userData, setUserData] = useState<UserData>({
    currentWeek: 1,
    dueDate: "",
    babyName: ""
  })
  const [isSetup, setIsSetup] = useState(false)
  const [posts, setPosts] = useState<Post[]>([])
  const [newPost, setNewPost] = useState("")

  useEffect(() => {
    const saved = localStorage.getItem("pregnancyData")
    if (saved) {
      const data = JSON.parse(saved)
      setUserData(data)
      setIsSetup(true)
    }

    const savedPosts = localStorage.getItem("communityPosts")
    if (savedPosts) {
      setPosts(JSON.parse(savedPosts))
    } else {
      // Posts iniciais de exemplo
      const initialPosts: Post[] = [
        {
          id: "1",
          author: "Maria Silva",
          content: "Estou na 20ª semana e finalmente senti os primeiros chutes! É uma sensação indescritível 💕",
          likes: 24,
          comments: 8,
          timestamp: "2h atrás"
        },
        {
          id: "2",
          author: "Ana Costa",
          content: "Alguém tem dicas para enjoos matinais? Estou na 8ª semana e está bem difícil...",
          likes: 15,
          comments: 12,
          timestamp: "5h atrás"
        }
      ]
      setPosts(initialPosts)
      localStorage.setItem("communityPosts", JSON.stringify(initialPosts))
    }
  }, [])

  const saveData = (data: UserData) => {
    localStorage.setItem("pregnancyData", JSON.stringify(data))
    setUserData(data)
    setIsSetup(true)
  }

  const handleSetup = () => {
    if (userData.currentWeek > 0 && userData.currentWeek <= 42) {
      saveData(userData)
    }
  }

  const handlePostSubmit = () => {
    if (newPost.trim()) {
      const post: Post = {
        id: Date.now().toString(),
        author: "Você",
        content: newPost,
        likes: 0,
        comments: 0,
        timestamp: "Agora"
      }
      const updatedPosts = [post, ...posts]
      setPosts(updatedPosts)
      localStorage.setItem("communityPosts", JSON.stringify(updatedPosts))
      setNewPost("")
    }
  }

  const handleLike = (postId: string) => {
    const updatedPosts = posts.map(post =>
      post.id === postId ? { ...post, likes: post.likes + 1 } : post
    )
    setPosts(updatedPosts)
    localStorage.setItem("communityPosts", JSON.stringify(updatedPosts))
  }

  const getTrimester = (week: number) => {
    if (week <= 13) return 1
    if (week <= 27) return 2
    return 3
  }

  const weeklyInfo = [
    { week: 1, title: "Início da Jornada", description: "Seu corpo está se preparando para a concepção. Mantenha hábitos saudáveis!", development: "Preparação do útero" },
    { week: 4, title: "Confirmação", description: "Teste de gravidez positivo! O embrião está se implantando.", development: "Formação do embrião" },
    { week: 8, title: "Coração Batendo", description: "O coração do bebê já está batendo! Todos os órgãos principais começam a se formar.", development: "Batimentos cardíacos detectáveis" },
    { week: 12, title: "Fim do 1º Trimestre", description: "Risco de aborto diminui significativamente. Enjoos podem começar a melhorar.", development: "Todos os órgãos formados" },
    { week: 16, title: "Crescimento Acelerado", description: "Você pode começar a sentir os primeiros movimentos do bebê!", development: "Bebê tem 11-12cm" },
    { week: 20, title: "Metade do Caminho", description: "Ultrassom morfológico! Você pode descobrir o sexo do bebê.", development: "Bebê pesa cerca de 300g" },
    { week: 24, title: "Viabilidade", description: "O bebê tem chances de sobreviver fora do útero com cuidados médicos.", development: "Pulmões em desenvolvimento" },
    { week: 28, title: "3º Trimestre", description: "Bebê abre os olhos e responde a estímulos externos.", development: "Bebê pesa cerca de 1kg" },
    { week: 32, title: "Posição Final", description: "Bebê começa a se posicionar de cabeça para baixo.", development: "Ganho de peso acelerado" },
    { week: 36, title: "Quase Lá", description: "Bebê está pronto para nascer! Consultas semanais começam.", development: "Bebê pesa 2,5-3kg" },
    { week: 40, title: "Data Prevista", description: "Seu bebê pode nascer a qualquer momento! Fique atenta aos sinais.", development: "Bebê totalmente desenvolvido" }
  ]

  const getCurrentWeekInfo = () => {
    const info = weeklyInfo.find(w => w.week === userData.currentWeek) || 
                 weeklyInfo.reduce((prev, curr) => 
                   Math.abs(curr.week - userData.currentWeek) < Math.abs(prev.week - userData.currentWeek) ? curr : prev
                 )
    return info
  }

  const trimesterTips = {
    1: [
      { icon: Apple, title: "Alimentação", tip: "Faça pequenas refeições frequentes para evitar enjoos. Prefira alimentos leves e ricos em proteína." },
      { icon: Moon, title: "Descanso", tip: "Durma pelo menos 8 horas por noite. O cansaço é normal no primeiro trimestre." },
      { icon: Heart, title: "Ácido Fólico", tip: "Tome suplemento de ácido fólico diariamente para prevenir problemas no tubo neural do bebê." }
    ],
    2: [
      { icon: Sparkles, title: "Energia", tip: "Aproveite este período de mais energia para fazer exercícios leves como caminhada e yoga." },
      { icon: Apple, title: "Nutrição", tip: "Aumente a ingestão de cálcio e ferro. Inclua vegetais verdes escuros e laticínios." },
      { icon: Heart, title: "Vínculo", tip: "Converse com seu bebê e coloque música suave. Ele já consegue ouvir!" }
    ],
    3: [
      { icon: Moon, title: "Conforto", tip: "Use travesseiros para apoio ao dormir. Prefira deitar do lado esquerdo para melhor circulação." },
      { icon: Sun, title: "Preparação", tip: "Comece a preparar a mala da maternidade e o quarto do bebê." },
      { icon: Heart, title: "Relaxamento", tip: "Pratique técnicas de respiração e relaxamento para o parto." }
    ]
  }

  const faqs = [
    {
      question: "Quais alimentos devo evitar durante a gravidez?",
      answer: "Evite peixes com alto teor de mercúrio (tubarão, peixe-espada), carnes e ovos crus ou mal passados, queijos não pasteurizados, e bebidas alcoólicas. Limite a cafeína a 200mg por dia."
    },
    {
      question: "É normal sentir cólicas no início da gravidez?",
      answer: "Sim, cólicas leves são normais devido ao útero se expandindo. Porém, se forem intensas ou acompanhadas de sangramento, procure seu médico imediatamente."
    },
    {
      question: "Posso fazer exercícios durante a gravidez?",
      answer: "Sim! Exercícios moderados como caminhada, natação e yoga são recomendados. Sempre consulte seu médico antes de iniciar qualquer atividade física."
    },
    {
      question: "Quando vou sentir o bebê se mexer?",
      answer: "Geralmente entre a 16ª e 25ª semana. Mães de primeira viagem costumam sentir mais tarde, por volta da 20ª semana."
    },
    {
      question: "Quantas consultas de pré-natal devo fazer?",
      answer: "O recomendado é pelo menos 6 consultas: uma no primeiro trimestre, duas no segundo e três no terceiro. Gestações de alto risco podem precisar de mais consultas."
    },
    {
      question: "É normal ter mudanças de humor?",
      answer: "Sim, as alterações hormonais podem causar oscilações de humor. Converse com pessoas próximas sobre seus sentimentos e procure apoio quando necessário."
    }
  ]

  if (!isSetup) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 p-4 sm:p-6 md:p-8">
        <div className="max-w-2xl mx-auto">
          <Card className="border-none shadow-2xl bg-white/80 backdrop-blur">
            <CardHeader className="text-center space-y-4 pb-8">
              <div className="mx-auto w-20 h-20 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center">
                <Baby className="w-10 h-10 text-white" />
              </div>
              <CardTitle className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                Bem-vinda ao Seu Guia de Gestação
              </CardTitle>
              <CardDescription className="text-base sm:text-lg text-gray-600">
                Vamos começar configurando sua jornada especial
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Em qual semana você está?</label>
                <input
                  type="number"
                  min="1"
                  max="42"
                  value={userData.currentWeek}
                  onChange={(e) => setUserData({ ...userData, currentWeek: parseInt(e.target.value) || 1 })}
                  className="w-full px-4 py-3 border-2 border-purple-200 rounded-xl focus:border-purple-400 focus:outline-none transition-colors"
                  placeholder="Ex: 12"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Data prevista do parto (opcional)</label>
                <input
                  type="date"
                  value={userData.dueDate}
                  onChange={(e) => setUserData({ ...userData, dueDate: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-purple-200 rounded-xl focus:border-purple-400 focus:outline-none transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Nome do bebê (opcional)</label>
                <input
                  type="text"
                  value={userData.babyName}
                  onChange={(e) => setUserData({ ...userData, babyName: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-purple-200 rounded-xl focus:border-purple-400 focus:outline-none transition-colors"
                  placeholder="Como você vai chamar seu bebê?"
                />
              </div>
              <Button 
                onClick={handleSetup}
                className="w-full py-6 text-lg bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Começar Minha Jornada
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  const currentWeekInfo = getCurrentWeekInfo()
  const trimester = getTrimester(userData.currentWeek)
  const progressPercentage = (userData.currentWeek / 40) * 100

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur border-b border-purple-100 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center">
                <Baby className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                  Minha Gestação
                </h1>
                <p className="text-xs sm:text-sm text-gray-600">
                  {userData.babyName ? `Esperando ${userData.babyName}` : "Sua jornada especial"}
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                localStorage.removeItem("pregnancyData")
                setIsSetup(false)
              }}
              className="text-xs sm:text-sm border-purple-200 hover:border-purple-300"
            >
              Editar
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Progress Card */}
        <Card className="border-none shadow-xl bg-gradient-to-br from-pink-400 via-purple-500 to-blue-500 text-white">
          <CardContent className="pt-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">Você está na</p>
                <h2 className="text-4xl sm:text-5xl font-bold">{userData.currentWeek}ª semana</h2>
                <p className="text-sm opacity-90 mt-1">{trimester}º Trimestre</p>
              </div>
              <div className="text-right">
                <p className="text-3xl sm:text-4xl font-bold">{40 - userData.currentWeek}</p>
                <p className="text-sm opacity-90">semanas restantes</p>
              </div>
            </div>
            <div className="space-y-2">
              <Progress value={progressPercentage} className="h-3 bg-white/30" />
              <p className="text-xs text-center opacity-90">
                {Math.round(progressPercentage)}% da jornada completa
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Main Tabs */}
        <Tabs defaultValue="calendar" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 gap-2 bg-white/80 backdrop-blur p-2 rounded-xl shadow-lg h-auto">
            <TabsTrigger value="calendar" className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-purple-600 data-[state=active]:text-white py-3">
              <Calendar className="w-4 h-4" />
              <span className="hidden sm:inline">Calendário</span>
            </TabsTrigger>
            <TabsTrigger value="tips" className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-purple-600 data-[state=active]:text-white py-3">
              <Sparkles className="w-4 h-4" />
              <span className="hidden sm:inline">Dicas</span>
            </TabsTrigger>
            <TabsTrigger value="faq" className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-purple-600 data-[state=active]:text-white py-3">
              <BookOpen className="w-4 h-4" />
              <span className="hidden sm:inline">FAQ</span>
            </TabsTrigger>
            <TabsTrigger value="community" className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-purple-600 data-[state=active]:text-white py-3">
              <Users className="w-4 h-4" />
              <span className="hidden sm:inline">Comunidade</span>
            </TabsTrigger>
          </TabsList>

          {/* Calendar Tab */}
          <TabsContent value="calendar" className="space-y-6">
            <Card className="border-none shadow-xl bg-white/80 backdrop-blur">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <Calendar className="w-6 h-6 text-purple-500" />
                  Semana {userData.currentWeek}
                </CardTitle>
                <CardDescription className="text-base">{currentWeekInfo.title}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl">
                  <p className="text-gray-700 leading-relaxed">{currentWeekInfo.description}</p>
                </div>
                <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl">
                  <Baby className="w-6 h-6 text-blue-500 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Desenvolvimento do Bebê</h4>
                    <p className="text-gray-700">{currentWeekInfo.development}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Week Navigation */}
            <Card className="border-none shadow-xl bg-white/80 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-xl">Marcos Importantes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {weeklyInfo.map((info) => (
                    <button
                      key={info.week}
                      onClick={() => setUserData({ ...userData, currentWeek: info.week })}
                      className={`p-4 rounded-xl text-left transition-all duration-300 ${
                        info.week === userData.currentWeek
                          ? "bg-gradient-to-br from-pink-500 to-purple-600 text-white shadow-lg scale-105"
                          : "bg-gray-50 hover:bg-gray-100 text-gray-700"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-2xl font-bold">Semana {info.week}</span>
                        {info.week === userData.currentWeek && (
                          <Badge className="bg-white/20 text-white border-none">Atual</Badge>
                        )}
                      </div>
                      <p className="text-sm opacity-90">{info.title}</p>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tips Tab */}
          <TabsContent value="tips" className="space-y-6">
            <Card className="border-none shadow-xl bg-white/80 backdrop-blur">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <Sparkles className="w-6 h-6 text-purple-500" />
                  Dicas para o {trimester}º Trimestre
                </CardTitle>
                <CardDescription className="text-base">
                  Orientações personalizadas para esta fase da sua gestação
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {trimesterTips[trimester as keyof typeof trimesterTips].map((tip, index) => {
                  const Icon = tip.icon
                  return (
                    <div
                      key={index}
                      className="flex items-start gap-4 p-4 sm:p-6 bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl hover:shadow-lg transition-shadow duration-300"
                    >
                      <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-lg text-gray-900 mb-2">{tip.title}</h4>
                        <p className="text-gray-700 leading-relaxed">{tip.tip}</p>
                      </div>
                    </div>
                  )
                })}
              </CardContent>
            </Card>

            {/* General Health Tips */}
            <Card className="border-none shadow-xl bg-white/80 backdrop-blur">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <Heart className="w-5 h-5 text-pink-500" />
                  Dicas Gerais de Saúde
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-pink-50 rounded-lg">
                  <div className="w-2 h-2 bg-pink-500 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-gray-700">Beba pelo menos 2 litros de água por dia para manter-se hidratada.</p>
                </div>
                <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-gray-700">Faça refeições balanceadas com frutas, vegetais, proteínas e grãos integrais.</p>
                </div>
                <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-gray-700">Mantenha suas consultas de pré-natal em dia e tire todas as suas dúvidas com seu médico.</p>
                </div>
                <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-gray-700">Reserve tempo para relaxar e cuidar da sua saúde mental. Converse com pessoas queridas.</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* FAQ Tab */}
          <TabsContent value="faq" className="space-y-6">
            <Card className="border-none shadow-xl bg-white/80 backdrop-blur">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <BookOpen className="w-6 h-6 text-purple-500" />
                  Perguntas Frequentes
                </CardTitle>
                <CardDescription className="text-base">
                  Respostas para as dúvidas mais comuns sobre gravidez
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="space-y-3">
                  {faqs.map((faq, index) => (
                    <AccordionItem
                      key={index}
                      value={`item-${index}`}
                      className="border-none bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl px-4 data-[state=open]:shadow-lg transition-shadow"
                    >
                      <AccordionTrigger className="text-left hover:no-underline py-4">
                        <span className="font-semibold text-gray-900 pr-4">{faq.question}</span>
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-700 leading-relaxed pb-4">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Community Tab */}
          <TabsContent value="community" className="space-y-6">
            <Card className="border-none shadow-xl bg-white/80 backdrop-blur">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <Users className="w-6 h-6 text-purple-500" />
                  Comunidade de Gestantes
                </CardTitle>
                <CardDescription className="text-base">
                  Compartilhe experiências e apoie outras mamães
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* New Post */}
                <div className="space-y-3">
                  <Textarea
                    placeholder="Compartilhe sua experiência, dúvida ou conquista..."
                    value={newPost}
                    onChange={(e) => setNewPost(e.target.value)}
                    className="min-h-24 border-2 border-purple-200 focus:border-purple-400 rounded-xl resize-none"
                  />
                  <Button
                    onClick={handlePostSubmit}
                    disabled={!newPost.trim()}
                    className="w-full sm:w-auto bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Publicar
                  </Button>
                </div>

                {/* Posts Feed */}
                <div className="space-y-4 mt-6">
                  {posts.map((post) => (
                    <div
                      key={post.id}
                      className="p-4 sm:p-6 bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl hover:shadow-lg transition-shadow duration-300"
                    >
                      <div className="flex items-start gap-3 mb-3">
                        <Avatar className="w-10 h-10 bg-gradient-to-br from-pink-400 to-purple-500">
                          <AvatarFallback className="text-white font-semibold">
                            {post.author.split(" ").map(n => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="font-semibold text-gray-900">{post.author}</h4>
                            <span className="text-xs text-gray-500">{post.timestamp}</span>
                          </div>
                          <p className="text-gray-700 leading-relaxed">{post.content}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 mt-4 pt-3 border-t border-purple-100">
                        <button
                          onClick={() => handleLike(post.id)}
                          className="flex items-center gap-2 text-sm text-gray-600 hover:text-pink-500 transition-colors"
                        >
                          <ThumbsUp className="w-4 h-4" />
                          <span>{post.likes}</span>
                        </button>
                        <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-purple-500 transition-colors">
                          <MessageSquare className="w-4 h-4" />
                          <span>{post.comments}</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="bg-white/80 backdrop-blur border-t border-purple-100 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 text-center">
          <p className="text-sm text-gray-600">
            💕 Feito com carinho para você e seu bebê
          </p>
          <p className="text-xs text-gray-500 mt-2">
            Lembre-se: este app é informativo. Sempre consulte seu médico para orientações personalizadas.
          </p>
        </div>
      </footer>
    </div>
  )
}
