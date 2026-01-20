import { useState } from "react"
import { Menu } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"

export function Layout() {
  const [opened, setOpened] = useState(false)

  return (
    <>
    <div className="h-screen grid grid-rows-[60px_1fr]">
      {/* Header */}
      <header className="border-b">
        <div className="h-full px-4 flex items-center gap-2">
          {/* Burger – only below sm */}
          <Sheet open={opened} onOpenChange={setOpened}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="sm:hidden"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>

            {/* Mobile navbar */}
            <SheetContent
              side="left"
              className="w-[300px] p-4"
            >
              <Navbar />
            </SheetContent>
          </Sheet>

          <span className="text-sm">
            Header has a burger icon below sm breakpoint
          </span>
        </div>
      </header>

      {/* Body */}
      <div className="grid grid-cols-1 sm:grid-cols-[300px_1fr] h-full">
        {/* Desktop navbar */}
        <aside className="hidden sm:block border-r p-4">
          <Navbar />
        </aside>

        {/* Main */}
        <main className="p-4 overflow-auto">
          <p>This is the main section, your app content here.</p>
          <p>
            Layout used in most cases – Navbar and Header with fixed position
          </p>
        </main>
      </div>
    </div>
    </>
  )
}

function Navbar() {
  return (
    <div className="space-y-2 text-sm">
      <p>
        Navbar is collapsed on mobile at sm breakpoint. At that point it
        is no longer offset by padding in the main element and it takes
        the full width of the screen when opened.
      </p>
    </div>
  )
}
