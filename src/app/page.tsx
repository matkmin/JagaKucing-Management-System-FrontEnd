import Link from "next/link"
import { Button } from "@/components/ui/button"
import { 
  Cat, 
  Shield, 
  Smartphone, 
  Star, 
  CheckCircle2, 
  PawPrint,
  Clock,
  Camera,
  MapPin,
  Heart,
  Award,
  Users,
  ChevronRight,
  Sparkles,
  Facebook,
  Twitter,
  Instagram,
  Mail,
  Phone
} from "lucide-react"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-background to-background/95">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative">
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-orange-500 to-pink-500 blur-md opacity-70 group-hover:opacity-100 transition-opacity" />
              <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-pink-600 text-white shadow-lg">
                <Cat className="size-5" />
              </div>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-orange-500 to-pink-600 bg-clip-text text-transparent">
              JagaKucing
            </span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Features
            </Link>
            <Link href="#how-it-works" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              How it Works
            </Link>
            <Link href="#reviews" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Reviews
            </Link>
            <Link href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Pricing
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" size="sm" className="hidden sm:flex">
                Admin Login
              </Button>
            </Link>
            <Button 
              size="sm" 
              className="bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white shadow-lg shadow-orange-500/20"
            >
              Download App
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-16 md:py-24 lg:py-32">
          {/* Animated background */}
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=2843&auto=format&fit=crop')] bg-cover bg-center opacity-5" />
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 via-transparent to-pink-500/5" />
            
            {/* Animated circles */}
            <div className="absolute top-20 left-10 h-64 w-64 rounded-full bg-orange-500/10 blur-3xl animate-pulse" />
            <div className="absolute bottom-20 right-10 h-64 w-64 rounded-full bg-pink-500/10 blur-3xl animate-pulse delay-1000" />
          </div>

          <div className="container mx-auto relative z-10 px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left column - Text content */}
              <div className="flex flex-col items-center text-center lg:items-start lg:text-left space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 fill-mode-both">
                <div className="inline-flex items-center gap-2 rounded-full bg-orange-500/10 px-3 py-1 text-sm font-medium text-orange-600 dark:text-orange-400 border border-orange-500/20 w-fit transition-transform hover:scale-105 cursor-default">
                  <Sparkles className="h-4 w-4" />
                  Trusted by 10,000+ cat owners
                </div>
                
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                  The Purr-fect Care
                  <span className="block bg-gradient-to-r from-orange-500 to-pink-600 bg-clip-text text-transparent mt-2 pb-2">
                    for Your Feline Friend
                  </span>
                </h1>
                
                <p className="text-lg text-muted-foreground max-w-[600px] animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200 fill-mode-both">
                  Find trusted, vetted cat sitters in your neighborhood. Get real-time updates, 
                  photo logs, and peace of mind while you're away.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300 fill-mode-both">
                  <Button size="lg" className="h-14 px-8 text-base bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white shadow-xl shadow-orange-500/25 transition-all hover:scale-105 active:scale-95">
                    <Smartphone className="mr-2 h-5 w-5" />
                    Download for iOS
                  </Button>
                  <Button size="lg" variant="outline" className="h-14 px-8 text-base border-2 hover:bg-orange-50 dark:hover:bg-orange-950/20 transition-all hover:scale-105 active:scale-95">
                    <Smartphone className="mr-2 h-5 w-5" />
                    Download for Android
                  </Button>
                </div>

                <div className="flex flex-wrap items-center gap-6 pt-4 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500 fill-mode-both">
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      {[1,2,3,4].map((i) => (
                        <div key={i} className="h-8 w-8 rounded-full bg-gradient-to-br from-orange-400 to-pink-500 border-2 border-background flex items-center justify-center text-xs font-semibold text-white shadow-sm">
                          {String.fromCharCode(64 + i)}
                        </div>
                      ))}
                    </div>
                    <span className="text-sm font-medium">1k+ active sitters</span>
                  </div>
                  
                  <div className="flex items-center">
                    <div className="flex items-center">
                      {[1,2,3,4,5].map((i) => (
                        <Star key={i} className="h-4 w-4 fill-orange-500 text-orange-500" />
                      ))}
                    </div>
                    <span className="ml-2 text-sm font-medium">4.9/5</span>
                    <span className="ml-1 text-sm text-muted-foreground">(2.5k reviews)</span>
                  </div>
                </div>
              </div>

              {/* Right column - App preview */}
              <div className="relative hidden lg:block animate-in fade-in slide-in-from-right-8 duration-1000 delay-200 fill-mode-both">
                <div className="relative mx-auto max-w-[300px] perspective-1000">
                  {/* Phone frame */}
                  <div className="relative rounded-[40px] bg-background border-8 border-foreground/10 shadow-2xl overflow-hidden transform rotate-y-12 rotate-x-6 hover:rotate-0 transition-transform duration-500 ease-out">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 h-6 w-32 bg-foreground/10 rounded-b-xl z-10" />
                    <div className="aspect-[9/19] bg-gradient-to-br from-orange-50 to-pink-50 dark:from-orange-950/20 dark:to-pink-950/20 p-4">
                      <div className="h-full w-full rounded-xl bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm p-4 flex flex-col gap-3">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-orange-500 to-pink-600 shadow-md" />
                          <div className="flex-1">
                            <div className="h-3 w-24 bg-gray-200 dark:bg-gray-700 rounded-full" />
                            <div className="h-2 w-16 bg-gray-200 dark:bg-gray-700 rounded-full mt-2" />
                          </div>
                        </div>
                        <div className="h-32 w-full rounded-lg bg-gray-200 dark:bg-gray-700 shadow-inner" />
                        <div className="flex gap-2">
                          <div className="h-8 w-8 rounded-lg bg-gray-200 dark:bg-gray-700" />
                          <div className="h-8 w-8 rounded-lg bg-gray-200 dark:bg-gray-700" />
                          <div className="h-8 w-8 rounded-lg bg-gray-200 dark:bg-gray-700" />
                        </div>
                        
                        {/* Mock Chat/Notification */}
                        <div className="mt-auto space-y-2">
                           <div className="self-end bg-orange-500 text-white p-2 rounded-lg rounded-tr-none text-xs ml-auto w-3/4 shadow-sm">
                             Hi! I'm outside with Fluffy 🐱
                           </div>
                           <div className="self-start bg-white dark:bg-gray-800 p-2 rounded-lg rounded-tl-none text-xs w-3/4 shadow-sm">
                             Great! Thanks for the update.
                           </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Floating elements */}
                  <div className="absolute top-10 -right-12 h-16 w-48 rounded-xl bg-white dark:bg-gray-800 shadow-xl border border-border/50 p-3 flex items-center gap-3 animate-bounce delay-700">
                    <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                       <CheckCircle2 className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-xs font-bold">Sitter Verified</p>
                      <p className="text-[10px] text-muted-foreground">ID & Background Checked</p>
                    </div>
                  </div>

                  <div className="absolute -bottom-4 -left-12 h-16 w-48 rounded-xl bg-white dark:bg-gray-800 shadow-xl border border-border/50 p-3 flex items-center gap-3 animate-bounce delay-1000">
                     <div className="h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center">
                        <MapPin className="h-6 w-6 text-orange-600" />
                     </div>
                     <div>
                       <p className="text-xs font-bold">Sitter Arrived</p>
                       <p className="text-[10px] text-muted-foreground">GPS Location Tracked</p>
                     </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="container mx-auto py-16 md:py-24 px-4 md:px-6">
          <div className="text-center space-y-4 mb-12 animate-in fade-in slide-in-from-bottom-4 duration-1000 fill-mode-both">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Why Choose{" "}
              <span className="bg-gradient-to-r from-orange-500 to-pink-600 bg-clip-text text-transparent">
                JagaKucing
              </span>
            </h2>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-lg">
              We're cat people. Our entire platform is designed specifically for feline friends.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Shield,
                title: "Verified Sitters",
                description: "Every sitter passes a strict background check and identity verification process.",
                gradient: "from-blue-500 to-cyan-500",
                delay: 0
              },
              {
                icon: Camera,
                title: "Photo Updates",
                description: "Get daily photos and videos of your cat delivered straight to your phone.",
                gradient: "from-emerald-500 to-teal-500",
                delay: 100
              },
              {
                icon: Clock,
                title: "Real-time Tracking",
                description: "Know exactly when your sitter arrives and leaves with GPS tracking.",
                gradient: "from-orange-500 to-red-500",
                delay: 200
              },
              {
                icon: Heart,
                title: "Cat-Specific Care",
                description: "We only do cats. Our sitters are experts in feline behavior and needs.",
                gradient: "from-pink-500 to-rose-500",
                delay: 300
              },
              {
                icon: Award,
                title: "Insurance Coverage",
                description: "Every booking is covered by our comprehensive insurance policy.",
                gradient: "from-purple-500 to-indigo-500",
                delay: 400
              },
              {
                icon: Users,
                title: "24/7 Support",
                description: "Our team is always available to help with any questions or concerns.",
                gradient: "from-yellow-500 to-orange-500",
                delay: 500
              }
            ].map((feature, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl border bg-background/50 backdrop-blur-sm p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-in fade-in slide-in-from-bottom-8 fill-mode-both"
                style={{ animationDelay: `${feature.delay}ms` }}
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                <div className={`h-14 w-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="bg-muted/30 py-16 md:py-24 relative overflow-hidden">
           {/* Background decorative elements */}
           <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
              <div className="absolute top-1/4 -left-10 w-72 h-72 bg-orange-500/5 rounded-full blur-3xl" />
              <div className="absolute bottom-1/4 -right-10 w-72 h-72 bg-pink-500/5 rounded-full blur-3xl" />
           </div>

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                How It{" "}
                <span className="bg-gradient-to-r from-orange-500 to-pink-600 bg-clip-text text-transparent">
                  Works
                </span>
              </h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-lg">
                Get started in just a few simple steps
              </p>
            </div>

            <div className="grid gap-12 md:gap-8 md:grid-cols-3 relative">
               {/* Connecting line for desktop */}
               <div className="hidden md:block absolute top-10 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-orange-200 via-pink-200 to-orange-200 dark:from-orange-900 dark:via-pink-900 dark:to-orange-900" />

              {[
                {
                  step: "01",
                  title: "Download the App",
                  description: "Get the JagaKucing app from the App Store or Google Play Store.",
                  icon: Smartphone,
                  color: "from-orange-400 to-pink-500"
                },
                {
                  step: "02",
                  title: "Find a Sitter",
                  description: "Browse verified sitters in your area and check their reviews.",
                  icon: Users,
                  color: "from-pink-500 to-purple-500"
                },
                {
                  step: "03",
                  title: "Enjoy Peace of Mind",
                  description: "Get updates throughout the day and relax knowing your cat is in good hands.",
                  icon: CheckCircle2,
                  color: "from-purple-500 to-indigo-500"
                }
              ].map((item, index) => (
                <div key={index} className="relative group">
                  <div className="flex flex-col items-center text-center">
                    <div className="relative mb-6 transition-transform group-hover:scale-110 duration-300">
                      <div className={`absolute inset-0 rounded-full bg-gradient-to-r ${item.color} blur-md opacity-20 group-hover:opacity-40 transition-opacity`} />
                      <div className={`relative h-20 w-20 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center text-2xl font-bold text-white shadow-xl ring-4 ring-background z-10`}>
                        <item.icon className="h-8 w-8" />
                      </div>
                      <div className="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center text-sm font-bold shadow-md z-20 border border-border">
                        {item.step}
                      </div>
                    </div>
                    <div className="space-y-2 max-w-[250px]">
                      <h3 className="text-xl font-bold">{item.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="reviews" className="container mx-auto py-16 md:py-24 px-4 md:px-6 relative">
           <div className="absolute top-10 right-10 opacity-5 rotate-12">
              <PawPrint className="h-32 w-32" />
           </div>
           <div className="absolute bottom-10 left-10 opacity-5 -rotate-12">
              <PawPrint className="h-24 w-24" />
           </div>

          <div className="text-center space-y-4 mb-12 relative z-10">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Loved by Cat{" "}
              <span className="bg-gradient-to-r from-orange-500 to-pink-600 bg-clip-text text-transparent">
                Parents
              </span>
            </h2>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-lg">
              Don't just take our word for it
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 relative z-10">
            {[
              {
                name: "Sarah Johnson",
                avatar: "SJ",
                rating: 5,
                text: "Absolutely love this service! My cat Luna is usually anxious with strangers, but the sitter was so patient and sent me the cutest photos.",
                location: "Kuala Lumpur"
              },
              {
                name: "Ahmad Razak",
                avatar: "AR",
                rating: 5,
                text: "Peace of mind is priceless. The real-time updates and GPS tracking made me feel so secure while I was on vacation.",
                location: "Penang"
              },
              {
                name: "Emily Chen",
                avatar: "EC",
                rating: 5,
                text: "Finally, a service that truly understands cats! My sitter knew exactly how to handle my shy cat and even brought his favorite toys.",
                location: "Johor Bahru"
              }
            ].map((review, index) => (
              <div key={index} className="group relative rounded-2xl border bg-background p-6 hover:shadow-xl transition-all hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-orange-500 to-pink-600 flex items-center justify-center text-lg font-semibold text-white shadow-md group-hover:scale-110 transition-transform">
                    {review.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold">{review.name}</h4>
                      <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-1 rounded-full">{review.location}</span>
                    </div>
                    <div className="flex items-center mt-1">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-orange-500 text-orange-500" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="mt-4 text-muted-foreground text-sm leading-relaxed relative">
                  <span className="text-4xl text-orange-200 absolute -top-4 -left-2 select-none">"</span>
                  {review.text}
                  <span className="text-4xl text-orange-200 absolute -bottom-6 -right-2 select-none">"</span>
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative overflow-hidden py-16 md:py-24">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-pink-600" />
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=2843&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay" />
          <div className="absolute inset-0 bg-black/10" />
          
          <div className="container mx-auto relative z-10 px-4 md:px-6">
            <div className="flex flex-col items-center text-center space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 backdrop-blur-sm border border-white/30 animate-pulse">
                <PawPrint className="h-4 w-4 text-white" />
                <span className="text-sm font-medium text-white">Join thousands of happy cat owners</span>
              </div>
              
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl max-w-3xl">
                Ready to Find Your
                <br />
                Perfect Cat Sitter?
              </h2>
              
              <p className="mx-auto max-w-[600px] text-white/90 md:text-lg">
                Download the app today and get <span className="font-bold text-white underline decoration-wavy decoration-white/50 underline-offset-4">RM20 off</span> your first booking!
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
                <Button size="lg" variant="secondary" className="h-14 px-8 text-base bg-white text-orange-600 hover:bg-gray-100 hover:scale-105 transition-transform shadow-xl">
                  <Smartphone className="mr-2 h-5 w-5" />
                  Download for iOS
                </Button>
                <Button size="lg" variant="secondary" className="h-14 px-8 text-base bg-white/10 text-white border-2 border-white/50 hover:bg-white/20 hover:scale-105 transition-transform backdrop-blur-sm">
                  <Smartphone className="mr-2 h-5 w-5" />
                  Download for Android
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-background">
        <div className="container mx-auto py-12 px-4 md:px-6">
          <div className="grid gap-8 md:grid-cols-4">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-pink-600 text-white shadow-lg">
                  <Cat className="size-5" />
                </div>
                <span className="text-lg font-bold bg-gradient-to-r from-orange-500 to-pink-600 bg-clip-text text-transparent">
                  JagaKucing
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                The purr-fect care for your feline friend. Trusted by thousands of cat owners across Malaysia.
              </p>
              <div className="flex gap-4">
                <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  <Facebook className="h-5 w-5" />
                </Link>
                <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  <Twitter className="h-5 w-5" />
                </Link>
                <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  <Instagram className="h-5 w-5" />
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#features" className="text-muted-foreground hover:text-foreground transition-colors">Features</Link></li>
                <li><Link href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">Pricing</Link></li>
                <li><Link href="#reviews" className="text-muted-foreground hover:text-foreground transition-colors">Reviews</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">FAQ</Link></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">About Us</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">Careers</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">Blog</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">Press</Link></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Contact</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  support@jagakucing.com
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  +603 1234 5678
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © 2024 JagaKucing. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                Terms of Service
              </Link>
              <Link href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                Privacy Policy
              </Link>
              <Link href="/login" className="text-xs font-medium text-orange-500 hover:text-orange-600 transition-colors">
                Admin Login
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}