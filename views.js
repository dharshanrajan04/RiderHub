// Views module storing the HTML layouts for RiderHub Kinetic OS

export const views = {
  landing: `
    <!-- Landing Page Navigation -->
    <header class="fixed top-0 w-full z-50 bg-surface/70 backdrop-blur-3xl border-b border-outline-variant/15 shadow-2xl">
      <nav class="flex justify-between items-center w-full px-margin-desktop py-4 max-w-container-max mx-auto">
        <div class="font-display-lg text-[24px] tracking-tighter text-primary">RIDERHUB</div>
        <div class="hidden md:flex gap-8 items-center">
          <a class="text-primary border-b border-primary pb-1 font-label-caps text-label-caps transition-all hover:scale-105" href="#/">Missions</a>
          <a class="text-on-surface-variant font-label-caps text-label-caps hover:text-primary hover:scale-105 transition-all" href="#/dashboard">Telemetry</a>
          <a class="text-on-surface-variant font-label-caps text-label-caps hover:text-primary hover:scale-105 transition-all" href="#/garage">Garage</a>
          <a class="text-on-surface-variant font-label-caps text-label-caps hover:text-primary hover:scale-105 transition-all" href="#/team">Network</a>
        </div>
        <div class="flex gap-4 items-center">
          <a href="#/auth" class="hidden md:block text-on-surface-variant font-label-caps text-label-caps transition-opacity hover:opacity-80">Login</a>
          <button id="landing-theme-toggle-btn" class="material-symbols-outlined text-primary cursor-pointer hover:opacity-75 transition-opacity" title="Toggle Theme">light_mode</button>
          <a href="#/auth" class="bg-primary text-background font-label-caps text-label-caps px-6 py-2 rounded-full transition-transform active:scale-95 inline-block text-center">
            Start Ride
          </a>
        </div>
      </nav>
    </header>

    <main class="relative z-10 pt-32">
      <!-- Hero Section -->
      <section class="min-h-[819px] flex flex-col items-center justify-center text-center px-margin-mobile md:px-margin-desktop mb-24">
        <div class="relative inline-block mb-4">
          <span class="font-label-caps text-label-caps text-secondary tracking-[0.4em] uppercase opacity-60">System Ready: Kinetic v4.2</span>
          <div class="h-px w-12 bg-secondary absolute -right-16 top-1/2"></div>
          <div class="h-px w-12 bg-secondary absolute -left-16 top-1/2"></div>
        </div>
        <h1 class="font-display-lg text-[40px] md:text-[84px] leading-tight text-primary mb-6 tracking-tighter max-w-4xl terminal-boot">
          RiderHub: <span class="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Kinetic OS</span>
        </h1>
        <p class="font-body-md text-on-surface-variant text-lg md:text-xl max-w-2xl mb-12">
          The private command center for elite riding groups. Precision telemetry, encrypted coordination, and decentralized intelligence.
        </p>
        <div class="flex flex-col md:flex-row gap-6">
          <a href="#/dashboard" class="bg-primary text-background px-10 py-4 font-label-caps text-label-caps text-sm tracking-widest rounded-none border border-primary hover:bg-transparent hover:text-primary transition-all duration-300 scale-102 active:scale-98 glow-pulse text-center">
            INITIALIZE MISSION
          </a>
          <a href="#/dashboard" class="bg-transparent text-primary px-10 py-4 font-label-caps text-label-caps text-sm tracking-widest border border-outline-variant hover:border-primary transition-all duration-300 text-center">
            VIEW TELEMETRY
          </a>
        </div>
        <!-- Animated Hero Asset -->
        <div class="mt-20 w-full max-w-5xl aspect-video rounded-xl overflow-hidden glass-card relative">
          <div class="scanline absolute w-full h-[2px] opacity-20" style="background: linear-gradient(to right, transparent, #c7c6c6, transparent); animation: scan 4s linear infinite;"></div>
          <img class="w-full h-full object-cover opacity-40 grayscale contrast-125" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDs2ZjMu_69RYIcHxXkq537_IG2mzU0CocbmHopn1lydKG38WWJGlcH98QYZRv6IqBNTlk_k6A-q6b8EECnGltNmtu8XVcVOcMvmXF3arm5uxYFaYVnU4KOKY0vJBWD3jyVkpH2rnMbhSzHPWIzmMhbPc8a-TZyqwI0T0iXRdjgQJKK9q3fKUlr0ucJ3JWe6EknAWOvHDfdN_9oozvlFObCv-Z6Y9Rjz481TUDrXVmBpmRGTtbhL_vMVd7TFVtIi_2NzAnOTI7XvJOC"/>
          <div class="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
          <div class="absolute bottom-8 left-8 flex gap-12 text-left">
            <div>
              <p class="font-label-caps text-[10px] text-on-surface-variant mb-1">CORE TEMP</p>
              <p class="font-data-metric text-primary">82°C</p>
            </div>
            <div>
              <p class="font-label-caps text-[10px] text-on-surface-variant mb-1">OS STATUS</p>
              <p class="font-data-metric text-primary">NOMINAL</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Features Section: Mission-Critical Systems -->
      <section class="px-margin-mobile md:px-margin-desktop py-24 max-w-container-max mx-auto text-left">
        <div class="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <span class="font-label-caps text-label-caps text-secondary mb-4 block">01 / CAPABILITIES</span>
            <h2 class="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary tracking-tight">Mission-Critical Systems</h2>
          </div>
          <div class="h-px flex-grow bg-outline-variant/30 mx-8 hidden md:block mb-4"></div>
          <p class="font-body-md text-on-surface-variant max-w-xs text-sm">Engineered for absolute reliability in high-stakes environments.</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <!-- Card 1: The Vault -->
          <a href="#/vault" class="glass-card p-8 group hover:border-primary/45 transition-all duration-500 flex flex-col justify-between">
            <div>
              <div class="mb-8 w-12 h-12 flex items-center justify-center border border-outline-variant group-hover:border-primary transition-colors">
                <span class="material-symbols-outlined text-secondary group-hover:text-primary">account_balance_wallet</span>
              </div>
              <h3 class="font-headline-lg text-headline-lg-mobile text-primary mb-4">The Vault</h3>
              <p class="font-body-md text-on-surface-variant text-sm mb-8">
                Financial engine designed for seamless expense splitting. Precision accounting for shared expedition costs.
              </p>
            </div>
            <span class="font-label-caps text-[10px] text-primary tracking-widest opacity-40 group-hover:opacity-100 transition-opacity">ACCESS_PROTOCOL</span>
          </a>
          <!-- Card 2: Telemetry Stream -->
          <a href="#/dashboard" class="glass-card p-8 group hover:border-primary/45 transition-all duration-500 flex flex-col justify-between">
            <div>
              <div class="mb-8 w-12 h-12 flex items-center justify-center border border-outline-variant group-hover:border-primary transition-colors">
                <span class="material-symbols-outlined text-secondary group-hover:text-primary">sensors</span>
              </div>
              <h3 class="font-headline-lg text-headline-lg-mobile text-primary mb-4">Telemetry Stream</h3>
              <p class="font-body-md text-on-surface-variant text-sm mb-8">
                Real-time biometrics and machine diagnostics. Stay synced with live tracking and signal strength mapping.
              </p>
            </div>
            <span class="font-label-caps text-[10px] text-primary tracking-widest opacity-40 group-hover:opacity-100 transition-opacity">CONNECTING...</span>
          </a>
          <!-- Card 3: Team Hub -->
          <a href="#/team" class="glass-card p-8 group hover:border-primary/45 transition-all duration-500 flex flex-col justify-between">
            <div>
              <div class="mb-8 w-12 h-12 flex items-center justify-center border border-outline-variant group-hover:border-primary transition-colors">
                <span class="material-symbols-outlined text-secondary group-hover:text-primary">hub</span>
              </div>
              <h3 class="font-headline-lg text-headline-lg-mobile text-primary mb-4">Team Hub</h3>
              <p class="font-body-md text-on-surface-variant text-sm mb-8">
                Encrypted coordination for private rider groups. Secure communications and tactical position sharing.
              </p>
            </div>
            <span class="font-label-caps text-[10px] text-primary tracking-widest opacity-40 group-hover:opacity-100 transition-opacity">ENCRYPTED_LINE</span>
          </a>
          <!-- Card 4: Location Intel -->
          <a href="#/reviews" class="glass-card p-8 group hover:border-primary/45 transition-all duration-500 flex flex-col justify-between">
            <div>
              <div class="mb-8 w-12 h-12 flex items-center justify-center border border-outline-variant group-hover:border-primary transition-colors">
                <span class="material-symbols-outlined text-secondary group-hover:text-primary">explore</span>
              </div>
              <h3 class="font-headline-lg text-headline-lg-mobile text-primary mb-4">Location Intel</h3>
              <p class="font-body-md text-on-surface-variant text-sm mb-8">
                Rider-sourced intelligence reports. Discover verified fuel points, safe-zones, and high-traction sectors.
              </p>
            </div>
            <span class="font-label-caps text-[10px] text-primary tracking-widest opacity-40 group-hover:opacity-100 transition-opacity">INTEL_FEED</span>
          </a>
        </div>
      </section>

      <!-- Activity Section: Network Pulse -->
      <section class="px-margin-mobile md:px-margin-desktop py-32 bg-surface-container-low relative overflow-hidden">
        <div class="absolute inset-0 grid-overlay opacity-20 pointer-events-none"></div>
        <div class="max-w-container-max mx-auto relative z-10">
          <div class="text-center mb-24">
            <span class="font-label-caps text-label-caps text-secondary uppercase tracking-[0.5em] mb-4 block">Live Network Status</span>
            <h2 class="font-display-lg text-primary text-[48px] md:text-[64px] tracking-tight">Network Pulse</h2>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 border border-outline-variant/20 bg-background/50 backdrop-blur-md">
            <div class="p-12 border-b md:border-b-0 md:border-r border-outline-variant/20 flex flex-col items-center group transition-colors hover:bg-white/5">
              <p class="font-label-caps text-label-caps text-secondary mb-6 group-hover:text-primary transition-colors">RANGE EXPLOITED</p>
              <h4 class="font-data-metric text-[56px] text-primary mb-2">1.2M KM</h4>
              <div class="w-12 h-1 bg-primary mb-4 scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
              <p class="font-body-md text-on-surface-variant text-xs opacity-50">Total traversed across global sectors</p>
            </div>
            <div class="p-12 border-b md:border-b-0 md:border-r border-outline-variant/20 flex flex-col items-center group transition-colors hover:bg-white/5">
              <p class="font-label-caps text-label-caps text-secondary mb-6 group-hover:text-primary transition-colors">ACTIVE EXPEDITIONS</p>
              <h4 class="font-data-metric text-[56px] text-primary mb-2">842</h4>
              <div class="w-12 h-1 bg-primary mb-4 scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
              <p class="font-body-md text-on-surface-variant text-xs opacity-50">Live tactical missions in progress</p>
            </div>
            <div class="p-12 flex flex-col items-center group transition-colors hover:bg-white/5">
              <p class="font-label-caps text-label-caps text-secondary mb-6 group-hover:text-primary transition-colors">INTEL REPORTS</p>
              <h4 class="font-data-metric text-[56px] text-primary mb-2">15.4K</h4>
              <div class="w-12 h-1 bg-primary mb-4 scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
              <p class="font-body-md text-on-surface-variant text-xs opacity-50">Rider-verified point-of-interest updates</p>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="py-32 px-margin-mobile md:px-margin-desktop text-center max-w-4xl mx-auto">
        <div class="glass-card p-12 md:p-24 relative overflow-hidden">
          <div class="absolute -top-24 -right-24 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
          <div class="absolute -bottom-24 -left-24 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
          <h2 class="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-8 relative z-10">Ready to initiate protocol?</h2>
          <p class="font-body-md text-on-surface-variant mb-12 relative z-10 max-w-lg mx-auto">
            Join the private network. Deploy your telemetry. Command your mission.
          </p>
          <div class="flex flex-wrap justify-center gap-6 relative z-10">
            <a href="#/auth" class="bg-primary text-background font-label-caps text-label-caps px-12 py-5 rounded-full glow-pulse transform hover:scale-105 transition-all text-center">
              DEPLOY KINETIC OS
            </a>
          </div>
        </div>
      </section>
    </main>

    <footer class="w-full py-12 border-t border-outline-variant/10 bg-surface-container-lowest relative z-10 text-left">
      <div class="flex flex-col md:flex-row justify-between items-center px-margin-desktop gap-4 max-w-container-max mx-auto">
        <div class="font-label-caps text-label-caps text-primary">RIDERHUB</div>
        <div class="flex gap-8">
          <a class="text-on-surface-variant font-body-md text-body-md hover:text-primary transition-opacity hover:opacity-80" href="#">Privacy</a>
          <a class="text-on-surface-variant font-body-md text-body-md hover:text-primary transition-opacity hover:opacity-80" href="#">Terms</a>
          <a class="text-on-surface-variant font-body-md text-body-md hover:text-primary transition-opacity hover:opacity-80" href="#">Safety</a>
          <a class="text-on-surface-variant font-body-md text-body-md hover:text-primary transition-opacity hover:opacity-80" href="#">Contact</a>
        </div>
        <p class="text-secondary font-body-md text-body-md opacity-40">
          © 2024 RIDERHUB KINETIC OS. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  `,

  auth: `
    <header class="relative z-10 w-full px-margin-mobile md:px-margin-desktop py-8 text-left">
      <div class="max-w-container-max mx-auto flex justify-between items-center">
        <a href="#/" class="font-display-lg text-[24px] md:text-display-lg tracking-tighter text-primary">RiderHub</a>
        <div class="flex gap-4 items-center">
          <button id="auth-theme-toggle-btn" class="material-symbols-outlined text-primary cursor-pointer hover:opacity-75 transition-opacity" title="Toggle Theme">light_mode</button>
          <span class="hidden md:block font-label-caps text-label-caps text-on-surface-variant opacity-50">KINETIC OS v2.4</span>
        </div>
      </div>
    </header>

    <main class="relative z-10 flex-grow flex items-center justify-center px-margin-mobile py-12">
      <div class="w-full max-w-[900px] grid md:grid-cols-2 glass-panel rounded-xl overflow-hidden shadow-2xl relative text-left">
        <!-- Specular Edge -->
        <div class="absolute inset-0 pointer-events-none specular-highlight rounded-xl"></div>
        <!-- Left Side: Visual/Context -->
        <div class="hidden md:flex flex-col justify-between p-12 border-r border-outline-variant/20 bg-surface-container-lowest/40">
          <div>
            <div class="w-12 h-1 px-1 bg-primary/20 mb-8 overflow-hidden relative">
              <div class="pulse-line absolute h-full w-[50%] bg-primary shadow-[0_0_10px_white]"></div>
            </div>
            <h2 class="font-headline-lg text-headline-lg text-primary mb-4 leading-tight">Welcome to the Flight Deck.</h2>
            <p class="text-on-surface-variant max-w-xs">Initialize your neural link to access telemetry, mission parameters, and the global rider network.</p>
          </div>
          <div class="space-y-6">
            <div class="flex items-center gap-4 group">
              <div class="w-10 h-10 flex items-center justify-center rounded-full border border-outline-variant/30 group-hover:border-primary/50 transition-colors">
                <span class="material-symbols-outlined text-primary">terminal</span>
              </div>
              <div>
                <p class="font-label-caps text-label-caps text-primary">Secure Access</p>
                <p class="text-[10px] text-on-surface-variant opacity-60">AES-256 ENCRYPTED PORTAL</p>
              </div>
            </div>
          </div>
        </div>
        <!-- Right Side: Auth Form -->
        <div class="p-8 md:p-12 flex flex-col">
          <div class="mb-8">
            <h3 class="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-2 terminal-boot">Identify Operator</h3>
            <p class="font-label-caps text-[10px] text-on-surface-variant tracking-[0.2em]">AUTHENTICATION REQUIRED</p>
          </div>
          <!-- Tabs -->
          <div class="flex gap-8 mb-10 border-b border-outline-variant/20">
            <button class="pb-4 font-label-caps text-label-caps text-primary border-b border-primary transition-all active:scale-95" id="tab-signin">Sign In</button>
            <button class="pb-4 font-label-caps text-label-caps text-on-surface-variant hover:text-primary transition-all active:scale-95" id="tab-enlist">Enlist</button>
          </div>
          <!-- Form -->
          <form class="space-y-8" onsubmit="return false">
            <div class="space-y-2 group">
              <label class="font-label-caps text-label-caps text-on-surface-variant group-focus-within:text-primary transition-colors">Operator ID</label>
              <div class="relative glow-border transition-all">
                <input class="w-full bg-surface-container/50 border border-outline-variant/30 text-primary p-4 rounded-none focus:ring-0 focus:border-primary/50 transition-all placeholder:text-on-surface-variant/30 font-label-caps text-sm" placeholder="OPERATOR@HUB.SYSTEM" type="email" value="alex@riderhub.system"/>
                <div class="absolute right-4 top-1/2 -translate-y-1/2 opacity-30">
                  <span class="material-symbols-outlined text-primary">alternate_email</span>
                </div>
              </div>
            </div>
            <div class="space-y-2 group">
              <div class="flex justify-between items-end">
                <label class="font-label-caps text-label-caps text-on-surface-variant group-focus-within:text-primary transition-colors">Access Code</label>
                <button class="font-label-caps text-[10px] text-on-surface-variant hover:text-primary transition-colors">Forgot Code</button>
              </div>
              <div class="relative glow-border transition-all">
                <input class="w-full bg-surface-container/50 border border-outline-variant/30 text-primary p-4 rounded-none focus:ring-0 focus:border-primary/50 transition-all placeholder:text-on-surface-variant/30 font-label-caps text-sm" placeholder="••••••••" type="password" value="12345678"/>
                <div class="absolute right-4 top-1/2 -translate-y-1/2 opacity-30">
                  <span class="material-symbols-outlined text-primary">lock</span>
                </div>
              </div>
            </div>
            <div class="pt-4 space-y-4">
              <button id="btn-authorize" class="w-full py-4 bg-primary text-background font-label-caps text-label-caps font-bold hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_0_15px_rgba(253,253,252,0.3)]">
                Authorize Access
              </button>
              <button id="btn-guest" class="w-full py-4 bg-transparent border border-outline-variant/30 text-on-surface-variant font-label-caps text-label-caps hover:bg-surface-container-high transition-all active:scale-[0.98]">
                Continue as Guest
              </button>
            </div>
          </form>
          <div class="mt-12 flex justify-center gap-6">
            <span class="material-symbols-outlined text-on-surface-variant opacity-20 hover:opacity-100 cursor-pointer transition-opacity">fingerprint</span>
            <span class="material-symbols-outlined text-on-surface-variant opacity-20 hover:opacity-100 cursor-pointer transition-opacity">face_3</span>
            <span class="material-symbols-outlined text-on-surface-variant opacity-20 hover:opacity-100 cursor-pointer transition-opacity">key</span>
          </div>
        </div>
      </div>
    </main>

    <footer class="relative z-10 w-full py-12 border-t border-outline-variant/10 bg-surface-container-lowest flex flex-col md:flex-row justify-between items-center px-margin-desktop gap-4">
      <div class="font-label-caps text-label-caps text-primary">RIDERHUB</div>
      <div class="flex gap-8">
        <a class="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-opacity hover:opacity-80" href="#">Privacy</a>
        <a class="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-opacity hover:opacity-80" href="#">Terms</a>
        <a class="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-opacity hover:opacity-80" href="#">Safety</a>
        <a class="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-opacity hover:opacity-80" href="#">Contact</a>
      </div>
      <div class="font-body-md text-body-md text-secondary opacity-50">© 2024 RIDERHUB KINETIC OS. ALL RIGHTS RESERVED.</div>
    </footer>
  `,
  dashboard: `
    <main class="mt-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto pb-32 text-left space-y-gutter">
      <!-- 1. HOME (System Title & Time Clock) -->
      <section class="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 relative z-10">
        <div>
          <h1 class="font-display-lg text-display-lg bg-gradient-to-r from-primary via-white to-primary bg-clip-text text-transparent bg-[length:200%_auto] animate-pulse mb-2 terminal-boot" style="animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite, gradientMove 8s ease infinite; background-size: 200% auto;">Systems Online.</h1>
          <p class="text-on-surface-variant max-w-xl opacity-80" style="animation: pulse 3s infinite;">Operator neural link active. Encrypted communications stable. Your tactical dashboard is synced.</p>
        </div>
        <div class="flex items-center gap-4">
          <div class="text-right hidden lg:block">
            <span class="font-label-caps text-[10px] text-outline block mb-1">LOCAL TIME</span>
            <span class="font-data-metric text-2xl text-primary" id="current-time">00:00:00</span>
          </div>
        </div>
      </section>

      <!-- Bento Grid (12-column layout) -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
        
        <!-- Left Side (Spans 8 columns on desktop) -->
        <div class="lg:col-span-8 space-y-gutter">
          
          <!-- 2. CURRENT TRIP Module -->
          <div class="backdrop-blur-xl bg-white/5 border border-white/20 specular-highlight p-8 rounded-xl shadow-[0_0_30px_rgba(253,253,252,0.15)] relative overflow-hidden group">
            <div class="absolute inset-0 pointer-events-none specular-highlight rounded-xl"></div>
            <!-- Glassmorphic ambient glow -->
            <div class="absolute -top-32 -right-32 w-64 h-64 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-all duration-700"></div>
            
            <div class="flex justify-between items-start mb-8 relative z-10">
              <div id="dashboard-trip-details-trigger" class="cursor-pointer group/title">
                <span class="font-label-caps text-[10px] text-on-surface-variant block mb-2 group-hover/title:text-primary transition-colors flex items-center gap-1.5 tracking-widest">
                  ACTIVE EXPEDITION
                  <span class="material-symbols-outlined text-[12px] opacity-50 group-hover/title:opacity-100 group-hover/title:rotate-90 transition-all">settings</span>
                </span>
                <h2 id="dashboard-trip-title" class="font-headline-lg text-[32px] text-primary group-hover/title:text-white transition-colors flex items-center gap-2 drop-shadow-[0_0_8px_rgba(253,253,252,0.3)]">
                  Trans-Alpine Crossing
                </h2>
                <p id="dashboard-trip-route" class="font-label-caps text-[11px] text-outline mt-1 group-hover/title:text-primary transition-colors">
                  Milan &rarr; Stelvio Pass
                </p>
              </div>
            </div>

            <!-- Countdown Timer -->
            <div class="grid grid-cols-4 gap-4 mb-8 relative z-10">
              <div class="text-center group/timer">
                <div id="countdown-days" class="font-data-metric text-[56px] md:text-[72px] font-bold text-primary drop-shadow-[0_0_15px_rgba(253,253,252,0.6)] tracking-tighter transition-all group-hover/timer:scale-105">02</div>
                <div class="font-label-caps text-[10px] text-outline tracking-widest mt-2">DAYS</div>
              </div>
              <div class="text-center border-l border-white/10 group/timer">
                <div id="countdown-hours" class="font-data-metric text-[56px] md:text-[72px] font-bold text-primary drop-shadow-[0_0_15px_rgba(253,253,252,0.6)] tracking-tighter transition-all group-hover/timer:scale-105">16</div>
                <div class="font-label-caps text-[10px] text-outline tracking-widest mt-2">HOURS</div>
              </div>
              <div class="text-center border-l border-white/10 group/timer">
                <div id="countdown-minutes" class="font-data-metric text-[56px] md:text-[72px] font-bold text-primary drop-shadow-[0_0_15px_rgba(253,253,252,0.6)] tracking-tighter transition-all group-hover/timer:scale-105">45</div>
                <div class="font-label-caps text-[10px] text-outline tracking-widest mt-2">MINS</div>
              </div>
              <div class="text-center border-l border-white/10 group/timer relative">
                <div id="countdown-seconds" class="font-data-metric text-[56px] md:text-[72px] font-bold text-primary drop-shadow-[0_0_20px_rgba(253,253,252,0.8)] tracking-tighter transition-all group-hover/timer:scale-105">28</div>
                <div class="font-label-caps text-[10px] text-outline tracking-widest mt-2">SECS</div>
              </div>
            </div>

            <!-- Start & Stay Parameters -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 border-t border-b border-outline-variant/15 py-4 text-xs text-on-surface-variant font-label-caps">
              <div class="flex items-center gap-2">
                <span class="material-symbols-outlined text-sm text-outline">calendar_today</span>
                <span>Starts: <span id="dashboard-trip-datetime" class="text-primary font-medium">—</span></span>
              </div>
              <div class="flex items-center gap-2">
                <span class="material-symbols-outlined text-sm text-outline">hotel</span>
                <span>Stay: <span id="dashboard-trip-stay" class="text-primary font-medium">—</span></span>
              </div>
            </div>

            <!-- Trip Statistics -->
            <div class="flex flex-wrap gap-4 border-t border-outline-variant/15 pt-6 mb-6">
              <div class="flex flex-col gap-1">
                <span class="font-label-caps text-[10px] text-outline">DISTANCE</span>
                <span id="dashboard-trip-distance" class="font-data-metric text-lg text-primary">1,240 KM</span>
              </div>
              <div class="w-px h-10 bg-outline-variant/20 mx-4"></div>
              <div id="stat-fleet-btn" class="flex flex-col gap-1 cursor-pointer hover:border-white/10 hover:bg-white/5 px-3 py-1 rounded transition-all">
                <span class="font-label-caps text-[10px] text-outline flex items-center gap-1">FLEET <span class="material-symbols-outlined text-[12px]">add</span></span>
                <span id="dashboard-trip-fleet" class="font-data-metric text-lg text-primary">8 RIDERS</span>
              </div>
              <div class="w-px h-10 bg-outline-variant/20 mx-4"></div>
              <div id="stat-budget-btn" class="flex flex-col gap-1 cursor-pointer hover:border-white/10 hover:bg-white/5 px-3 py-1 rounded transition-all">
                <span class="font-label-caps text-[10px] text-outline flex items-center gap-1">BUDGET <span class="material-symbols-outlined text-[12px]">payments</span></span>
                <span id="dashboard-trip-budget" class="font-data-metric text-lg text-primary">₹50,000</span>
              </div>
            </div>
            
            <a href="#/rides" id="dashboard-btn-start" class="w-full bg-primary text-background font-label-caps text-sm py-4 rounded-xl hover:scale-[1.02] active:scale-95 transition-all flex justify-center items-center gap-2 shadow-[0_0_20px_rgba(253,253,252,0.3)] font-bold uppercase tracking-widest text-center">
              <span class="material-symbols-outlined text-[18px]">play_arrow</span>
              START TRIP
            </a>
          </div>

          <!-- Expedition Registry Module -->
          <div class="glass-card specular-highlight p-8 rounded-xl shadow-[0px_20px_50px_rgba(0,0,0,0.5)] relative card-cyber-hover cyber-scanline">
            <div class="absolute inset-0 pointer-events-none specular-highlight rounded-xl"></div>
            
            <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div>
                <span class="font-label-caps text-[10px] text-outline block mb-1">
                  DECENTRALIZED LOGS
                </span>
                <h3 class="font-headline-lg-mobile text-primary text-base font-bold flex items-center gap-2">
                  <span class="material-symbols-outlined">analytics</span>
                  Expedition Registry
                </h3>
              </div>
              
              <!-- Tabs for Next / Completed -->
              <div class="flex gap-1 p-0.5 bg-surface-container-high rounded-full border border-white/10 text-xs">
                <button id="registry-tab-next" class="px-4 py-1.5 rounded-full font-label-caps font-bold transition-all bg-primary text-background text-[10px]">
                  NEXT EXPEDITIONS
                </button>
                <button id="registry-tab-completed" class="px-4 py-1.5 rounded-full font-label-caps font-bold transition-all text-on-surface-variant hover:text-primary text-[10px]">
                  COMPLETED MISSIONS
                </button>
              </div>
            </div>

            <!-- Expedition Lists -->
            <div id="registry-list-next" class="space-y-4">
              <div class="text-center py-8 text-xs opacity-50 font-label-caps">SCANNING SECTOR LOGS...</div>
            </div>
            <div id="registry-list-completed" class="space-y-4 hidden">
              <div class="text-center py-8 text-xs opacity-50 font-label-caps">SCANNING ARCHIVE DATABASE...</div>
            </div>
          </div>

          <!-- Nested grid for Ride and Profile (2 columns) -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter">
            
            <!-- 3. RIDE Module (Machine Diagnostics & Launcher) -->
            <div class="glass-card specular-highlight rounded-xl overflow-hidden flex flex-col justify-between chrome-border group/ride cursor-pointer relative">
              <div class="absolute inset-0 pointer-events-none specular-highlight rounded-xl z-20"></div>
              
              <div class="relative h-44 bg-black overflow-hidden">
                <img id="dashboard-bike-img" alt="Active Bike" class="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-screen transition-transform duration-1000 group-hover/ride:scale-110" src="https://images.unsplash.com/photo-1558981806-ec527fa84c39"/>
                <!-- Cyber Scanline Overlay -->
                <div class="absolute inset-0 pointer-events-none z-10 mix-blend-overlay opacity-30" style="background: linear-gradient(to bottom, transparent 50%, rgba(255,255,255,0.2) 50%); background-size: 100% 4px;"></div>
                
                <div class="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10"></div>
                <div class="absolute bottom-4 left-4 text-left z-20">
                  <span class="bg-primary text-background font-label-caps text-[8px] px-2 py-0.5 rounded border border-white/10 inline-block mb-1 uppercase tracking-widest font-bold shadow-[0_0_8px_rgba(253,253,252,0.3)]">Riding Machine</span>
                  <h3 id="dashboard-bike-name" class="font-headline-lg-mobile text-primary text-base font-bold drop-shadow-[0_0_5px_rgba(253,253,252,0.3)]">—</h3>
                  <div id="dashboard-bike-tags" class="flex flex-wrap gap-1.5 mt-1.5">
                    <!--cc, package, mode tags injected dynamically -->
                  </div>
                </div>
              </div>
              
              <div class="p-6 space-y-4 relative z-20">
                <div class="flex justify-between items-center text-xs font-label-caps">
                  <span class="text-outline">Odometer Mileage</span>
                  <span id="dashboard-bike-odometer" class="text-primary font-medium drop-shadow-[0_0_5px_rgba(253,253,252,0.2)]">— KM</span>
                </div>
                <button onclick="window.location.hash='#/rides'" class="w-full bg-primary text-background py-3 font-label-caps text-label-caps font-bold rounded hover:scale-[1.02] active:scale-95 text-center block text-xs shadow-[0_0_10px_rgba(253,253,252,0.1)] group-hover/ride:shadow-[0_0_15px_rgba(253,253,252,0.3)] transition-all">
                  START RIDE SESSION
                </button>
              </div>
            </div>

            <!-- 6. PROFILE Module (Operator summary) -->
            <div class="glass-card rounded-xl p-6 flex flex-col justify-between chrome-border relative overflow-hidden text-left">
              <div class="absolute inset-0 pointer-events-none specular-highlight rounded-xl"></div>
              
              <div class="flex items-center gap-4 border-b border-white/10 pb-4">
                <div class="w-16 h-16 rounded-full border border-primary/20 p-0.5 overflow-hidden flex-shrink-0">
                  <img id="dashboard-profile-pic" class="w-full h-full object-cover rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzCZNBYEhYyKlyfM4BkMqtt-QWklMqzWkEGLaGB4-IvcS2T8GAc48br_zfL225c5cNySsQRFm7zE2iOuwmv3VT0vaJY1a61qxFjGi2wfiI8I_5TzFGgwOSe24MK_EvoD2lelyujVOJFj4ZZeot21XTDFuTX_WQhuQ4RAwrpzKy6yQFxr4HV6gLuvFUdmikZqDqYCB-fiZB2dD3pj2osWzsO7L410_wRmt7iY55Q0ck36gaxl7qfrwpZ2ATqHsl_DtIZC_axRxjpL7q"/>
                </div>
                <div>
                  <h3 id="dashboard-profile-name" class="font-headline-lg-mobile text-primary text-base font-bold">Alex Thorne</h3>
                  <span id="dashboard-profile-tier" class="font-label-caps text-[9px] text-on-surface-variant uppercase tracking-widest block mt-0.5">Alpha Rider · Pro</span>
                </div>
              </div>
              
              <div class="space-y-3 py-4 flex-1 justify-center flex flex-col">
                <p id="dashboard-profile-location" class="font-body-md text-xs text-on-surface-variant flex items-center gap-2">
                  <span class="material-symbols-outlined text-sm text-outline">location_on</span>
                  <span>Stelvio Pass, Italy</span>
                </p>
                <p id="dashboard-profile-aboutme" class="font-body-md text-xs text-outline leading-relaxed line-clamp-2">
                  Adventure rider seeking high passes. Always tracking precision metrics.
                </p>
              </div>

              <button onclick="window.viewingRiderId = null; window.location.hash='#/garage'" class="w-full border border-white/10 text-primary py-2.5 font-label-caps text-label-caps rounded hover:bg-white/5 transition-colors active:scale-95 text-[10px]">
                VIEW FULL PROFILE
              </button>
            </div>
          </div>
        </div>

        <!-- Right Side (Spans 4 columns on desktop) -->
        <div class="lg:col-span-4 space-y-gutter">
          
          <!-- Upcoming Expedition Card -->
          <div id="dashboard-upcoming-trip-card" class="glass-card rounded-xl p-6 border border-primary/20 bg-primary/5 flex flex-col gap-4 text-left relative overflow-hidden hidden group/upcoming">
            <div class="absolute inset-0 pointer-events-none specular-highlight rounded-xl"></div>
            <div class="absolute -bottom-16 -right-16 w-32 h-32 bg-primary/10 rounded-full blur-2xl group-hover/upcoming:bg-primary/20 transition-all duration-500"></div>
            <div class="flex justify-between items-start relative z-10">
              <div>
                <span class="font-label-caps text-[9px] text-primary uppercase tracking-widest block mb-1">UPCOMING EXPEDITION</span>
                <h3 id="upcoming-trip-name" class="font-headline-lg-mobile text-primary text-sm font-bold group-hover/upcoming:text-white transition-colors drop-shadow-[0_0_5px_rgba(253,253,252,0.3)]">—</h3>
                <p id="upcoming-trip-route" class="font-label-caps text-[9px] text-outline mt-0.5">—</p>
              </div>
              <span class="px-2 py-0.5 rounded text-[8px] font-label-caps bg-primary/20 text-primary border border-primary/30" id="upcoming-trip-status">
                Pre-Flight
              </span>
            </div>
            
            <div class="grid grid-cols-2 gap-4 border-t border-b border-white/5 py-3 text-xs text-on-surface-variant font-label-caps relative z-10">
              <div class="flex items-center gap-2">
                <span class="material-symbols-outlined text-[14px] text-outline">calendar_today</span>
                <span>Starts: <span id="upcoming-trip-date" class="text-primary font-medium">—</span></span>
              </div>
              <div class="flex items-center gap-2">
                <span class="material-symbols-outlined text-[14px] text-outline">schedule</span>
                <span>Time: <span id="upcoming-trip-time" class="text-primary font-medium">—</span></span>
              </div>
            </div>

            <div class="flex items-center justify-between gap-4 relative z-10">
              <div class="text-[9px] text-outline font-label-caps">
                BUDGET: <span id="upcoming-trip-budget" class="text-primary font-bold">₹0</span>
              </div>
              <button id="upcoming-trip-activate-btn" class="bg-primary text-background font-label-caps text-[8px] px-3 py-1.5 rounded-full hover:scale-105 active:scale-95 transition-transform duration-150 font-bold shadow-[0_0_8px_rgba(253,253,252,0.2)] hover:shadow-[0_0_12px_rgba(253,253,252,0.4)]">
                ACTIVATE EXPEDITION
              </button>
            </div>
          </div>

          <!-- 5. CONNECT Module (Team Code & QR) -->
          <div class="glass-card rounded-xl p-6 chrome-border flex flex-col gap-6 text-left relative overflow-hidden group/connect">
            <div class="absolute inset-0 pointer-events-none specular-highlight rounded-xl"></div>
            <div>
              <span class="font-label-caps text-[9px] text-on-surface-variant uppercase tracking-widest block mb-1">FORMATION BROADCAST</span>
              <h3 class="font-headline-lg-mobile text-primary text-base font-bold drop-shadow-[0_0_5px_rgba(253,253,252,0.3)]">Coordination Link</h3>
            </div>
            
            <div class="bg-surface-container/50 px-4 py-3 rounded-lg border border-primary/20 flex items-center justify-between group-hover/connect:border-primary/50 transition-colors shadow-[0_0_15px_rgba(253,253,252,0.05)] group-hover/connect:shadow-[0_0_20px_rgba(253,253,252,0.15)] relative">
              <div class="absolute inset-0 bg-primary/5 opacity-0 group-hover/connect:opacity-100 transition-opacity rounded-lg"></div>
              <div class="relative z-10">
                <span class="font-label-caps text-[8px] text-outline block group-hover/connect:text-primary transition-colors">CODE</span>
                <span class="font-data-metric text-sm text-primary font-bold drop-shadow-[0_0_8px_rgba(253,253,252,0.4)]">#90210-GX</span>
              </div>
              <button class="material-symbols-outlined text-outline hover:text-primary transition-colors text-lg relative z-10 hover:scale-110 active:scale-95" id="copy-btn-dashboard" onclick="navigator.clipboard.writeText('#90210-GX'); alert('Formation Code Copied!');">content_copy</button>
            </div>

            <div class="relative p-3 rounded-lg bg-white/5 flex items-center justify-center group-hover/connect:bg-white/10 transition-colors">
              <!-- Tactical Corner Brackets -->
              <div class="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary/40 group-hover/connect:border-primary transition-colors rounded-tl"></div>
              <div class="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary/40 group-hover/connect:border-primary transition-colors rounded-tr"></div>
              <div class="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary/40 group-hover/connect:border-primary transition-colors rounded-bl"></div>
              <div class="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary/40 group-hover/connect:border-primary transition-colors rounded-br"></div>
              
              <img alt="Expedition QR" class="w-36 h-36 opacity-85 object-contain group-hover/connect:opacity-100 transition-opacity" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIKM2tzjgMo6JWdDyXygqBb-vtLlKSZXCP6NMCK6Q0ktUIgv54Zyp0IGUDrxM3Vg8J4pIFlND2aR3GUBOHR1jn5BJT5FVOow2x8rqzl6Q8KUsY2G0c3f6l8uV_vC_NBzwd1RA1hymAJPke2SGjEUVUyA0kJhJGhxRB6QysYWJYo5yQt67a16Xlt9BYAZmK85zZ2sY3NCuFJBrvNkkQQn9NEeDmS6ab8OPN2tgTTmXOXbUNFRaVhoL05pfuiK2BzuENZwpF8hO4QU20"/>
            </div>
          </div>

          <!-- 4. JOIN TRIP Module -->
          <div class="glass-card p-6 rounded-xl text-left border border-white/10 group/join hover:border-primary/30 transition-colors">
            <h3 class="font-label-caps text-label-caps text-primary mb-4 tracking-widest uppercase group-hover/join:drop-shadow-[0_0_5px_rgba(253,253,252,0.3)] transition-all">JOIN ACTIVE EXPEDITION</h3>
            <div class="relative group">
              <input id="sidebar-trip-input" class="w-full bg-surface-container-low border border-outline-variant/20 rounded-lg px-4 py-3.5 font-label-caps text-label-caps text-xs focus:outline-none focus:border-primary focus:shadow-[0_0_15px_rgba(253,253,252,0.1)] transition-all placeholder:text-outline/40 pr-12" placeholder="ENTER TRIP CODE..." type="text"/>
              <button id="sidebar-trip-btn" class="absolute right-2 top-2 bg-primary text-on-primary p-2 rounded-lg transition-transform group-focus-within:translate-x-1 hover:scale-105 active:scale-95 shadow-[0_0_5px_rgba(253,253,252,0.2)]">
                <span class="material-symbols-outlined leading-none text-sm">arrow_forward</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </main>
  `,

  team: `
    <main class="pt-24 pb-32 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto text-left space-y-gutter">
      <!-- Title Header -->
      <section class="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 class="font-display-lg text-display-lg text-primary mb-2">Comms Network.</h1>
          <p class="text-on-surface-variant max-w-xl">Encrypted decentralized communications with active expedition fleet operators.</p>
        </div>
      </section>

      <!-- Teams Hub Layout -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-stretch">
        
        <!-- Sidebar - Channel / Operator List (Spans 4 columns) -->
        <div class="lg:col-span-4 flex flex-col gap-gutter">
          <!-- Active Expedition Info -->
          <div class="glass-card p-6 rounded-xl border border-white/10 flex flex-col gap-4">
            <div>
              <span class="font-label-caps text-[9px] text-outline uppercase tracking-widest block mb-1">FORMATION METRICS</span>
              <h3 id="comms-active-trip-name" class="font-headline-lg-mobile text-primary text-base font-bold">—</h3>
            </div>
            
            <div class="grid grid-cols-2 gap-3 text-xs text-on-surface-variant font-label-caps border-t border-white/5 pt-3">
              <div>
                <span class="text-[8px] text-outline block">CHANNEL CODE</span>
                <span id="comms-active-trip-code" class="text-primary font-bold font-data-metric text-xs">—</span>
              </div>
              <div>
                <span class="text-[8px] text-outline block">OPERATORS</span>
                <span id="comms-active-trip-count" class="text-primary font-bold font-data-metric text-xs">—</span>
              </div>
            </div>
          </div>

          <!-- Operators list (Teams Panel style) -->
          <div class="glass-card p-6 rounded-xl border border-white/10 flex flex-col flex-1 min-h-[350px]">
            <h3 class="font-label-caps text-label-caps text-primary tracking-widest border-b border-white/10 pb-4 mb-4 flex items-center gap-2">
              <span class="material-symbols-outlined text-[16px] text-primary">groups</span>
              ACTIVE CHANNELS
            </h3>
            
            <!-- Channels/DM list -->
            <div class="space-y-2 flex-1 overflow-y-auto max-h-[300px]" id="comms-channels-list">
              <!-- Default Group Channel -->
              <div class="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary/10 border border-primary/30 text-primary cursor-pointer hover:bg-primary/20 transition-all font-label-caps text-[11px]" id="channel-general">
                <span class="material-symbols-outlined text-sm">forum</span>
                <span># SECURE-EXPEDITION-CHAT</span>
                <span class="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e] ml-auto"></span>
              </div>
              
              <!-- Divider -->
              <div class="text-[8px] font-label-caps text-outline/50 tracking-widest pt-3 pb-1 uppercase">Direct DMs</div>
              
              <!-- Operators (Riders in current trip) rendered dynamically here -->
              <div class="space-y-1" id="comms-operators-list">
                <!-- Dynamically injected operators -->
              </div>
            </div>
          </div>
        </div>

        <!-- Chat Console - Teams Chat Window (Spans 8 columns) -->
        <div class="lg:col-span-8 flex flex-col h-[520px]">
          <div class="glass-card rounded-xl overflow-hidden chrome-border flex flex-col flex-1 relative shadow-[0_20px_50px_rgba(0,0,0,0.5)] bg-black/30">
            <div class="absolute inset-0 pointer-events-none specular-highlight rounded-xl"></div>
            
            <!-- Chat Header -->
            <div class="p-6 border-b border-white/10 flex justify-between items-center bg-surface-container-lowest/50 backdrop-blur-md">
              <div class="space-y-1">
                <span class="font-label-caps text-[9px] text-outline block">DECENTRALIZED ENCRYPTED CHANNEL</span>
                <h3 id="comms-chat-title" class="font-headline-lg-mobile text-primary text-sm font-bold flex items-center gap-1.5">
                  <span class="material-symbols-outlined text-[16px] text-primary">forum</span>
                  # SECURE-EXPEDITION-CHAT
                </h3>
              </div>
              <div class="flex items-center gap-2 px-3 py-1 bg-surface-container-high rounded-full border border-outline-variant/30">
                <span class="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_#22c55e]"></span>
                <span class="font-label-caps text-[8px] text-primary">ENCRYPTION ACTIVE</span>
              </div>
            </div>

            <!-- Chat Message History -->
            <div class="flex-1 p-6 overflow-y-auto space-y-4 max-h-[320px] bg-black/20" id="comms-chat-messages">
              <!-- Chat messages loaded here -->
            </div>

            <!-- Message Input console -->
            <div class="p-4 bg-surface-container-lowest/50 border-t border-white/10 flex gap-3 items-center">
              <input id="comms-chat-input" class="w-full bg-surface-container-low border border-outline-variant/20 rounded-lg px-4 py-3 font-body-md text-xs focus:outline-none focus:border-primary text-primary placeholder:text-outline/40" placeholder="Type a secure message to active fleet..." type="text"/>
              <button id="comms-chat-send" class="bg-primary text-background font-label-caps text-[10px] px-5 py-3 rounded-lg hover:scale-105 active:scale-95 transition-transform duration-150 flex items-center gap-1.5 font-bold">
                <span class="material-symbols-outlined text-[14px]">send</span>
                SEND
              </button>
            </div>
          </div>
        </div>

      </div>

      <!-- original Rider Passports Grid (kept at bottom for management!) -->
      <section class="border-t border-white/10 pt-12 mt-12">
        <div class="flex items-center justify-between mb-8 border-l-4 border-primary pl-4">
          <div>
            <h2 class="font-headline-lg text-headline-lg text-primary">Fleet Passport Database</h2>
            <p class="font-body-md text-body-md text-on-surface-variant">Verify operator credentials and secure links</p>
          </div>
          <div class="hidden md:flex gap-2">
            <button id="invite-rider-btn" class="bg-primary text-on-primary px-4 py-2 rounded-lg font-label-caps text-label-caps hover:scale-[1.02] transition-transform active:scale-95">ADD OPERATOR</button>
          </div>
        </div>

        <div id="riders-grid-container" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          <!-- Dynamic rider cards appended here -->
        </div>
      </section>
    </main>
  `,

  vault: `
    <main class="pt-24 px-4 max-w-md mx-auto pb-32 text-left">
      <!-- Vault Sub-Tab Navigation -->
      <div class="flex gap-2 p-1 bg-surface-container rounded-full border border-white/5 mb-6">
        <button id="vault-btn-expenses" class="flex-1 py-2 rounded-full font-label-caps text-label-caps font-bold transition-all bg-primary text-background">
          EXPENSES
        </button>
        <button id="vault-btn-budgets" class="flex-1 py-2 rounded-full font-label-caps text-label-caps font-bold transition-all text-on-surface-variant hover:text-primary">
          BUDGETS
        </button>
      </div>

      <!-- Main Balance Segment -->
      <section class="mt-4 mb-6">
        <p class="font-label-caps text-label-caps text-on-surface-variant opacity-60">VAULT / FINANCIAL ENGINE</p>
        <h1 class="font-display-lg text-display-lg text-primary mt-2" id="vault-balance">₹2,450.00</h1>
        <div class="flex items-center gap-2 mt-1">
          <div class="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
          <span class="font-label-caps text-[10px] text-primary tracking-widest">LIVE SYNC ACTIVE</span>
        </div>
      </section>

      <!-- VIEW A: EXPENSES -->
      <div id="vault-view-expenses" class="space-y-6">
        <!-- Spend Chart (Glassmorphism) -->
        <section class="glass-panel rounded-xl p-6 specular-highlight relative">
          <div class="flex justify-between items-end h-32 gap-3">
            <div class="flex flex-col items-center flex-1 gap-2">
              <div class="w-full bg-white/5 rounded-t-sm relative group overflow-hidden" style="height: 40%;"></div>
              <span class="font-label-caps text-[8px] opacity-40">MON</span>
            </div>
            <div class="flex flex-col items-center flex-1 gap-2">
              <div class="w-full bg-white/10 rounded-t-sm relative group overflow-hidden" style="height: 65%;"></div>
              <span class="font-label-caps text-[8px] opacity-40">TUE</span>
            </div>
            <div class="flex flex-col items-center flex-1 gap-2">
              <div class="w-full bg-white/20 rounded-t-sm relative group overflow-hidden" style="height: 90%;"></div>
              <span class="font-label-caps text-[8px] text-primary">WED</span>
            </div>
            <div class="flex flex-col items-center flex-1 gap-2">
              <div class="w-full bg-white/5 rounded-t-sm relative group overflow-hidden" style="height: 30%;"></div>
              <span class="font-label-caps text-[8px] opacity-40">THU</span>
            </div>
            <div class="flex flex-col items-center flex-1 gap-2">
              <div class="w-full bg-white/5 rounded-t-sm relative group overflow-hidden" style="height: 50%;"></div>
              <span class="font-label-caps text-[8px] opacity-40">FRI</span>
            </div>
          </div>
          <div class="mt-6 flex justify-between items-center border-t border-white/5 pt-4">
            <div>
              <p class="font-label-caps text-[10px] opacity-50">AVG DAILY SPEND</p>
              <p class="font-data-metric text-data-metric text-primary">₹350</p>
            </div>
            <div class="text-right">
              <p class="font-label-caps text-[10px] opacity-50">PROJECTED TRIP</p>
              <p class="font-data-metric text-data-metric text-primary">₹4,200</p>
            </div>
          </div>
        </section>

        <!-- Record Expense (Nothing OS Inspired) -->
        <section class="glass-panel rounded-xl overflow-hidden specular-highlight">
          <div class="p-4 border-b border-white/10 flex justify-between items-center">
            <span class="font-label-caps text-label-caps tracking-widest">RECORD EXPENSE</span>
            <span class="material-symbols-outlined text-sm opacity-50">receipt_long</span>
          </div>
          <div class="p-6 space-y-4">
            <!-- Selectors -->
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-label-caps text-[9px] text-on-surface-variant mb-1 uppercase tracking-wider">Charge To</label>
                <select id="expense-charge-to" class="w-full bg-surface-container/50 border border-white/10 text-primary p-2 rounded text-xs focus:ring-0 focus:border-primary">
                  <option value="split">Split Equally</option>
                  <option value="rider-alex">Alex Thorne (YOU)</option>
                  <option value="rider-marc">Marcus Vane</option>
                  <option value="rider-jaxson">Jaxson Thorne</option>
                  <!-- Elena Rossi will be added dynamically in router if approved -->
                </select>
              </div>
              <div>
                <label class="block font-label-caps text-[9px] text-on-surface-variant mb-1 uppercase tracking-wider">Category</label>
                <select id="expense-category-select" class="w-full bg-surface-container/50 border border-white/10 text-primary p-2 rounded text-xs focus:ring-0 focus:border-primary">
                  <option value="Fuel">Fuel</option>
                  <option value="Food">Food</option>
                  <option value="Lodging">Lodging</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
            <div>
              <label class="block font-label-caps text-[9px] text-on-surface-variant mb-1 uppercase tracking-wider">Description</label>
              <input type="text" id="expense-desc-input" placeholder="e.g. Fuel Refill, Dinner" class="w-full bg-surface-container/50 border border-white/10 text-primary p-2 rounded text-xs focus:ring-0 focus:border-primary" />
            </div>

            <div class="text-center py-2">
              <span class="font-display-lg text-display-lg text-primary animate-pulse" id="entry-amount">₹0</span>
            </div>
            <div class="grid grid-cols-3 gap-1">
              <button class="numpad-key py-4 font-data-metric text-primary rounded-lg text-xl" data-val="1">1</button>
              <button class="numpad-key py-4 font-data-metric text-primary rounded-lg text-xl" data-val="2">2</button>
              <button class="numpad-key py-4 font-data-metric text-primary rounded-lg text-xl" data-val="3">3</button>
              <button class="numpad-key py-4 font-data-metric text-primary rounded-lg text-xl" data-val="4">4</button>
              <button class="numpad-key py-4 font-data-metric text-primary rounded-lg text-xl" data-val="5">5</button>
              <button class="numpad-key py-4 font-data-metric text-primary rounded-lg text-xl" data-val="6">6</button>
              <button class="numpad-key py-4 font-data-metric text-primary rounded-lg text-xl" data-val="7">7</button>
              <button class="numpad-key py-4 font-data-metric text-primary rounded-lg text-xl" data-val="8">8</button>
              <button class="numpad-key py-4 font-data-metric text-primary rounded-lg text-xl" data-val="9">9</button>
              <button class="numpad-key py-4 font-data-metric text-primary rounded-lg text-xl" id="numpad-clear">C</button>
              <button class="numpad-key py-4 font-data-metric text-primary rounded-lg text-xl" data-val="0">0</button>
              <button class="numpad-key py-4 bg-primary text-background rounded-lg flex items-center justify-center" id="numpad-submit">
                <span class="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </div>
        </section>
      </div>

      <!-- VIEW B: BUDGETS -->
      <div id="vault-view-budgets" class="space-y-6 hidden">
        <!-- Fixed Budget Configurator -->
        <section class="glass-panel p-4 rounded-xl space-y-3">
          <div class="flex justify-between items-center">
            <span class="font-label-caps text-label-caps tracking-widest">FIXED TRIP BUDGET</span>
            <div class="flex items-center gap-2">
              <input type="number" id="fixed-budget-input" value="80000" class="w-24 bg-surface-container/50 border border-white/10 text-primary px-2 py-1 rounded text-right font-data-metric text-sm focus:ring-0 focus:border-primary" />
              <button id="btn-update-budget" class="bg-primary text-background px-3 py-1 text-[10px] font-label-caps font-bold rounded hover:opacity-90 active:scale-95 transition-all">SET</button>
            </div>
          </div>
          <p class="font-body-md text-[10px] text-on-surface-variant leading-relaxed">
            The fixed budget is split equally among the active trip team members. Expenditures for each member will reduce their remaining allocated share.
          </p>
        </section>

        <section class="space-y-3">
          <h2 class="font-label-caps text-label-caps tracking-widest">BUDGET ALLOCATION (SPLIT)</h2>
          <div class="glass-panel p-4 rounded-xl space-y-4" id="team-budget-allocation-container">
            <div class="text-center py-4 text-xs opacity-50">Loading allocations...</div>
          </div>
        </section>

        <!-- Stats Chip Grid -->
        <section class="grid grid-cols-2 gap-3">
          <div class="bg-surface-container-high rounded-xl p-4 border border-white/5">
            <p class="font-label-caps text-[9px] opacity-40 mb-1">FUEL ECONOMY</p>
            <div class="flex items-end gap-2">
              <span class="font-data-metric text-xl text-primary">14.2</span>
              <span class="font-label-caps text-[9px] opacity-40 mb-1">km/l</span>
            </div>
          </div>
          <div class="bg-surface-container-high rounded-xl p-4 border border-white/5">
            <p class="font-label-caps text-[9px] opacity-40 mb-1">BUDGET HEALTH</p>
            <div class="flex items-end gap-2">
              <span class="font-data-metric text-xl text-primary">GOOD</span>
              <span class="font-label-caps text-[9px] text-primary/60 mb-1">82% LEFT</span>
            </div>
          </div>
        </section>
      </div>

      <!-- RECENT LOGS (Common to both) -->
      <section class="space-y-4 mt-8">
        <div class="flex justify-between items-center">
          <h2 class="font-label-caps text-label-caps tracking-widest">RECENT LOGS</h2>
          <span class="font-label-caps text-[10px] text-primary opacity-50 underline decoration-white/20 cursor-pointer">VIEW ALL</span>
        </div>
        <div class="space-y-3" id="vault-logs-list">
          <!-- Expense Card 1 -->
          <div class="glass-panel p-4 rounded-xl flex items-center gap-4 relative overflow-hidden group">
            <div class="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center border border-white/10">
              <span class="material-symbols-outlined text-primary">local_gas_station</span>
            </div>
            <div class="flex-1">
              <h3 class="font-headline-lg-mobile text-[16px] text-primary">Premium Fuel</h3>
              <p class="font-label-caps text-[10px] opacity-50">Shell V-Power • 14:30</p>
            </div>
            <div class="text-right">
              <p class="font-data-metric text-[18px] text-primary">₹42.00</p>
              <div class="flex items-center justify-end gap-1 mt-1">
                <span class="text-[9px] font-label-caps opacity-60">Alex Paid</span>
              </div>
            </div>
          </div>
          <!-- Expense Card 2 -->
          <div class="glass-panel p-4 rounded-xl flex items-center gap-4 relative overflow-hidden group">
            <div class="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center border border-white/10">
              <span class="material-symbols-outlined text-primary">restaurant</span>
            </div>
            <div class="flex-1">
              <h3 class="font-headline-lg-mobile text-[16px] text-primary">Mountain Diner</h3>
              <p class="font-label-caps text-[10px] opacity-50">Lunch Break • 12:15</p>
            </div>
            <div class="text-right">
              <p class="font-data-metric text-[18px] text-primary">₹68.50</p>
              <div class="flex items-center justify-end gap-1 mt-1">
                <span class="text-[9px] font-label-caps opacity-60">You Paid</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  `,

  garage: `
    <main class="pt-24 px-margin-mobile max-w-container-max mx-auto pb-32 text-left space-y-gutter">
      <!-- Garage Sub-Tab Navigation -->
      <div class="flex gap-2 p-1 bg-surface-container rounded-full border border-white/5 max-w-md mx-auto">
        <button id="garage-btn-profile" class="flex-1 py-2 rounded-full font-label-caps text-label-caps font-bold transition-all bg-primary text-background">
          MY PROFILE
        </button>
        <button id="garage-btn-telemetry" class="flex-1 py-2 rounded-full font-label-caps text-label-caps font-bold transition-all text-on-surface-variant hover:text-primary">
          ASSET TELEMETRY
        </button>
      </div>

      <!-- VIEW A: PROFILE -->
      <div id="garage-view-profile" class="space-y-gutter">
        <section class="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          <div class="md:col-span-1 glass-panel p-6 rounded-xl relative overflow-hidden flex flex-col items-center text-center">
            <div class="specular-highlight absolute inset-0 pointer-events-none"></div>
            <!-- Action Buttons at top right -->
            <div class="absolute top-4 right-4 flex gap-3 z-20">
              <button id="profile-passport-btn" class="text-on-surface-variant hover:text-primary transition-colors" title="Rider Passport">
                <span class="material-symbols-outlined text-[20px]">badge</span>
              </button>
              <button id="profile-edit-btn" class="text-on-surface-variant hover:text-primary transition-colors" title="Edit Profile">
                <span class="material-symbols-outlined text-[20px]">edit</span>
              </button>
            </div>
            <div class="w-32 h-32 rounded-full border-2 border-primary/20 p-1 mb-4 overflow-hidden shadow-[0_0_30px_rgba(255,255,255,0.05)]">
              <img id="profile-pic" class="w-full h-full object-cover rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzCZNBYEhYyKlyfM4BkMqtt-QWklMqzWkEGLaGB4-IvcS2T8GAc48br_zfL225c5cNySsQRFm7zE2iOuwmv3VT0vaJY1a61qxFjGi2wfiI8I_5TzFGgwOSe24MK_EvoD2lelyujVOJFj4ZZeot21XTDFuTX_WQhuQ4RAwrpzKy6yQFxr4HV6gLuvFUdmikZqDqYCB-fiZB2dD3pj2osWzsO7L410_wRmt7iY55Q0ck36gaxl7qfrwpZ2ATqHsl_DtIZC_axRxjpL7q"/>
            </div>
            <h1 id="profile-name" class="font-headline-lg text-headline-lg text-primary">Alex Thorne</h1>
            <p id="profile-tier" class="font-label-caps text-label-caps text-on-surface-variant mb-6 uppercase tracking-widest">Alpha Rider • Pro Tier</p>
            <div class="flex flex-wrap justify-center gap-2 mb-6">
              <span class="bg-surface-variant/50 text-secondary font-label-caps text-label-caps px-3 py-1 rounded-full border border-white/5">1200cc</span>
              <span class="bg-surface-variant/50 text-secondary font-label-caps text-label-caps px-3 py-1 rounded-full border border-white/5">SOLO RIDER</span>
              <span class="bg-surface-variant/50 text-secondary font-label-caps text-label-caps px-3 py-1 rounded-full border border-white/5">STREAK: 14D</span>
            </div>
            <!-- Profile Details: Phone, Location, About -->
            <div class="w-full text-left space-y-4 border-t border-white/10 pt-4">
              <div>
                <p class="font-label-caps text-[9px] text-on-surface-variant uppercase tracking-wider mb-1">Phone</p>
                <p id="profile-phone" class="font-body-md text-sm text-primary flex items-center gap-2">
                  <span class="material-symbols-outlined text-[16px] text-outline">call</span>
                  <span>+1 (555) 019-2834</span>
                </p>
              </div>
              <div>
                <p class="font-label-caps text-[9px] text-on-surface-variant uppercase tracking-wider mb-1">Location</p>
                <p id="profile-location" class="font-body-md text-sm text-primary flex items-center gap-2">
                  <span class="material-symbols-outlined text-[16px] text-outline">location_on</span>
                  <span>Stelvio Pass, Italy</span>
                </p>
              </div>
              <div>
                <p class="font-label-caps text-[9px] text-on-surface-variant uppercase tracking-wider mb-1">About Me</p>
                <p id="profile-about" class="font-body-md text-xs text-on-surface-variant leading-relaxed">
                  Adventure rider seeking high-altitude passes and challenging off-road tracks. Always tracking precision metrics.
                </p>
              </div>
            </div>
          </div>
          <div class="md:col-span-2 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div class="glass-panel p-6 rounded-xl flex flex-col justify-center items-center">
              <span class="material-symbols-outlined text-primary mb-2 opacity-60">route</span>
              <span class="font-data-metric text-data-metric text-primary">12.4k</span>
              <span class="font-label-caps text-label-caps text-on-surface-variant uppercase">Total KM</span>
            </div>
            <div class="glass-panel p-6 rounded-xl flex flex-col justify-center items-center">
              <span class="material-symbols-outlined text-primary mb-2 opacity-60">map</span>
              <span class="font-data-metric text-data-metric text-primary">84</span>
              <span class="font-label-caps text-label-caps text-on-surface-variant uppercase">Trips</span>
            </div>
            <div class="glass-panel p-6 rounded-xl flex flex-col justify-center items-center">
              <span class="material-symbols-outlined text-primary mb-2 opacity-60">speed</span>
              <span class="font-data-metric text-data-metric text-primary">112</span>
              <span class="font-label-caps text-label-caps text-on-surface-variant uppercase">Avg KM/H</span>
            </div>
            <div class="glass-panel p-6 rounded-xl flex flex-col justify-center items-center">
              <span class="material-symbols-outlined text-primary mb-2 opacity-60">military_tech</span>
              <span class="font-data-metric text-data-metric text-primary">#12</span>
              <span class="font-label-caps text-label-caps text-on-surface-variant uppercase">Global Rank</span>
            </div>
            <!-- Live Status Toggle -->
            <div class="col-span-2 md:col-span-4 glass-panel p-4 rounded-xl flex justify-between items-center bg-surface-container/30 border-primary/5">
              <div class="flex items-center gap-4">
                <div class="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <span class="material-symbols-outlined text-primary">location_on</span>
                </div>
                <div>
                  <p class="font-body-md text-primary font-medium">Live Location Sharing</p>
                  <p class="font-label-caps text-[10px] text-on-surface-variant uppercase">Real-time telemetry for team members</p>
                </div>
              </div>
              <button aria-checked="false" class="relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none bg-surface-variant" id="locationToggle" role="switch">
                <span class="pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out translate-x-0"></span>
              </button>
            </div>
          </div>
        </section>

        <!-- Current Ride Section -->
        <section id="current-ride-section" class="space-y-4 hidden mb-8">
          <h2 class="font-headline-lg text-headline-lg text-primary tracking-tight">Current Ride</h2>
          <div class="glass-panel rounded-xl overflow-hidden grid grid-cols-1 md:grid-cols-2 chrome-border shadow-[0px_20px_50px_rgba(0,0,0,0.5)]">
            <div class="relative h-64 md:h-auto min-h-[320px]">
              <img id="current-ride-img" class="absolute inset-0 w-full h-full object-cover" src="https://images.unsplash.com/photo-1558981806-ec527fa84c39"/>
              <div class="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent md:bg-gradient-to-l"></div>
              <div class="absolute bottom-6 left-6 text-left">
                <span class="bg-primary text-background font-label-caps text-[8px] px-3 py-1 rounded border border-white/10 inline-block mb-2 uppercase tracking-widest font-bold">Primary Ride</span>
                <h3 id="current-ride-name" class="font-display-lg text-display-lg text-primary tracking-tighter">DUCATI DIAVEL</h3>
                <p id="current-ride-model-year" class="font-label-caps text-label-caps text-on-surface-variant">2023 V4 CARBON EDITION</p>
              </div>
            </div>
            <div class="p-8 space-y-8 flex flex-col justify-center text-left">
              <div class="grid grid-cols-2 gap-y-6 gap-x-4">
                <div>
                  <p class="font-label-caps text-[10px] text-on-surface-variant uppercase mb-1">Displacement</p>
                  <p id="current-ride-cc" class="font-headline-lg text-headline-lg-mobile text-primary">1158 CC</p>
                </div>
                <div>
                  <p class="font-label-caps text-[10px] text-on-surface-variant uppercase mb-1">Active Mode</p>
                  <p id="current-ride-mode" class="font-headline-lg text-headline-lg-mobile text-primary">TOURING</p>
                </div>
                <div class="col-span-2">
                  <p class="font-label-caps text-[10px] text-on-surface-variant uppercase mb-1">Package</p>
                  <p id="current-ride-package" class="font-headline-lg text-headline-lg-mobile text-primary">CARBON-ED</p>
                </div>
              </div>
              <div class="space-y-4">
                <div class="flex justify-between items-center text-sm font-label-caps">
                  <span class="text-on-surface-variant text-[10px]">Tire Pressure Status</span>
                  <span class="text-primary text-[10px]">Optimal</span>
                </div>
                <div class="h-1 bg-surface-variant rounded-full overflow-hidden">
                  <div class="h-full bg-primary" style="width: 88%"></div>
                </div>
                <!-- Mileage display -->
                <div class="flex items-center justify-between pt-1 border-t border-white/5">
                  <div class="flex items-center gap-2">
                    <span class="material-symbols-outlined text-[16px] text-outline">speed</span>
                    <span class="font-label-caps text-[10px] text-outline uppercase">Odometer</span>
                  </div>
                  <span id="current-ride-mileage" class="font-data-metric text-sm text-primary">— KM</span>
                </div>
              </div>
              <div class="flex gap-4">
                <button id="btn-log-service" class="flex-1 bg-primary text-background py-3 font-label-caps text-label-caps font-bold rounded-lg transition-transform active:scale-95 text-xs">LOG SERVICE</button>
                <button class="flex-1 glass-panel py-3 font-label-caps text-label-caps text-primary rounded-lg transition-transform active:scale-95 text-xs border border-white/5">SPECS</button>
              </div>
            </div>
          </div>
        </section>

        <!-- Bike Info Box -->
        <section class="space-y-4">
          <div class="flex justify-between items-end mb-4">
            <h2 class="font-headline-lg text-headline-lg text-primary tracking-tight">Bike Garage</h2>
            <button id="add-bike-btn" class="bg-primary text-background px-6 py-2 font-label-caps text-label-caps tracking-widest rounded-lg hover:opacity-95 transition-opacity active:scale-95 text-xs font-bold shadow-[0_0_10px_rgba(253,253,252,0.2)]">
              ADD BIKE
            </button>
          </div>
          <div id="garage-bikes-list" class="grid grid-cols-1 lg:grid-cols-2 gap-gutter">
            <!-- Dynamic Bike Cards will be injected here -->
          </div>
        </section>

        <!-- Emergency Contacts -->
        <section class="space-y-4">
          <h2 class="font-headline-lg text-headline-lg text-primary tracking-tight">Safety & Emergency</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter">
            <div class="glass-panel p-6 rounded-xl border-l-4 border-error flex justify-between items-center group cursor-pointer hover:bg-error-container/10 transition-colors">
              <div class="flex items-center gap-4">
                <div class="w-12 h-12 rounded-full overflow-hidden bg-surface-container flex items-center justify-center border border-white/10 flex-shrink-0">
                  <span class="material-symbols-outlined text-error text-[24px]">contact_phone</span>
                </div>
                <div>
                  <p class="font-body-md text-primary font-bold animate-pulse" id="profile-emergency-name">Loading...</p>
                  <p class="font-label-caps text-label-caps text-error uppercase" id="profile-emergency-role">ICE Contact</p>
                </div>
              </div>
              <div class="flex gap-2">
                <a id="profile-emergency-call" href="#" class="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-on-surface-variant hover:text-primary transition-all duration-200">
                  <span class="material-symbols-outlined">call</span>
                </a>
              </div>
            </div>
            <!-- SOS Trigger -->
            <div class="relative glass-panel p-6 rounded-xl border border-error/30 overflow-hidden pulse-red group cursor-pointer" id="sos-trigger-card">
              <div class="relative z-10 flex flex-col justify-center h-full">
                <h3 class="font-headline-lg text-error mb-1 tracking-tighter">SOS EMERGENCY</h3>
                <p class="font-label-caps text-label-caps text-on-surface-variant opacity-80 uppercase">Hold for 3 seconds to alert local authorities and team</p>
              </div>
              <div class="absolute right-6 top-1/2 -translate-y-1/2">
                <span class="material-symbols-outlined text-error text-[48px]">e911_emergency</span>
              </div>
              <div class="absolute bottom-0 left-0 h-1 bg-error w-0 group-active:w-full transition-all duration-[3000ms] ease-linear" id="sos-progress-bar"></div>
            </div>
          </div>
        </section>
      </div>

      <!-- VIEW B: TELEMETRY (BMW S1000 Carbon) -->
      <div id="garage-view-telemetry" class="space-y-gutter hidden">
        <section class="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          <div class="md:col-span-8 space-y-6">
            <!-- BMW S1000 Carbon Stats -->
            <div class="glass-card specular-highlight rounded-xl overflow-hidden">
              <div class="p-8 border-b border-outline-variant/15 flex justify-between items-center bg-surface-container-lowest/50">
                <div>
                  <span class="font-label-caps text-[11px] text-on-surface-variant block mb-1 tracking-widest uppercase">Garage Intel</span>
                  <h3 class="font-headline-lg text-[20px] text-primary">Asset: BMW S1000 Carbon</h3>
                </div>
                <div class="flex gap-2">
                  <button id="add-bike-btn-telemetry" class="bg-primary text-background px-4 py-1.5 rounded-full font-label-caps text-[10px] font-bold hover:opacity-90 active:scale-95 transition-all hidden">ADD BIKE</button>
                  <button class="border border-outline-variant/40 text-on-surface-variant px-4 py-1.5 rounded-full font-label-caps text-[10px] hover:text-primary hover:border-primary transition-all">ASSET LOGS</button>
                </div>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-2">
                <!-- Telemetry parameters -->
                <div class="p-8 space-y-6">
                  <div class="grid grid-cols-2 gap-6">
                    <div class="space-y-1">
                      <div class="flex items-center gap-2">
                        <span class="material-symbols-outlined text-[16px] text-outline">tire_repair</span>
                        <span class="font-label-caps text-[10px] text-outline uppercase">Tire Pressure</span>
                      </div>
                      <div class="font-data-metric text-xl text-primary">36.2 <span class="text-[12px] font-label-caps">PSI</span></div>
                      <div class="h-1 bg-surface-container-high rounded-full overflow-hidden">
                        <div class="h-full bg-primary w-[88%]"></div>
                      </div>
                    </div>
                    <div class="space-y-1">
                      <div class="flex items-center gap-2">
                        <span class="material-symbols-outlined text-[16px] text-outline">oil_barrel</span>
                        <span class="font-label-caps text-[10px] text-outline uppercase">Oil Life</span>
                      </div>
                      <div class="font-data-metric text-xl text-primary">82 <span class="text-[12px] font-label-caps">%</span></div>
                      <div class="h-1 bg-surface-container-high rounded-full overflow-hidden">
                        <div class="h-full bg-primary w-[82%]"></div>
                      </div>
                    </div>
                    <div class="space-y-1">
                      <div class="flex items-center gap-2">
                        <span class="material-symbols-outlined text-[16px] text-outline">thermostat</span>
                        <span class="font-label-caps text-[10px] text-outline uppercase">Engine Temp</span>
                      </div>
                      <div class="font-data-metric text-xl text-primary">94 <span class="text-[12px] font-label-caps">°C</span></div>
                      <div class="h-1 bg-surface-container-high rounded-full overflow-hidden">
                        <div class="h-full bg-primary w-[60%]"></div>
                      </div>
                    </div>
                    <div class="space-y-1">
                      <div class="flex items-center gap-2">
                        <span class="material-symbols-outlined text-[16px] text-outline">distance</span>
                        <span class="font-label-caps text-[10px] text-outline uppercase">Fuel Range</span>
                      </div>
                      <div class="font-data-metric text-xl text-primary">340 <span class="text-[12px] font-label-caps">KM</span></div>
                      <div class="h-1 bg-surface-container-high rounded-full overflow-hidden">
                        <div class="h-full bg-primary w-[75%]"></div>
                      </div>
                    </div>
                  </div>
                  <div class="pt-4 flex gap-3">
                    <span class="bg-primary/10 text-primary px-3 py-1 rounded-sm font-label-caps text-[9px] border border-primary/20">M-PERFORMANCE CHIP</span>
                    <span class="bg-primary/10 text-primary px-3 py-1 rounded-sm font-label-caps text-[9px] border border-primary/20">ACTIVE DAMPING</span>
                  </div>
                </div>
                <!-- Image of BMW S1000 -->
                <div class="bg-surface-container-lowest relative overflow-hidden h-64 lg:h-auto">
                  <img alt="S1000 Carbon" class="w-full h-full object-cover opacity-60 mix-blend-screen" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCP12IF-QHZ5iTKjMO2Z8oUa5Kx6RZFiAdXPzoUlsK0sz5MqY1VOq26vI-YIH5HM-6v2OuTMQDTS_shJUF8BO3G6zw_o4Wvy4sdFPj-Uzs1zntuSe6GcGQ2RWYr_FyJ2Rk_91MmwpQIDU6aj_pLDacZEpFU5WEbsgYIYyN2b_Ky7UkD05MJ1S2GFWCMLnLe30YDxmQOdhIOjJQySlbkK_b1zR7laq5IocdD2J6d5-pHhj1582SUFcie5KpBaITNJTdUNlg_dPZDfzua"/>
                  <div class="absolute inset-0 bg-gradient-to-r from-surface-container-lowest via-transparent to-transparent"></div>
                </div>
              </div>
            </div>
          </div>
          <!-- Environment Sidebar -->
          <div class="md:col-span-4 space-y-6">
            <div class="glass-card p-6 rounded-xl">
              <h3 class="font-label-caps text-[11px] text-primary mb-6 tracking-widest uppercase">Local Environment</h3>
              <div class="flex justify-between items-start mb-8">
                <div>
                  <div class="font-data-metric text-5xl text-primary mb-2">-2°C</div>
                  <div class="font-label-caps text-[11px] text-on-surface-variant flex items-center gap-1">
                    <span class="material-symbols-outlined text-sm">ac_unit</span>
                    SCATTERED SNOW
                  </div>
                </div>
                <span class="material-symbols-outlined text-[56px] text-primary/80">cloud_sync</span>
              </div>
              <div class="grid grid-cols-2 gap-4 pt-6 border-t border-white/10">
                <div>
                  <span class="font-label-caps text-[9px] text-outline block uppercase mb-1">Wind</span>
                  <span class="font-data-metric text-lg text-primary">12 <span class="text-[10px]">KM/H NE</span></span>
                </div>
                <div>
                  <span class="font-label-caps text-[9px] text-outline block uppercase mb-1">Visibility</span>
                  <span class="font-data-metric text-lg text-primary">8.4 <span class="text-[10px]">KM</span></span>
                </div>
              </div>
              <div class="mt-8 bg-surface-container-low p-4 rounded border border-white/5">
                <span class="font-label-caps text-[9px] text-outline block uppercase mb-2">Current Coordinates</span>
                <div class="font-label-caps text-[11px] text-primary tracking-wider leading-relaxed">
                  46.4983° N, 9.8392° E<br/>
                  ELEVATION: 2,145M
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  `,

  reviews: `
    <main class="pt-24 pb-32 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto text-left">
      <!-- Title -->
      <section class="mb-10">
        <h1 class="font-display-lg text-display-lg text-primary mb-2">Location Intel.</h1>
        <p class="text-on-surface-variant max-w-xl">Rider-verified point-of-interest reviews and route hazard synchronization logs.</p>
      </section>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
        <!-- Dynamic POI Cards -->
        <div class="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-gutter content-start" id="poi-reports-grid">
          <!-- Populated dynamically by router -->
          <div class="sm:col-span-2 text-center py-12 opacity-40">
            <span class="material-symbols-outlined text-4xl block mb-2">travel_explore</span>
            <p class="font-label-caps text-[11px]">LOADING INTEL...</p>
          </div>
        </div>

        <!-- Share Intel Form -->
        <div class="glass-card rounded-xl p-6 chrome-border flex flex-col">
          <h3 class="font-headline-lg-mobile text-primary mb-1">Share Intel</h3>
          <p class="font-label-caps text-[10px] text-on-surface-variant mb-6 uppercase tracking-widest">LOG NEW POI REPORT</p>

          <form id="poi-report-form" class="space-y-4 flex-1 flex flex-col">
            <div class="space-y-1">
              <label class="font-label-caps text-[10px] text-outline block">POI Name</label>
              <input id="poi-name" class="w-full bg-surface-container/50 border border-outline-variant/30 text-primary p-3 rounded font-label-caps text-xs focus:ring-0 focus:border-primary" type="text" placeholder="E.G. SHELL GAS STATION" required/>
            </div>
            <div class="space-y-1">
              <label class="font-label-caps text-[10px] text-outline block">Type</label>
              <select id="poi-type" class="w-full bg-surface-container/50 border border-outline-variant/30 text-primary p-3 rounded font-label-caps text-xs focus:ring-0 focus:border-primary">
                <option value="FUEL POINT">FUEL POINT</option>
                <option value="LODGING / SAFE-ZONE">LODGING / SAFE-ZONE</option>
                <option value="CAFE / TEA BREAK">CAFE / TEA BREAK</option>
                <option value="HAZARD ALERT">HAZARD ALERT</option>
                <option value="MECHANIC / SERVICE">MECHANIC / SERVICE</option>
                <option value="HOTEL / LODGING">HOTEL / LODGING</option>
              </select>
            </div>
            <div class="space-y-1">
              <label class="font-label-caps text-[10px] text-outline block">Location Link</label>
              <input id="poi-location-link" class="w-full bg-surface-container/50 border border-outline-variant/30 text-primary p-3 rounded font-label-caps text-xs focus:ring-0 focus:border-primary" type="text" placeholder="E.G. HTTPS://MAPS.GOOGLE.COM/?Q=..."/>
            </div>
            <!-- Star Rating -->
            <div class="space-y-1">
              <label class="font-label-caps text-[10px] text-outline block">Rating</label>
              <div class="flex gap-1" id="poi-star-picker">
                <button type="button" data-star="1" class="poi-star material-symbols-outlined text-[24px] text-outline hover:text-primary transition-colors cursor-pointer">star</button>
                <button type="button" data-star="2" class="poi-star material-symbols-outlined text-[24px] text-outline hover:text-primary transition-colors cursor-pointer">star</button>
                <button type="button" data-star="3" class="poi-star material-symbols-outlined text-[24px] text-outline hover:text-primary transition-colors cursor-pointer">star</button>
                <button type="button" data-star="4" class="poi-star material-symbols-outlined text-[24px] text-outline hover:text-primary transition-colors cursor-pointer">star</button>
                <button type="button" data-star="5" class="poi-star material-symbols-outlined text-[24px] text-outline hover:text-primary transition-colors cursor-pointer">star</button>
              </div>
              <input type="hidden" id="poi-rating" value="0"/>
            </div>
            <div class="space-y-1 flex-1">
              <label class="font-label-caps text-[10px] text-outline block">Notes</label>
              <textarea id="poi-notes" class="w-full bg-surface-container/50 border border-outline-variant/30 text-primary p-3 rounded font-body-md text-xs focus:ring-0 focus:border-primary h-20" placeholder="ENTER INTEL REPORT DETAILS..."></textarea>
            </div>
            <button type="submit" id="poi-submit-btn" class="w-full bg-primary text-background font-label-caps text-label-caps py-3 rounded hover:scale-[1.02] active:scale-95 transition-transform font-bold mt-auto">
              Transmit Intel
            </button>
          </form>
        </div>
      </div>
    </main>
  `,

  rides: `
    <main class="pt-24 pb-32 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto text-left space-y-gutter">
      <!-- Active Expedition Banner -->
      <div id="active-expedition-banner" class="flex flex-row justify-between items-center bg-surface-container/30 border border-white/5 px-4 py-2 rounded-lg shadow-lg gap-3 text-xs relative">
        <div class="flex items-center gap-2 flex-1 min-w-0">
          <span class="w-2 h-2 rounded-full bg-primary shadow-[0_0_6px_var(--color-primary)] flex-shrink-0"></span>
          <span class="font-label-caps text-[9px] text-outline uppercase tracking-wider flex-shrink-0">Active Expedition:</span>
          <h2 id="ride-top-trip-name" class="font-headline-lg-mobile text-primary font-bold tracking-tight uppercase truncate text-xs">—</h2>
        </div>
        <div class="flex items-center gap-4 flex-shrink-0">
          <div class="text-right hidden sm:block">
            <span class="font-label-caps text-[8px] text-outline block mb-0.5">LOCAL TIME</span>
            <span class="font-data-metric text-sm text-primary" id="ride-local-clock">00:00:00</span>
          </div>
          <button id="ride-session-pause-resume-btn" class="px-3.5 py-1.5 rounded-full font-label-caps text-[9px] font-bold tracking-wider transition-all duration-200 active:scale-95 flex items-center gap-1.5 bg-primary text-background hover:bg-primary/95 border border-primary/20 shadow-[0_0_8px_rgba(253,252,252,0.15)]">
            <span class="material-symbols-outlined text-[12px]">play_arrow</span>
            <span>START SESSION</span>
          </button>
          <!-- Close Button -->
          <button id="close-active-banner-btn" class="material-symbols-outlined text-outline hover:text-primary transition-colors text-lg cursor-pointer" onclick="document.getElementById('active-expedition-banner').style.display='none'" title="Hide Banner">close</button>
        </div>
      </div>

      <!-- Main Bento Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-stretch">
        <!-- Tactical Navigation Map (Left / Spans 6 Columns) -->
        <div class="lg:col-span-6 flex flex-col h-full min-h-[500px]">
          <div class="glass-card rounded-xl overflow-hidden chrome-border flex flex-col flex-1 relative shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <div class="absolute inset-0 pointer-events-none specular-highlight rounded-xl"></div>
            
            <div class="p-6 border-b border-white/10 flex justify-between items-center bg-surface-container-lowest/50 absolute top-0 left-0 right-0 z-10 backdrop-blur-md">
              <div class="space-y-1">
                <span class="font-label-caps text-[9px] text-outline block">TACTICAL COORDINATES</span>
                <h3 class="font-headline-lg-mobile text-primary text-sm font-bold flex items-center gap-1.5">
                  <span class="material-symbols-outlined text-[16px] text-primary">explore</span>
                  Active Route Mapping
                </h3>
                <a id="ride-destination-link" href="#" target="_blank" class="text-[9px] font-label-caps text-secondary hover:text-primary transition-colors flex items-center gap-1 inline-flex mt-1">
                  <span class="material-symbols-outlined text-[12px]">open_in_new</span>
                  Destination Location Link
                </a>
              </div>
              <div class="flex items-center gap-2 px-3 py-1 bg-surface-container-high rounded-full border border-outline-variant/30">
                <span class="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_#22c55e]"></span>
                <span class="font-label-caps text-[8px] text-primary">GPS Online</span>
              </div>
            </div>

            <!-- Map Iframe Area -->
            <div class="w-full h-80 md:h-[400px] relative z-0 mt-[100px] flex-1">
              <iframe 
                id="ride-map-iframe"
                src="https://maps.google.com/maps?q=Stelvio%20Pass&t=&z=12&ie=UTF8&iwloc=&output=embed" 
                class="w-full h-full opacity-60 contrast-125 border-0"
                style="filter: invert(90%) hue-rotate(180deg) contrast(1.2) brightness(0.9) saturate(0.6);"
                allowfullscreen="" 
                loading="lazy">
              </iframe>
              
              <!-- Floating Map HUD Overlays -->
              <div class="absolute bottom-4 left-4 right-4 flex justify-between gap-4 pointer-events-none">
                <div class="glass-panel p-3 bg-background/80 backdrop-blur-md rounded-lg border border-white/10 flex flex-col">
                  <span class="font-label-caps text-[8px] text-outline uppercase mb-0.5">CURRENT SECTOR</span>
                  <span class="font-data-metric text-[10px] text-primary font-bold">STELVIO PASS, SECTOR 4</span>
                </div>
                <div class="glass-panel p-3 bg-background/80 backdrop-blur-md rounded-lg border border-white/10 flex flex-col items-end">
                  <span class="font-label-caps text-[8px] text-outline uppercase mb-0.5">LIVE ELEVATION</span>
                  <span class="font-data-metric text-[10px] text-primary font-bold"><span id="ride-map-elevation">2,145</span> M</span>
                </div>
              </div>
            </div>

            <!-- Expedition parameters at bottom of Map card -->
            <div class="p-6 bg-surface-container-lowest/25 border-t border-white/10 space-y-4">
              <div class="flex justify-between items-start">
                <div class="space-y-1">
                  <span class="font-label-caps text-[9px] text-outline block mb-1">EXPEDITION NAME</span>
                  <h3 id="ride-expedition-name" class="font-headline-lg-mobile text-primary text-base font-bold">—</h3>
                  <p id="ride-expedition-route" class="font-label-caps text-[10px] text-outline mt-1">—</p>
                </div>
                <span id="ride-expedition-status" class="px-2 py-0.5 rounded text-[8px] font-label-caps bg-primary/20 text-primary border border-primary/30 uppercase">—</span>
              </div>
              <div class="grid grid-cols-2 gap-4 pt-3 border-t border-white/5">
                <div>
                  <span class="font-label-caps text-[9px] text-outline block uppercase mb-1">Date</span>
                  <span id="ride-expedition-date" class="font-data-metric text-sm text-primary font-medium">—</span>
                </div>
                <div>
                  <span class="font-label-caps text-[9px] text-outline block uppercase mb-1">Time</span>
                  <span id="ride-expedition-time" class="font-data-metric text-sm text-primary font-medium">—</span>
                </div>
                <div>
                  <span class="font-label-caps text-[9px] text-outline block uppercase mb-1">Budget</span>
                  <span id="ride-expedition-budget" class="font-data-metric text-sm text-primary font-medium">—</span>
                </div>
                <div>
                  <span class="font-label-caps text-[9px] text-outline block uppercase mb-1">TOTAL ROUTE</span>
                  <span id="ride-expedition-dist" class="font-data-metric text-sm text-primary font-medium">—</span>
                </div>
                <div class="col-span-2 pt-2 border-t border-white/5 flex items-center justify-between">
                  <div>
                    <span class="font-label-caps text-[9px] text-outline block uppercase mb-1">FORMATION CODE</span>
                    <span id="ride-expedition-code" class="font-data-metric text-sm text-primary font-bold tracking-widest drop-shadow-[0_0_5px_rgba(253,253,252,0.4)]">—</span>
                  </div>
                  <button class="material-symbols-outlined text-outline hover:text-primary transition-colors text-lg" onclick="navigator.clipboard.writeText(document.getElementById('ride-expedition-code').textContent); alert('Formation Code Copied!');">content_copy</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Live Operations Sidebar (Right / Spans 6 Columns) -->
        <div class="lg:col-span-6 space-y-gutter">
          <!-- Mini Glass HUD Panel (Moved to Top Right) -->
          <div class="glass-panel rounded-xl p-5 specular-highlight relative overflow-hidden flex flex-col sm:flex-row justify-between items-center gap-4 shadow-[0_10px_30px_rgba(0,0,0,0.5)] w-full">
            <div class="absolute inset-0 pointer-events-none specular-highlight rounded-xl"></div>
            
            <!-- Speed Dial Area -->
            <div class="flex flex-col items-center justify-center text-center bg-black/40 w-32 h-32 rounded-full border-2 border-primary/25 relative group hover:border-primary/40 transition-colors duration-300 flex-shrink-0">
              <span class="font-label-caps text-[8px] text-outline tracking-widest uppercase mb-1">Current Speed</span>
              <div class="flex items-baseline gap-1">
                <span id="ride-metric-speed" class="font-data-metric text-4xl text-primary font-bold">0</span>
                <span class="font-label-caps text-[8px] text-outline">KM/H</span>
              </div>
              <div class="mt-1.5 flex items-center gap-1 px-2 py-0.5 bg-surface/80 rounded-full border border-white/10">
                <span id="ride-stream-dot" class="w-1.5 h-1.5 rounded-full bg-outline"></span>
                <span id="ride-status-badge" class="font-label-caps text-[7px] text-outline tracking-wider uppercase">STANDBY</span>
              </div>
            </div>

            <!-- Ride Session Details -->
            <div class="flex-1 space-y-3 text-left w-full">
              <div class="grid grid-cols-2 gap-3">
                <div class="bg-surface-container/30 p-3 rounded-lg border border-white/5">
                  <span class="font-label-caps text-[8px] text-outline uppercase tracking-wider block mb-1">RIDE DURATION</span>
                  <p id="ride-duration-text" class="font-data-metric text-lg text-primary font-bold">00:00:00</p>
                </div>
                <div class="bg-surface-container/30 p-3 rounded-lg border border-white/5">
                  <span class="font-label-caps text-[8px] text-outline uppercase tracking-wider block mb-1">ENGINE RPM</span>
                  <div class="flex items-baseline gap-1">
                    <p id="ride-metric-rpm" class="font-data-metric text-lg text-primary font-bold">0</p>
                    <span class="font-label-caps text-[8px] text-outline">RPM</span>
                  </div>
                </div>
                <div class="bg-surface-container/30 p-3 rounded-lg border border-white/5">
                  <span class="font-label-caps text-[8px] text-outline uppercase tracking-wider block mb-1">DESTINATION</span>
                  <div class="flex items-baseline gap-1">
                    <p id="ride-metric-destination-dist" class="font-data-metric text-lg text-primary font-bold">—</p>
                    <span class="font-label-caps text-[8px] text-outline">KM</span>
                  </div>
                </div>
                <div class="bg-surface-container/30 p-3 rounded-lg border border-white/5">
                  <span class="font-label-caps text-[8px] text-outline uppercase tracking-wider block mb-1">NEXT STOP</span>
                  <div class="flex items-baseline gap-1">
                    <p id="ride-metric-next-stop-dist" class="font-data-metric text-lg text-primary font-bold">—</p>
                    <span class="font-label-caps text-[8px] text-outline">KM</span>
                  </div>
                </div>
              </div>

              <!-- Interactive Switcher -->
              <div class="glass-panel p-3 rounded-lg flex justify-between items-center bg-surface-container/40 border-primary/5">
                <div class="flex items-center gap-2">
                  <span class="material-symbols-outlined text-[16px] text-primary">sensors</span>
                  <div>
                    <p class="font-body-md text-primary text-xs font-medium">Telemetry Stream</p>
                    <p class="font-label-caps text-[8px] text-outline uppercase">Live simulator</p>
                  </div>
                </div>
                <button aria-checked="false" class="relative inline-flex h-5 w-9 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none bg-surface-variant" id="ride-telemetry-toggle" role="switch">
                  <span class="pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out translate-x-0"></span>
                </button>
              </div>
            </div>
          </div>

          <!-- Route Timeline Progress -->
          <div class="glass-card p-6 rounded-xl flex flex-col gap-6 chrome-border text-left">
            <div class="flex items-center justify-between border-b border-white/10 pb-4">
              <h3 class="font-label-caps text-label-caps text-primary tracking-widest flex items-center gap-2 m-0">
                <span class="material-symbols-outlined text-[16px] text-primary">route</span>
                ROUTE TIMELINE
              </h3>
              <button id="ride-action-edit-timeline" class="material-symbols-outlined text-outline hover:text-primary transition-colors text-[18px]">edit</button>
            </div>
            <div id="ride-timeline-container" class="flex flex-col gap-8 relative overflow-y-auto max-h-[350px] pr-2 scrollbar-none">
              <!-- Vertical Line -->
              <div class="absolute left-[11px] top-2 bottom-2 w-[1px] bg-white/20"></div>
              
            </div>
          </div>

          <!-- Live Fleet & Comms Hub -->
          <div class="glass-card p-6 rounded-xl flex flex-col gap-4 chrome-border text-left">
            <!-- Hub Tab Headers -->
            <div class="flex gap-2 p-1 bg-surface-container rounded-full border border-white/5 mb-2">
              <button id="ride-hub-btn-team" class="flex-1 py-1.5 rounded-full font-label-caps text-[9px] font-bold transition-all bg-primary text-background">
                FLEET
              </button>
              <button id="ride-hub-btn-chat" class="flex-1 py-1.5 rounded-full font-label-caps text-[9px] font-bold transition-all text-on-surface-variant hover:text-primary">
                COMMS
              </button>
              <button id="ride-hub-btn-gallery" class="flex-1 py-1.5 rounded-full font-label-caps text-[9px] font-bold transition-all text-on-surface-variant hover:text-primary">
                GALLERY
              </button>
            </div>

            <!-- Tab Content 1: TEAM / FLEET -->
            <div id="ride-hub-view-team" class="space-y-4">
              <div class="flex justify-between items-center pb-2 border-b border-white/5">
                <span class="font-label-caps text-[9px] text-outline uppercase tracking-wider">Active Formation Members</span>
                <button id="ride-hub-add-member" class="text-primary hover:text-white font-label-caps text-[9px] flex items-center gap-1">
                  <span class="material-symbols-outlined text-[13px]">add_circle</span> ADD
                </button>
              </div>
              <div id="ride-fleet-container" class="grid grid-cols-1 gap-3 overflow-y-auto max-h-[280px] pr-1">
                <!-- Dynamically rendered active team members -->
              </div>
            </div>

            <!-- Tab Content 2: CHATS -->
            <div id="ride-hub-view-chat" class="space-y-4 hidden flex flex-col h-[320px]">
              <div class="flex justify-between items-center pb-2 border-b border-white/5">
                <span class="font-label-caps text-[9px] text-outline uppercase tracking-wider">Encrypted Group Channel</span>
              </div>
              <div class="flex-1 overflow-y-auto space-y-3 pr-1 max-h-[220px]" id="ride-chat-messages">
                <!-- Chat messages loaded here -->
              </div>
              <div class="relative mt-auto pt-2 border-t border-white/5 flex gap-2">
                <input id="ride-chat-input" class="w-full bg-surface-container-low border border-outline-variant/20 rounded px-3 py-2 font-body-md text-xs focus:outline-none focus:border-primary text-primary placeholder:text-outline/40" placeholder="Transmit message..." type="text"/>
                <button id="ride-chat-send" class="bg-primary text-on-primary px-3 py-2 rounded transition-transform active:scale-95 flex items-center justify-center">
                  <span class="material-symbols-outlined text-sm">send</span>
                </button>
              </div>
            </div>

            <!-- Tab Content 3: GALLERY -->
            <div id="ride-hub-view-gallery" class="space-y-4 hidden flex flex-col h-[320px]">
              <div class="flex justify-between items-center pb-2 border-b border-white/5">
                <span class="font-label-caps text-[9px] text-outline uppercase tracking-wider">Trip Captures</span>
                <label for="ride-gallery-upload" class="text-primary hover:text-white font-label-caps text-[9px] flex items-center gap-1 cursor-pointer">
                  <span class="material-symbols-outlined text-[13px]">add_photo_alternate</span> UPLOAD
                </label>
                <input id="ride-gallery-upload" type="file" accept="image/*" class="hidden"/>
              </div>
              <div id="ride-gallery-grid" class="grid grid-cols-3 gap-2 overflow-y-auto max-h-[240px] pr-1">
                <!-- Gallery items rendered here -->
              </div>
            </div>

          </div>
        </div>
      </div>
      
      <!-- Telemetry HUD & Primary Controls Section (Bottom) -->
      <section class="grid grid-cols-1 lg:grid-cols-12 gap-gutter border-t border-white/10 pt-8 mt-8">
        <!-- Telemetry Controls / Actions (Spans 12 columns) -->
        <div class="lg:col-span-12 space-y-gutter">
          <!-- Parameter Card & Machine Panel (Diagnostics + Bike Mode Info Side-by-Side) -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter">
            <!-- Diagnostics & Biometrics -->
            <div class="glass-card rounded-xl p-6 relative">
              <h3 class="font-label-caps text-label-caps text-primary mb-6 tracking-widest uppercase flex items-center gap-2">
                <span class="material-symbols-outlined text-sm">settings_suggest</span>
                Diagnostics & Telemetry
              </h3>
              <div class="grid grid-cols-2 gap-y-6 gap-x-4">
                <div class="space-y-1">
                  <div class="flex items-center gap-2">
                    <span class="material-symbols-outlined text-[16px] text-outline">thermostat</span>
                    <span class="font-label-caps text-[9px] text-outline uppercase">Engine Temp</span>
                  </div>
                  <div class="font-data-metric text-xl text-primary"><span id="ride-metric-temp">94</span><span class="text-[12px] font-label-caps"> °C</span></div>
                </div>
                <div class="space-y-1">
                  <div class="flex items-center gap-2">
                    <span class="material-symbols-outlined text-[16px] text-outline">tire_repair</span>
                    <span class="font-label-caps text-[9px] text-outline uppercase">Tire Pressure</span>
                  </div>
                  <div class="font-data-metric text-xl text-primary"><span id="ride-metric-psi">36.2</span><span class="text-[12px] font-label-caps"> PSI</span></div>
                </div>
                <div class="space-y-1">
                  <div class="flex items-center gap-2">
                    <span class="material-symbols-outlined text-[16px] text-outline">distance</span>
                    <span class="font-label-caps text-[9px] text-outline uppercase">Fuel Range</span>
                  </div>
                  <div class="font-data-metric text-xl text-primary"><span id="ride-metric-range">340</span><span class="text-[12px] font-label-caps"> KM</span></div>
                </div>
                <div class="space-y-1">
                  <div class="flex items-center gap-2">
                    <span class="material-symbols-outlined text-[16px] text-outline">height</span>
                    <span class="font-label-caps text-[9px] text-outline uppercase">Elevation</span>
                  </div>
                  <div class="font-data-metric text-xl text-primary"><span id="ride-metric-elevation">2,145</span><span class="text-[12px] font-label-caps"> M</span></div>
                </div>
              </div>
            </div>

            <!-- Primary Ride Card -->
            <div class="glass-card rounded-xl overflow-hidden chrome-border flex flex-col justify-between">
              <div class="relative h-36 bg-black">
                <img id="ride-bike-img" class="absolute inset-0 w-full h-full object-cover opacity-70" src="https://images.unsplash.com/photo-1558981806-ec527fa84c39"/>
                <div class="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
                <div class="absolute bottom-4 left-4 text-left">
                  <span class="bg-primary text-background font-label-caps text-[8px] px-2 py-0.5 rounded border border-white/10 inline-block mb-1 uppercase tracking-widest font-bold">Riding Machine</span>
                  <h3 id="ride-bike-name" class="font-headline-lg-mobile text-primary text-sm font-bold">—</h3>
                  <p id="ride-bike-model-year" class="font-label-caps text-[9px] text-outline">—</p>
                </div>
              </div>
              
              <div class="p-6 space-y-4">
                <!-- Mode selection -->
                <div class="space-y-2">
                  <div class="flex justify-between items-center">
                    <span class="font-label-caps text-[8px] text-outline uppercase tracking-wider">PERFORMANCE MODE</span>
                    <span id="ride-active-mode-label" class="bg-primary/10 text-primary px-2 py-0.5 rounded font-label-caps text-[8px] border border-primary/20">TOURING</span>
                  </div>
                  <div class="grid grid-cols-2 gap-1">
                    <button id="ride-mode-touring" class="py-1 rounded bg-primary text-background border border-primary/20 font-label-caps text-[8px] font-bold transition-all hover:bg-primary/95 active:scale-95">TOURING</button>
                    <button id="ride-mode-sport" class="py-1 rounded bg-surface-container/60 text-primary border border-white/5 font-label-caps text-[8px] font-bold transition-all hover:bg-surface-bright active:scale-95">SPORT</button>
                    <button id="ride-mode-track" class="py-1 rounded bg-surface-container/60 text-primary border border-white/5 font-label-caps text-[8px] font-bold transition-all hover:bg-surface-bright active:scale-95">TRACK</button>
                    <button id="ride-mode-rain" class="py-1 rounded bg-surface-container/60 text-primary border border-white/5 font-label-caps text-[8px] font-bold transition-all hover:bg-surface-bright active:scale-95">RAIN</button>
                  </div>
                </div>

                <!-- Bike Odometer info -->
                <div class="pt-2 border-t border-white/5 flex items-center justify-between">
                  <span class="font-label-caps text-[8px] text-outline uppercase">Odometer</span>
                  <span id="ride-metric-odometer" class="font-data-metric text-xs text-primary">— KM</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Shortcuts Panel & SOS Trigger Side-by-Side -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter">
            <!-- Shortcuts Panel -->
            <div class="glass-card p-6 rounded-xl space-y-4 flex flex-col justify-between">
              <h3 class="font-label-caps text-label-caps text-primary tracking-widest uppercase">Quick Actions</h3>
              <div class="grid grid-cols-2 gap-2">
                <button id="ride-action-log-service" class="py-3 rounded-lg bg-surface-container text-primary border border-white/5 font-label-caps text-[9px] hover:bg-surface-bright transition-colors text-center flex flex-col items-center gap-1">
                  <span class="material-symbols-outlined text-base">build</span>
                  LOG SERVICE
                </button>
                <button id="ride-action-add-stop" class="py-3 rounded-lg bg-surface-container text-primary border border-white/5 font-label-caps text-[9px] hover:bg-surface-bright transition-colors text-center flex flex-col items-center gap-1">
                  <span class="material-symbols-outlined text-base">add_location</span>
                  LOG WAYPOINT
                </button>
              </div>
            </div>

            <!-- SOS trigger -->
            <div class="relative glass-panel p-6 rounded-xl border border-error/30 overflow-hidden pulse-red group cursor-pointer flex flex-col justify-center" id="ride-sos-trigger-card">
              <div class="relative z-10 flex flex-col justify-center h-full text-left">
                <h3 class="font-headline-lg text-error mb-1 tracking-tighter text-sm font-bold">SOS EMERGENCY</h3>
                <p class="font-label-caps text-[8px] text-on-surface-variant opacity-80 uppercase">Hold for 3 seconds to alert local authorities and team</p>
              </div>
              <div class="absolute right-6 top-1/2 -translate-y-1/2">
                <span class="material-symbols-outlined text-error text-[28px]">e911_emergency</span>
              </div>
              <div class="absolute bottom-0 left-0 h-1 bg-error w-0 group-active:w-full transition-all duration-[3000ms] ease-linear" id="sos-progress-bar"></div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- Gallery Lightbox Modal -->
    <div id="ride-gallery-lightbox" class="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md hidden">
      <div class="relative max-w-3xl max-h-[85vh] p-2 flex flex-col items-center">
        <button id="ride-gallery-lightbox-close" class="absolute -top-10 right-0 material-symbols-outlined text-white hover:text-primary transition-colors text-3xl">close</button>
        <img id="ride-gallery-lightbox-img" class="max-w-full max-h-[80vh] object-contain rounded-lg border border-white/10" src=""/>
        <p id="ride-gallery-lightbox-title" class="font-label-caps text-xs text-primary mt-4 uppercase tracking-widest"></p>
      </div>
    </div>
  `,
  documents: `
    <!-- Top Navigation Spacer -->
    <main class="relative z-10 pt-24 pb-32 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full flex-grow flex flex-col gap-8 text-left">
      <!-- Page Title Header -->
      <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/10 pb-6">
        <div>
          <h1 class="font-display-lg text-primary text-2xl md:text-3xl tracking-tighter">Pilot Documents Locker</h1>
          <p class="font-label-caps text-[10px] text-outline mt-1 uppercase tracking-wider">Secure credentials & motorcycle certification storage</p>
        </div>
        <div class="flex gap-2">
          <button id="btn-open-upload-doc" class="px-5 py-2.5 rounded-lg bg-primary text-background font-label-caps text-[10px] tracking-widest shadow-[0_0_15px_rgba(253,253,252,0.15)] hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-2 font-bold">
            <span class="material-symbols-outlined text-[16px]">upload</span>
            ADD DOCUMENT
          </button>
        </div>
      </div>

      <!-- Main Documents Content Area -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        <!-- Upload Form Panel (Collapsible / Sidebar) -->
        <div id="doc-upload-sidebar" class="lg:col-span-4 glass-panel p-6 rounded-xl space-y-6 hidden">
          <div class="flex justify-between items-center pb-2 border-b border-white/5">
            <h3 class="font-label-caps text-[11px] text-primary tracking-widest uppercase font-bold">Add New Document</h3>
            <button id="btn-close-upload-doc" class="material-symbols-outlined text-outline hover:text-primary transition-colors text-sm">close</button>
          </div>

          <form id="add-document-form" class="space-y-4" onsubmit="return false">
            <div class="space-y-1">
              <label class="font-label-caps text-[9px] text-outline block uppercase tracking-wider">Document Title</label>
              <input id="doc-title" class="w-full bg-surface-container/50 border border-outline-variant/30 text-primary p-3 rounded font-body-md text-sm focus:ring-0 focus:border-primary" type="text" placeholder="E.g. Driving Licence (State)" required/>
            </div>

            <div class="space-y-1">
              <label class="font-label-caps text-[9px] text-outline block uppercase tracking-wider">Document Category</label>
              <select id="doc-type" class="w-full bg-surface-container/50 border border-outline-variant/30 text-primary p-3 rounded font-label-caps text-xs focus:ring-0 focus:border-primary">
                <option value="License">Driving License</option>
                <option value="Insurance">Insurance Policy</option>
                <option value="Bike Book">Bike RC / Book</option>
                <option value="Other">Other Certificate</option>
              </select>
            </div>

            <!-- Custom Drag & Drop File Upload Widget -->
            <div class="space-y-2">
              <label class="font-label-caps text-[9px] text-outline block uppercase tracking-wider">Upload Document Copy</label>
              <div class="flex flex-col items-center justify-center border-2 border-dashed border-outline-variant/30 rounded-xl p-6 bg-surface-container/30 hover:border-primary/50 transition-colors cursor-pointer relative group" id="doc-dropzone">
                <span class="material-symbols-outlined text-outline text-3xl group-hover:text-primary transition-colors mb-2">cloud_upload</span>
                <span class="font-label-caps text-[10px] text-primary font-bold" id="doc-upload-label">CHOOSE PHOTO OR FILE</span>
                <p class="font-label-caps text-[8px] text-outline mt-1 uppercase">JPG, PNG, WEBP · MAX 5 MB</p>
                <input id="doc-file-input" type="file" accept="image/*,application/pdf" class="absolute inset-0 opacity-0 cursor-pointer"/>
                <input id="doc-file-data" type="hidden" value=""/>
                <input id="doc-file-name" type="hidden" value=""/>
              </div>
              <!-- Upload Live Preview -->
              <div id="doc-preview-container" class="hidden glass-card rounded-lg p-3 flex items-center gap-3 border border-white/5">
                <div class="w-12 h-12 rounded bg-surface-container overflow-hidden flex items-center justify-center flex-shrink-0 border border-white/10">
                  <img id="doc-file-preview-img" src="" alt="Preview" class="w-full h-full object-cover hidden"/>
                  <span id="doc-file-preview-icon" class="material-symbols-outlined text-outline text-lg">description</span>
                </div>
                <div class="flex-1 min-w-0">
                  <p id="doc-file-name-txt" class="font-body-md text-xs text-primary truncate">—</p>
                  <p id="doc-file-size-txt" class="font-label-caps text-[8px] text-outline uppercase">—</p>
                </div>
                <button id="doc-file-remove-btn" class="material-symbols-outlined text-outline hover:text-error transition-colors">close</button>
              </div>
            </div>

            <button type="submit" class="w-full bg-primary text-background font-label-caps text-label-caps py-3 rounded mt-2 hover:scale-[1.02] active:scale-95 transition-transform font-bold tracking-widest uppercase">
              Secure Document Upload
            </button>
          </form>
        </div>

        <!-- Documents Gallery Grid List -->
        <div id="doc-gallery-container" class="lg:col-span-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <!-- Dynamically populated document cards -->
          <div class="sm:col-span-2 md:col-span-3 text-center py-24 opacity-40">
            <span class="material-symbols-outlined text-5xl block mb-3 animate-pulse">folder_open</span>
            <p class="font-label-caps text-[11px] tracking-widest">LOADING SECURED VAULT RECORDS...</p>
          </div>
        </div>

      </div>

      <!-- Lightbox preview modal -->
      <div id="doc-lightbox-modal" class="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md hidden">
        <div class="max-w-[90vw] max-h-[85vh] relative flex flex-col items-center">
          <button id="doc-lightbox-close" class="absolute -top-12 right-0 material-symbols-outlined text-white hover:text-primary transition-colors text-3xl">close</button>
          <div class="glass-panel rounded-xl overflow-hidden shadow-2xl p-1 bg-white/5 border border-white/10 max-h-[80vh] overflow-y-auto">
            <img id="doc-lightbox-img" class="max-w-full max-h-[75vh] object-contain hidden" src="" alt="Document Copy"/>
            <iframe id="doc-lightbox-pdf" class="w-[80vw] h-[70vh] rounded hidden border-0" src=""></iframe>
          </div>
          <p id="doc-lightbox-title" class="font-headline-lg text-primary text-base mt-4 font-bold tracking-tight"></p>
        </div>
      </div>
    </main>
  `,

  settings: `
    <main class="pt-24 px-margin-mobile max-w-xl mx-auto pb-32 text-left space-y-gutter">
      <!-- Section Header -->
      <section class="mb-6">
        <span class="font-label-caps text-label-caps text-primary tracking-[0.4em] uppercase opacity-60">System Configuration</span>
        <h1 class="font-display-lg text-display-lg text-primary mt-2">Settings</h1>
        <p class="text-on-surface-variant text-sm mt-1">Configure operator parameters and manage active credentials.</p>
      </section>

      <!-- Glassmorphic Settings Panel -->
      <div class="glass-card specular-highlight p-8 rounded-xl shadow-[0px_20px_50px_rgba(0,0,0,0.5)] relative space-y-8">
        <div class="absolute inset-0 pointer-events-none specular-highlight rounded-xl"></div>
        
        <!-- Emergency Contacts Editing -->
        <div class="space-y-4">
          <div class="flex items-center gap-2 border-b border-white/10 pb-2">
            <span class="material-symbols-outlined text-primary">contact_phone</span>
            <h2 class="font-headline-lg-mobile text-primary text-base font-bold uppercase tracking-wider">Emergency Contact Details</h2>
          </div>
          
          <form id="settings-emergency-form" class="space-y-4" onsubmit="return false">
            <div class="space-y-1">
              <label class="font-label-caps text-[10px] text-outline block">Contact Name</label>
              <input id="settings-ice-name" class="w-full bg-surface-container/50 border border-outline-variant/30 text-primary p-3 rounded font-body-md text-sm focus:ring-0 focus:border-primary" type="text" placeholder="E.g. Elena Thorne" required/>
            </div>
            
            <div class="space-y-1">
              <label class="font-label-caps text-[10px] text-outline block">Contact Phone Number</label>
              <input id="settings-ice-phone" class="w-full bg-surface-container/50 border border-outline-variant/30 text-primary p-3 rounded font-body-md text-sm focus:ring-0 focus:border-primary" type="text" placeholder="E.g. +1 (555) 019-3344" required/>
            </div>
            
            <button id="settings-save-btn" class="w-full bg-primary text-background font-label-caps text-label-caps font-bold py-3 rounded hover:scale-[1.02] active:scale-95 transition-all text-xs">
              SAVE EMERGENCY DETAILS
            </button>
          </form>
        </div>
        
        <!-- Account / Credentials Section -->
        <div class="space-y-4 border-t border-white/10 pt-6">
          <div class="flex items-center gap-2 border-b border-white/10 pb-2">
            <span class="material-symbols-outlined text-error">logout</span>
            <h2 class="font-headline-lg-mobile text-error text-base font-bold uppercase tracking-wider">Session Management</h2>
          </div>
          <p class="text-on-surface-variant text-xs">Terminate operator connection and return to identification deck.</p>
          <button id="settings-logout-btn" class="w-full bg-transparent border border-error/50 hover:bg-error/10 text-error font-label-caps text-label-caps font-bold py-3 rounded active:scale-95 transition-all text-xs">
            LOGOUT OPERATOR
          </button>
        </div>
      </div>
    </main>
  `,

  networks: `
    <style>
      @keyframes radar-sweep {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      .radar-sweep-line {
        animation: radar-sweep 4s linear infinite;
        transform-origin: 50% 50%;
      }
      @keyframes pulse-signal {
        0%, 100% { opacity: 0.2; transform: scale(0.98); }
        50% { opacity: 0.8; transform: scale(1.02); }
      }
      .signal-pulse-container {
        animation: pulse-signal 3s ease-in-out infinite;
      }
    </style>

    <main class="pt-24 pb-32 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto text-left space-y-gutter">
      <!-- Title Header -->
      <section class="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <span class="font-label-caps text-label-caps text-primary tracking-[0.4em] uppercase opacity-60">Comms & Telemetry Links</span>
          <h1 class="font-display-lg text-display-lg text-primary mt-2">Network Systems</h1>
          <p class="text-on-surface-variant max-w-xl">Tactical vehicle-to-vehicle mesh relays, satellite telemetry backhauls, and operator device sync configurations.</p>
        </div>
        <div class="flex items-center gap-2 px-3 py-1.5 bg-surface-container-high rounded-full border border-outline-variant/30">
          <span class="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e] animate-pulse"></span>
          <span class="font-label-caps text-[10px] text-primary">GLOBAL LINK STABLE</span>
        </div>
      </section>

      <!-- Grid layout -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-stretch">
        
        <!-- Left Side: Mesh & Satellite (Spans 8 columns) -->
        <div class="lg:col-span-8 space-y-gutter">
          
          <!-- 1. P2P Mesh Network -->
          <div class="glass-card specular-highlight p-8 rounded-xl shadow-[0px_20px_50px_rgba(0,0,0,0.5)] relative">
            <div class="absolute inset-0 pointer-events-none specular-highlight rounded-xl"></div>
            
            <div class="flex justify-between items-start mb-6">
              <div>
                <span class="font-label-caps text-[9px] text-outline block mb-1">VEHICLE-TO-VEHICLE (V2V) MESH NODES</span>
                <h3 class="font-headline-lg-mobile text-primary text-base font-bold flex items-center gap-2">
                  <span class="material-symbols-outlined">hub</span>
                  Rider Mesh Grid
                </h3>
              </div>
              <span class="bg-primary/10 text-primary px-3 py-1 rounded font-label-caps text-[9px] border border-primary/20" id="mesh-active-count">0 ACTIVE PEERS</span>
            </div>

            <!-- List of peers -->
            <div id="mesh-nodes-list" class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <!-- Dynamically populated from activeTripMembers -->
              <div class="col-span-2 text-center py-8 opacity-40 font-label-caps text-[10px] tracking-widest">
                RESOLVING ACTIVE MESH PEERS...
              </div>
            </div>
          </div>

          <!-- 2. Satellite Telemetry Link -->
          <div class="glass-card specular-highlight p-8 rounded-xl shadow-[0px_20px_50px_rgba(0,0,0,0.5)] relative grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div class="absolute inset-0 pointer-events-none specular-highlight rounded-xl"></div>
            
            <!-- Information (Left) -->
            <div class="md:col-span-7 space-y-6 text-left">
              <div>
                <span class="font-label-caps text-[9px] text-outline block mb-1">GLOBAL TELEMETRY BACKHAUL</span>
                <h3 class="font-headline-lg-mobile text-primary text-base font-bold flex items-center gap-2">
                  <span class="material-symbols-outlined">satellite_alt</span>
                  Satellite Sync Link
                </h3>
              </div>

              <div class="grid grid-cols-2 gap-4 text-xs font-label-caps border-t border-b border-white/5 py-4">
                <div>
                  <span class="text-[8px] text-outline block mb-0.5">LINK OPERATOR</span>
                  <span class="text-primary font-bold text-[10px]">IRIDIUM SECURE</span>
                </div>
                <div>
                  <span class="text-[8px] text-outline block mb-0.5">ORBITING NODES</span>
                  <span class="text-primary font-bold text-[10px]" id="sat-nodes-count">4 CONNECTIONS</span>
                </div>
                <div>
                  <span class="text-[8px] text-outline block mb-0.5">LATITUDE / LONGITUDE</span>
                  <span class="text-primary font-bold text-[10px] tracking-wide" id="sat-coords">46.4983 N / 9.8392 E</span>
                </div>
                <div>
                  <span class="text-[8px] text-outline block mb-0.5">SYNC TIMELINE</span>
                  <span class="text-primary font-bold text-[10px]" id="sat-last-sync">SYNCHRONIZED</span>
                </div>
              </div>

              <!-- Sync Progress / Log Panel -->
              <div class="bg-black/40 border border-white/5 rounded-lg p-4 font-label-caps text-[9px] leading-relaxed text-outline space-y-1.5 min-h-[96px]" id="sat-sync-logs">
                <p class="text-green-500/80">&gt; ORBITAL BEACON LOCKED [98% SIGNAL]</p>
                <p class="text-primary/60">&gt; TELEMETRY LOCAL CACHE: 0 BYTES PENDING</p>
                <p class="text-outline/40">&gt; SYSTEM STANDBY</p>
              </div>

              <button id="sat-sync-btn" class="w-full md:w-auto bg-primary text-background font-label-caps text-label-caps font-bold px-8 py-3.5 rounded-lg shadow-[0_0_10px_rgba(253,253,252,0.15)] hover:scale-[1.02] active:scale-95 transition-transform flex items-center justify-center gap-2">
                <span class="material-symbols-outlined text-[16px]">sync</span>
                SYNC TELEMETRY DATA
              </button>
            </div>

            <!-- Animated Radar Graphic (Right) -->
            <div class="md:col-span-5 flex items-center justify-center">
              <div class="relative w-48 h-48 rounded-full border border-primary/20 bg-primary/5 flex items-center justify-center overflow-hidden signal-pulse-container">
                <!-- Circular Grids -->
                <div class="absolute w-36 h-36 rounded-full border border-primary/10"></div>
                <div class="absolute w-24 h-24 rounded-full border border-primary/10"></div>
                <div class="absolute w-12 h-12 rounded-full border border-primary/10"></div>
                <!-- Axes -->
                <div class="absolute w-full h-px bg-primary/10"></div>
                <div class="absolute h-full w-px bg-primary/10"></div>
                <!-- Radar sweep -->
                <svg class="absolute inset-0 w-full h-full radar-sweep-line" viewBox="0 0 100 100">
                  <defs>
                    <linearGradient id="radar-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stop-color="var(--color-primary)" stop-opacity="0.3"></stop>
                      <stop offset="50%" stop-color="var(--color-primary)" stop-opacity="0.05"></stop>
                      <stop offset="100%" stop-color="transparent" stop-opacity="0"></stop>
                    </linearGradient>
                  </defs>
                  <path d="M50,50 L50,0 A50,50 0 0,1 100,50 Z" fill="url(#radar-gradient)"></path>
                </svg>
                <!-- Central Node -->
                <div class="w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_10px_white] z-10"></div>
                <!-- Simulated Orbiting nodes -->
                <div class="absolute w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e] top-12 left-16 animate-ping"></div>
                <div class="absolute w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e] top-12 left-16"></div>
                <div class="absolute w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_6px_white] bottom-14 right-16"></div>
                <div class="absolute w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_6px_white] top-24 right-10"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Side: Cellular & Bluetooth (Spans 4 columns) -->
        <div class="lg:col-span-4 flex flex-col gap-gutter">
          
          <!-- 3. Cellular Link (Nothing OS Inspired) -->
          <div class="glass-card p-6 rounded-xl border border-white/10 flex flex-col gap-6 text-left relative overflow-hidden">
            <div class="absolute inset-0 pointer-events-none specular-highlight rounded-xl"></div>
            <div>
              <span class="font-label-caps text-[9px] text-outline uppercase tracking-widest block mb-1">MOBILE DATA BACKHAUL</span>
              <h3 class="font-headline-lg-mobile text-primary text-base font-bold flex items-center gap-2">
                <span class="material-symbols-outlined">cell_tower</span>
                Cellular Connection
              </h3>
            </div>

            <!-- Signal metrics -->
            <div class="space-y-3 font-label-caps text-xs">
              <div class="flex justify-between border-b border-white/5 pb-2">
                <span class="text-outline">CARRIER</span>
                <span class="text-primary font-bold">RiderHub Secure LTE</span>
              </div>
              <div class="flex justify-between border-b border-white/5 pb-2">
                <span class="text-outline">FREQUENCY BAND</span>
                <span class="text-primary font-bold" id="cell-band-label">Band 3 (1800MHz)</span>
              </div>
              <div class="flex justify-between border-b border-white/5 pb-2">
                <span class="text-outline">SIGNAL STATUS</span>
                <span class="text-green-500 font-bold">-84 dBm [EXCELLENT]</span>
              </div>
            </div>

            <!-- Band selector buttons -->
            <div class="space-y-2">
              <span class="font-label-caps text-[8px] text-outline uppercase block">Switch Network Band</span>
              <div class="grid grid-cols-3 gap-1">
                <button id="cell-band-b3" class="py-1.5 bg-primary text-background font-label-caps text-[8px] font-bold rounded border border-primary/20 active:scale-95 transition-all">BAND 3</button>
                <button id="cell-band-b20" class="py-1.5 bg-surface-container/60 text-primary font-label-caps text-[8px] font-bold rounded border border-white/5 active:scale-95 transition-all">BAND 20</button>
                <button id="cell-band-n78" class="py-1.5 bg-surface-container/60 text-primary font-label-caps text-[8px] font-bold rounded border border-white/5 active:scale-95 transition-all">5G n78</button>
              </div>
            </div>

            <!-- Download gauge -->
            <div class="bg-surface-container-low p-4 rounded-xl border border-white/5 flex items-center justify-between">
              <div>
                <span class="font-label-caps text-[8px] text-outline block">CELL DOWNLOAD SPEED</span>
                <div class="flex items-baseline gap-1 mt-0.5">
                  <span class="font-data-metric text-2xl text-primary font-bold" id="cell-speed-value">84.2</span>
                  <span class="font-label-caps text-[10px] text-outline">Mbps</span>
                </div>
              </div>
              <button id="cell-speedtest-btn" class="bg-primary/10 border border-primary/20 text-primary font-label-caps text-[9px] font-bold px-4 py-2.5 rounded-lg hover:scale-105 active:scale-95 transition-transform">
                SPEED TEST
              </button>
            </div>
          </div>

          <!-- 4. Bluetooth Headset Intercom -->
          <div class="glass-card p-6 rounded-xl border border-white/10 flex flex-col gap-6 text-left relative overflow-hidden flex-1 justify-between">
            <div class="absolute inset-0 pointer-events-none specular-highlight rounded-xl"></div>
            <div>
              <span class="font-label-caps text-[9px] text-outline uppercase tracking-widest block mb-1">LOCAL HEADSET MESH</span>
              <h3 class="font-headline-lg-mobile text-primary text-base font-bold flex items-center gap-2">
                <span class="material-symbols-outlined">headset</span>
                Bluetooth Intercom
              </h3>
            </div>

            <!-- Pairing status -->
            <div class="space-y-4 flex-1 justify-center flex flex-col py-4">
              <div class="flex items-center gap-4">
                <div class="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                  <span class="material-symbols-outlined text-primary text-[24px]">bluetooth_connected</span>
                </div>
                <div>
                  <p class="font-headline-lg-mobile text-primary text-sm font-bold">CARDO PACKTALK PRO</p>
                  <p class="font-label-caps text-[8px] text-outline uppercase">BATTERY STATUS: <span class="text-green-500 font-bold">85%</span></p>
                </div>
              </div>
            </div>

            <!-- Intercom mesh channel slider -->
            <div class="space-y-3 pt-4 border-t border-white/5">
              <div class="flex justify-between items-center">
                <span class="font-label-caps text-[8px] text-outline uppercase">MESH VOICE CHANNEL</span>
                <span class="font-data-metric text-xs text-primary font-bold" id="intercom-channel-val">CHANNEL 4</span>
              </div>
              <input type="range" min="1" max="8" value="4" class="w-full accent-primary bg-surface-container h-1 rounded-full cursor-pointer focus:outline-none" id="intercom-channel-slider" />
              <div class="flex justify-between text-[8px] font-label-caps text-outline/40">
                <span>CH 1</span>
                <span>CH 8</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </main>
  `
};

