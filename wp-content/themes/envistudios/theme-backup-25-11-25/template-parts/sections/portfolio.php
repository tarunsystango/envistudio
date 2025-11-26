<?php
/**
 * Portfolio/Work Section Template - Dark Theme
 *
 * @package ENVi_Studios
 */
?>

<section class="bg-gray-900 py-16 sm:py-24" id="portfolio">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    
    <!-- Section Header -->
    <div class="mb-12 sm:mb-16 text-center">
      <p class="text-sm uppercase tracking-widest text-gray-400 mb-2">Our Work</p>
      <h2 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white">
        <span class="text-yellow-400">Recent</span> Work
      </h2>
      <p class="mt-4 text-xl text-gray-300 max-w-3xl mx-auto">
        Helping businesses achieve goals. Solving people's problems.
      </p>
    </div>

    <!-- Portfolio Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">

      <!-- Project Card 1 - DivingBoard -->
      <div class="group relative bg-gray-800 rounded-2xl overflow-hidden hover:transform hover:scale-105 transition-all duration-500 cursor-pointer">
        <div class="aspect-[4/3] overflow-hidden">
          <img src="https://picsum.photos/600/450?random=1" alt="DivingBoard DeFi Platform" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
          <div class="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent"></div>
        </div>
        
        <!-- Tags -->
        <div class="absolute top-4 left-4 flex flex-wrap gap-2 z-10">
          <span class="bg-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase">DeFi</span>
          <span class="bg-gray-700/80 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1 rounded-full uppercase">FinTech</span>
        </div>

        <!-- Content -->
        <div class="absolute bottom-0 left-0 right-0 p-6 z-10">
          <p class="text-xs font-semibold text-yellow-400 mb-2 uppercase tracking-wide">
            DivingBoard — DeFi Trading Platform
          </p>
          <h3 class="text-2xl font-bold text-white mb-3 group-hover:text-yellow-400 transition-colors duration-300">
            A next-gen DeFi options platform with cross-chain liquidity
          </h3>
          <p class="text-gray-300 text-sm leading-relaxed mb-4">
            We built secure smart contracts, scalable architecture, and a smooth trading experience built for real market use.
          </p>
          <div class="flex items-center text-yellow-400 font-semibold text-sm group-hover:translate-x-2 transition-transform duration-300">
            View Case Study
            <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
            </svg>
          </div>
        </div>
      </div>

      <!-- Project Card 2 - DivingBoard Extended -->
      <div class="group relative bg-gray-800 rounded-2xl overflow-hidden hover:transform hover:scale-105 transition-all duration-500 cursor-pointer">
        <div class="aspect-[4/3] overflow-hidden">
          <img src="https://picsum.photos/600/450?random=2" alt="DivingBoard Platform" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
          <div class="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent"></div>
        </div>
        
        <!-- Tags -->
        <div class="absolute top-4 left-4 flex flex-wrap gap-2 z-10">
          <span class="bg-yellow-400 text-gray-900 text-xs font-bold px-3 py-1 rounded-full uppercase">AI-Driven</span>
          <span class="bg-gray-700/80 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1 rounded-full uppercase">Web3</span>
        </div>

        <!-- Content -->
        <div class="absolute bottom-0 left-0 right-0 p-6 z-10">
          <p class="text-xs font-semibold text-yellow-400 mb-2 uppercase tracking-wide">
            DivingBoard — DeFi Trading Platform
          </p>
          <h3 class="text-2xl font-bold text-white mb-3 group-hover:text-yellow-400 transition-colors duration-300">
            We deliver, A next-gen DeFi options platform...
          </h3>
          <p class="text-gray-300 text-sm leading-relaxed mb-4">
            ...with cross-chain liquidity, AI-driven insights, and verifiable on-chain data. We built secure smart contracts, scalable architecture, and a smooth trading experience built for real market use.
          </p>
          <div class="flex items-center text-yellow-400 font-semibold text-sm group-hover:translate-x-2 transition-transform duration-300">
            View Case Study
            <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
            </svg>
          </div>
        </div>
      </div>



    </div>

    <!-- View All Button -->
    <div class="mt-12 text-center">
      <a href="#" class="inline-flex items-center px-8 py-4 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
        View All Projects
        <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
        </svg>
      </a>
    </div>

  </div>
</section>
