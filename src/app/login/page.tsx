import { LoginForm } from "@/components/login-form"
import { Cat } from "lucide-react"

export default function LoginPage() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <a href="#" className="flex items-center gap-2 font-medium">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <Cat className="size-4" />
            </div>
            JagaKucing
          </a>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs">
            <LoginForm />
          </div>
        </div>
      </div>
      <div className="relative hidden bg-muted lg:block">
        <img
          src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=2843&auto=format&fit=crop"
          alt="Image"
          className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white bg-black/40 p-10 text-center">
             <h1 className="text-4xl font-bold mb-4">Guard Your Feline Friends</h1>
             <p className="text-lg max-w-md">The most trusted platform for finding reliable cat sitters in your area. Peace of mind for you, comfort for your cat.</p>
        </div>
      </div>
    </div>
  )
}
