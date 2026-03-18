import fs from 'fs';
import path from 'path';

const basePath = 'c:\\Users\\hansn\\Desktop\\Websites\\Travel Meghalaya\\Meghalaya';

// Create sections directory
const sectionsDir = path.join(basePath, 'components', 'sections');
if (!fs.existsSync(sectionsDir)) {
  fs.mkdirSync(sectionsDir, { recursive: true });
}

// Write the layout
const layoutPath = path.join(basePath, 'app', 'layout.tsx');
const layoutContent = `import { DM_Sans, Cormorant_Garamond } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils";

const fontSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
})

const fontSerif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased bg-background", fontSans.variable, fontSerif.variable, "font-sans")}
    >
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}`;
fs.writeFileSync(layoutPath, layoutContent);

// Write globals.css
const globalsPath = path.join(basePath, 'app', 'globals.css');
const globalsContent = `@import "tailwindcss";
@import "tw-animate-css";
@import "shadcn/tailwind.css";

@custom-variant dark (&:is(.dark *));

:root {
    --background: #ffffff;
    --foreground: #2e2b26;
    --card: #ffffff;
    --card-foreground: #2e2b26;
    --popover: #ffffff;
    --popover-foreground: #2e2b26;
    --primary: #1a1814;
    --primary-foreground: #ffffff;
    --secondary: #ffffff;
    --secondary-foreground: #1a1814;
    --muted: #a09a90;
    --muted-foreground: #1a1814;
    --accent: #4a7c59;
    --accent-foreground: #ffffff;
    --destructive: oklch(0.577 0.245 27.325);
    --border: #a09a90;
    --input: #a09a90;
    --ring: #4a7c59;
    --radius: 0.625rem;
    --sidebar: #ffffff;
    --sidebar-foreground: #2e2b26;
    --sidebar-primary: #1a1814;
    --sidebar-primary-foreground: #ffffff;
    --sidebar-accent: #ffffff;
    --sidebar-accent-foreground: #2e2b26;
    --sidebar-border: #a09a90;
    --sidebar-ring: #4a7c59;
}

@theme inline {
    --font-sans: var(--font-sans);
    --font-serif: var(--font-serif);
    --color-sidebar-ring: var(--sidebar-ring);
    --color-sidebar-border: var(--sidebar-border);
    --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
    --color-sidebar-accent: var(--sidebar-accent);
    --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
    --color-sidebar-primary: var(--sidebar-primary);
    --color-sidebar-foreground: var(--sidebar-foreground);
    --color-sidebar: var(--sidebar);
    --color-ring: var(--ring);
    --color-input: var(--input);
    --color-border: var(--border);
    --color-destructive: var(--destructive);
    --color-accent-foreground: var(--accent-foreground);
    --color-accent: var(--accent);
    --color-muted-foreground: var(--muted-foreground);
    --color-muted: var(--muted);
    --color-secondary-foreground: var(--secondary-foreground);
    --color-secondary: var(--secondary);
    --color-primary-foreground: var(--primary-foreground);
    --color-primary: var(--primary);
    --color-popover-foreground: var(--popover-foreground);
    --color-popover: var(--popover);
    --color-card-foreground: var(--card-foreground);
    --color-card: var(--card);
    --color-foreground: var(--foreground);
    --color-background: var(--background);
}

@layer base {
  * {
    @apply border-border outline-ring/50;
    }
  body {
    @apply bg-background text-foreground;
    }
}
`;
fs.writeFileSync(globalsPath, globalsContent);

const sections = [
  { name: 'HeroSection', label: 'HERO', num: 1 },
  { name: 'DestinationsSection', label: 'DESTINATIONS', num: 2 },
  { name: 'CultureSection', label: 'CULTURE & PEOPLE', num: 3 },
  { name: 'ActivitiesSection', label: 'ACTIVITIES', num: 4 },
  { name: 'BestTimeSection', label: 'BEST TIME TO VISIT', num: 5 },
  { name: 'GallerySection', label: 'PHOTO GALLERY', num: 6 },
  { name: 'PackagesSection', label: 'PACKAGES', num: 7 },
  { name: 'TestimonialsSection', label: 'TESTIMONIALS', num: 8 },
  { name: 'FaqSection', label: 'FAQ', num: 9 },
  { name: 'BlogSection', label: 'BLOG / TRAVEL STORIES', num: 10 },
  { name: 'MapSection', label: 'MAP', num: 11 },
  { name: 'FooterSection', label: 'FOOTER', num: 12 },
];

let pageImports = '';
let pageComponents = '';

for (const sec of sections) {
  const compPath = path.join(sectionsDir, \`\${sec.name}.tsx\`);
  const compContent = \`export function \${sec.name}() {
  return (
    <section id="\${sec.name.toLowerCase().replace('section', '')}" className="py-24 px-6 md:px-12 w-full max-w-7xl mx-auto">
      {/* SECTION \${sec.num}: \${sec.label} */}
      <div className="flex flex-col items-start gap-4">
        <span className="text-sm font-bold tracking-widest text-[#4a7c59] uppercase">\${sec.label}</span>
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#1a1814]">\${sec.name.replace('Section', '')} Heading</h2>
        <p className="text-[#a09a90] text-lg max-w-2xl mt-4">
          Placeholder text for the \${sec.label} section. Add your 21st.dev components here.
        </p>
      </div>
    </section>
  )
}
\`;
  fs.writeFileSync(compPath, compContent);
  pageImports += \`import { \${sec.name} } from "@/components/sections/\${sec.name}";\\n\`;
  pageComponents += \`      <\${sec.name} />\\n\`;
}

const pagePath = path.join(basePath, 'app', 'page.tsx');
const pageContent = \`\${pageImports}
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between pb-24">
\${pageComponents}    </main>
  );
}
\`;
fs.writeFileSync(pagePath, pageContent);

console.log('Project setup complete!');
