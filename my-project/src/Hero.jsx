import React from "react";

function Hero() {
  return (
    <div className="bg-[#0B0F14] w-full">
      <div className="pl-40 pt-10">
        <h1 className="text-white text-4xl font-bold">
          Push Your Ideas To the Web
        </h1>
        <p className="text-gray-500 pt-10 text-xl">
          Netlify is a modern platform that helps developers build, deploy, and
          scale web applications with ease. It provides powerful tools for
          continuous deployment, serverless functions, and global content
          delivery, allowing teams to create fast and reliable websites without
          managing complex infrastructure.{" "}
        </p>
        <div className="mt-5 ">
          <button className="w-30 bg-[#00FFFF] m-2 h-10 rounded-2xl">
            Start building
          </button>
          <button className="w-30 border border-gray-400 text-[#00FFFF] m-2 h-10 rounded-2xl">
            Talk to Scals
          </button>
        </div>
      </div>
      <div className="flex justify-center gap-2">
        <div className="border-[#00ffff] border-2 w-80 mt-10 rounded-2xl shadow-2xl ml-20 p-5">
          <h2 className="text-3xl text-white">Build faster. Deploy smarter.</h2>
          <p className="text-gray-400 text-xl">
            Netlify is a modern web platform that helps developers build,
            deploy, and scale applications بسرعة and efficiently. With
            continuous deployment, serverless functions, and a global edge
            network, you can deliver high-performance experiences without
            managing infrastructure.
          </p>
          <button className="bg-[#00ffff] w-70 p-3 rounded-xl mt-5 hover:bg-transparent hover:border-2 hover:border-[#00ffff] transition-transform duration-500 hover:text-white hover:text-2xl">
            Explore Platform
          </button>
        </div>
        <div className="border-[#00ffff] border-2 w-80 mt-10 rounded-2xl shadow-2xl ml-20 p-5">
          <h2 className="text-3xl text-white">Build faster. Deploy smarter.</h2>
          <p className="text-gray-400 text-xl">
            Netlify is a modern web platform that helps developers build,
            deploy, and scale applications بسرعة and efficiently. With
            continuous deployment, serverless functions, and a global edge
            network, you can deliver high-performance experiences without
            managing infrastructure.
          </p>
          <button className="bg-[#00ffff] w-70 p-3 rounded-xl mt-5 hover:bg-transparent hover:border-2 hover:border-[#00ffff] transition-transform duration-500 hover:text-white hover:text-2xl">
            Explore Platform
          </button>
        </div>
        <div className="border-[#00ffff] border-2 w-80 mt-10 rounded-2xl shadow-2xl ml-20 p-5">
          <h2 className="text-3xl text-white">Build faster. Deploy smarter.</h2>
          <p className="text-gray-400 text-xl">
            Netlify is a modern web platform that helps developers build,
            deploy, and scale applications بسرعة and efficiently. With
            continuous deployment, serverless functions, and a global edge
            network, you can deliver high-performance experiences without
            managing infrastructure.
          </p>
          <button className="bg-[#00ffff] w-70 p-3 rounded-xl mt-5 hover:bg-transparent hover:border-2 hover:border-[#00ffff] transition-transform duration-500 hover:text-white hover:text-2xl">
            Explore Platform
          </button>
        </div>
      </div>
      <p className="text-[#00ffff] pl-10 mt-20 text-3xl">How It Works</p>
      <h1 className="text-5xl font-extrabold text-white pl-10 mt-5">
        Build your way.
        <br />
        Ship on one platform.
      </h1>
      <p className="text-xl text-gray-400 pl-10 mt-5">
        Every path runs on the same workflow and production <br />{" "}
        infrastructure, powering millions of sites and apps.
      </p>
      <div className="pl-10 mt-5  flex gap-4 justify-evenly m-3 ">
        <div className="p-20 bg-[#0d2b2b] w-100 flex justify-center rounded-2xl align-middle flex-col text-white text-xl ">
          <h1>What do you want to build??</h1>
          <div className="relative">
            <textarea className="relative bg-[#0f3535] border-2 border-[#1d5c5c] rounded-xl p-4 pb-10"></textarea>
            <button className="absolute top-20 right-4">
              <i class="fa-solid fa-paper-plane"></i>
            </button>
          </div>
        </div>
        <div className="p-16 bg-[#0d2b2b] rounded-2xl flex items-center justify-center">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0f3535] border border-[#1d5c5c] text-white">
              <i className="fa-solid fa-image"></i>
              Image Hosting
            </div>

            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0f3535] border border-[#1d5c5c] text-white">
              <i className="fa-solid fa-code"></i>
              API
            </div>

            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0f3535] border border-[#1d5c5c] text-white">
              <i className="fa-solid fa-wpforms"></i>
              Forms
            </div>

            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0f3535] border border-[#1d5c5c] text-white">
              <i className="fa-solid fa-database"></i>
              Databases
            </div>

            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0f3535] border border-[#1d5c5c] text-white">
              <i className="fa-solid fa-brain"></i>
              AI
            </div>

            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0f3535] border border-[#1d5c5c] text-white">
              <i className="fa-solid fa-chart-line"></i>
              Observability
            </div>
          </div>
        </div>

        <div className="pl-10 pt-25 bg-[#0d2b2b] w-100 rounded-2xl relative ">
          <div className=" w-70 h-40 border-2 rounded-xl border-[#1d5c5c] flex">
            <div className="w-1/2">
              <img
                className="w-100 p h-35 pl-2 pt-3 "
                src="./src/assets/download (2).jpg"
                alt=""
              />
            </div>
            <div className=" w-1/2">
              <button className=" bg-[#1a6161] p-2 rounded ml-2 mt-4 text-white">
                live
              </button>
              <p className="text-white  ml-2 ">Health Tracking App...</p>
              <p className="text-white  ml-2 font-extralight ">
                Publish:3 minutes ago...
              </p>
            </div>
          </div>
          <button className="bg-[#0d2b2b] p-2 rounded-xl absolute top-60 border-2 border-[#1e7171] right-10">
            Preview <i class="fa-solid fa-arrow-up-right"></i>
          </button>
        </div>
      </div>
      <div className="pl-10 mt-5  flex gap-4 justify-evenly m-3 ">
        <div>
          <h1 className="text-white text-3xl font-bold">
            Start with code or AI
          </h1>
          <p className=" text-gray-500 mt-4">
            Start with a prompt, push from Git, or drag and drop. All paths lead
            to the same project.
          </p>
        </div>
        <div>
          <h1 className="text-white text-3xl font-bold">
            Build fullstack apps
          </h1>
          <p className=" text-gray-500 mt-4">
            Connect APIs, manage data, optimize images, and add AI features from
            your first prompt.
          </p>
        </div>
        <div>
          <h1 className="text-white text-3xl font-bold">Go live everywhere</h1>
          <p className=" text-gray-500 mt-4">
            Ship to a global CDN in seconds. Fast for every user, instantly.
          </p>
        </div>
      </div>
      <div className="min-h-screen bg-[#0a2525] flex items-center justify-center m-10 rounded">
        <div className="text-center relative ">
          {/* Sparkle dots */}
          <div className="absolute -top-10 -left-10">
            <div className="relative">
              <div className="w-4 h-4 bg-cyan-400 rotate-45 absolute -top-4 left-4" />
              <div className="w-2.5 h-2.5 bg-cyan-400 rotate-45" />
            </div>
          </div>

          {/* Text with cursor */}
          <div className="flex items-center justify-center gap-1">
            <p className="text-white text-5xl font-mono tracking-widest">
              Build me an app
            </p>
            {/* Blinking cursor */}
            <span className="w-[3px] h-14 bg-cyan-400 animate-pulse ml-1" />
          </div>

          {/* Play button */}
          <div className="flex justify-center mt-6">
            <button className="w-10 h-10 rounded-full bg-[#1a3a3a] border border-[#2a5a5a] flex items-center justify-center hover:bg-[#1f4545] transition-colors">
              <svg width="12" height="14" viewBox="0 0 12 14" fill="white">
                <polygon points="0,0 12,7 0,14" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      <div className="min-h-screen bg-[#0a2525] flex justify-between m-10 mt-10 rounded">
        <div className="p-10 w-120 h-80 m-30 border-2 shadow-md shadow-cyan-400 border-cyan-400 rounded-2xl relative">
          <div className=" absolute -top-10 right-10 w-2 h-2 border-2 border-cyan-400 text-2xl text-cyan-300 p-10 rounded-2xl shadow-md shadow-cyan-400"></div>
          <p class="fa-solid fa-code text-3xl text-cyan-400"></p>
          <p class="fa-solid fa-cloud absolute text-cyan-400 text-9xl bottom-5 right-10 "></p>
          
          <div className="border-2 border-cyan-400 mt-5 w-50"></div>
          <div className="border-2 border-cyan-400 mt-5 w-20"></div>
          <div className="border-2 border-cyan-400 mt-5 w-40"></div>
          <div className="border-2 border-cyan-400 mt-5 w-30"></div>
          <div className="border-2 border-cyan-400 mt-5 w-45"></div>
          <div className="border-2 border-cyan-400 mt-5 w-30"></div>
          <div className="border-2 border-cyan-400 mt-5 w-20"></div>
          <div className="border-2 border-cyan-400 mt-5 w-30"></div>
          <div className="shadow-md shadow-cyan-400 absolute top-50 right-100 w-2 h-2 border-2 border-cyan-400 text-2xl text-cyan-300 p-10 rounded-2xl">
          </div>
          

        </div>
        <div>
          <h2 className="text-cyan-400 text-xl mt-5">Work Flow</h2>
          <h1 className="text-5xl mt-5 text-white font-bold">Prompt. Preview. Repeat</h1>
          <p className="text-gray-400 mt-5">Prompt from the dashboard, develop locally, or push from Git.<br/> Every change gets a preview URL before it's live.</p>
          <div className="w-120 h-14 rounded bg-gray-700 mt-5 border border-white">
            <p className="p-4 text-white ">Prompt Claude, Gemini, or Codex</p>
          </div>
          <div className="w-120 h-14 rounded bg-gray-700 mt-5 border border-white">
            <p className="p-4 text-white ">Deploy from Git, CLI, or drag and drop</p>
          </div>
          <div className="w-120 h-14 rounded bg-gray-700 mt-5 border border-white">
            <p className="p-4 text-white ">Preview every change before it's live</p>
          </div>
          <div className="w-120 h-14 rounded bg-gray-700 mt-5 border border-white">
            <p className="p-4 text-white ">Roll back any deploy in one click</p>
          </div>
        </div>
      </div>
      <div className="min-h-screen bg-[#0a2525] flex justify-between ml-10 mr-10 mt-10 rounded">
        <div class=" flex items-center justify-center min-h-screen">
  <svg width="500" height="350" viewBox="0 0 500 350" fill="none" xmlns="http://www.w3.org/2000/svg">
    
    
    <defs>
      <filter id="glow">
        <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
        <feMerge>
          <feMergeNode in="coloredBlur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>

    
    <circle cx="140" cy="160" r="90" stroke="#3ef2e0" stroke-width="3" fill="none" filter="url(#glow)" />
    
    
    <g stroke="#3ef2e0" stroke-width="2">
      <line x1="140" y1="70" x2="140" y2="80"/>
      <line x1="140" y1="240" x2="140" y2="250"/>
      <line x1="50" y1="160" x2="60" y2="160"/>
      <line x1="220" y1="160" x2="230" y2="160"/>
    </g>

    
    <path d="M140 160 Q120 140 130 120" stroke="#3ef2e0" stroke-width="3" fill="none" filter="url(#glow)"/>
    <circle cx="140" cy="160" r="10" stroke="#3ef2e0" stroke-width="3" fill="none"/>
    <circle cx="140" cy="160" r="3" fill="#3ef2e0"/>

    
    <circle cx="350" cy="200" r="110" stroke="#3ef2e0" stroke-width="3" fill="none" filter="url(#glow)" />
    <circle cx="350" cy="200" r="90" stroke="#3ef2e0" stroke-width="2" fill="none"/>

    
    <g stroke="#3ef2e0" stroke-width="2">
      <line x1="350" y1="90" x2="350" y2="110"/>
      <line x1="350" y1="290" x2="350" y2="310"/>
      <line x1="240" y1="200" x2="260" y2="200"/>
      <line x1="440" y1="200" x2="460" y2="200"/>
    </g>

    
    <path d="M350 200 L420 170 L320 240 Z" stroke="#3ef2e0" stroke-width="3" fill="none" filter="url(#glow)"/>

   
    <path d="M300 70 Q320 40 350 60 Q370 30 400 60 Q430 50 430 80 Q430 100 390 90 Q360 85 320 90 Q290 90 300 70 Z"
      stroke="#3ef2e0" stroke-width="3" fill="none" filter="url(#glow)"/>

    <path d="M100 300 Q120 270 150 290 Q170 260 200 290 Q230 280 230 310 Q230 330 190 320 Q160 315 120 320 Q90 320 100 300 Z"
      stroke="#3ef2e0" stroke-width="3" fill="none" filter="url(#glow)"/>

  </svg>
</div>
        
        <div>
       
        
          <h2 className="text-cyan-400 text-xl mt-5">Scale</h2>
          <h1 className="text-5xl mt-5 text-white font-bold">Grow on the same infrastructure.</h1>
          <p className="text-gray-400 mt-5">From your first deploy to global traffic, the same infrastructure supports your growth as you scale.

.</p>
          <div className="w-120 h-14 rounded bg-gray-700 mt-5 border border-white">
            <p className="p-4 text-white ">Automatic HTTPS and DDoS protection</p>
          </div>
          <div className="w-120 h-14 rounded bg-gray-700 mt-5 border border-white">
            <p className="p-4 text-white ">Manage access, secrets, and env vars by team</p>
          </div>
          <div className="w-120 h-14 rounded bg-gray-700 mt-5 border border-white">
            <p className="p-4 text-white ">Global edge network with 99.99% uptime</p>
          </div>
          
        </div>
      </div>
    </div>
  );
}

export default Hero;
