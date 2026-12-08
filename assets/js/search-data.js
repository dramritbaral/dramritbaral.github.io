// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-writing",
          title: "Writing",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-in-the-news",
          title: "In The News",
          description: "Stay updated with recent media coverage and features.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/inthenews/";
          },
        },{id: "nav-cycling-the-world",
          title: "Cycling the World",
          description: "Journey of cycling across the world for public health awareness",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cycling/";
          },
        },{id: "post-nepal-39-s-psychedelic-mushrooms-need-experts-not-hype",
      
        title: 'Nepal&#39;s psychedelic mushrooms need experts, not hype <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
      
      description: "Kathmandu Post opinion piece on why Nepal should put scientific expertise and public-health safeguards ahead of an unregulated psychedelic mushroom market",
      section: "Posts",
      handler: () => {
        
          window.open("https://kathmandupost.com/columns/2026/11/14/nepal-s-psychedelic-mushrooms-need-experts-not-hype", "_blank");
        
      },
    },{id: "post-whatever-nepal-decides-on-cannabis-it-should-first-document-its-landraces",
      
        title: 'Whatever Nepal decides on cannabis, it should first document its landraces <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
      
      description: "Kathmandu Post opinion piece on why Nepal should document and conserve its indigenous cannabis landraces before any move toward commercial cultivation",
      section: "Posts",
      handler: () => {
        
          window.open("https://kathmandupost.com/columns/2026/07/12/whatever-nepal-decides-on-cannabis-it-should-first-document-its-landraces", "_blank");
        
      },
    },{id: "post-first-regulate-cannabis-cultivation-licence-it-after",
      
        title: 'First regulate cannabis cultivation. Licence it after <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
      
      description: "Kathmandu Post opinion piece on why Nepal needs scientific, legal, and laboratory infrastructure before licensing cannabis cultivation",
      section: "Posts",
      handler: () => {
        
          window.open("https://kathmandupost.com/columns/2026/04/27/first-regulate-cannabis-cultivation-licence-it-after", "_blank");
        
      },
    },{id: "post-estimates-of-cannabis-and-classic-psychedelic-use-among-older-u-s-cancer-survivors",
      
        title: 'Estimates of Cannabis and Classic Psychedelic Use Among Older U.S. Cancer Survivors <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
      
      description: "OncoDaily article about Dr. Amrit Baral&#39;s research on cannabis and classic psychedelic use among older U.S. cancer survivors",
      section: "Posts",
      handler: () => {
        
          window.open("https://oncodaily.com/voices/amrit-baral-490918", "_blank");
        
      },
    },{id: "post-cannabis-marijuana-amp-hemp-what-s-the-real-difference",
      
        title: "Cannabis, Marijuana &amp; Hemp — What’s the Real Difference?",
      
      description: "One species. Three names. Vastly different legal statuses, cultural histories, and pharmacological profiles. A dual-audience explainer rooted in evidence.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/cannabis-marijuana-hemp/";
        
      },
    },{id: "post-the-cannabis-plant-a-complete-guide-to-its-chemical-components",
      
        title: "The Cannabis Plant: A Complete Guide to Its Chemical Components",
      
      description: "Cannabinoids, terpenes, flavonoids, alkaloids, and beyond—an evidence-based guide to what the cannabis plant is made of and what the science says it does.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/the-cannabis-plant-chemical-components/";
        
      },
    },{id: "post-the-endocannabinoid-system",
      
        title: "The Endocannabinoid System",
      
      description: "A plain-language tour of the ECS—receptors, endocannabinoids, clinical context, and lifestyle factors that support tone.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/the-endocannabinoid-system/";
        
      },
    },{id: "post-new-study-finds-potential-link-between-classic-psychedelic-use-and-prostate-cancer-diagnosis-in-older-u-s-men",
      
        title: 'New Study Finds Potential Link Between Classic Psychedelic Use and Prostate Cancer Diagnosis... <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
      
      description: "OncoDaily article about Dr. Amrit Baral&#39;s research on psychedelics and prostate cancer",
      section: "Posts",
      handler: () => {
        
          window.open("https://oncodaily.com/voices/psychedelic-429966", "_blank");
        
      },
    },{id: "news-graduating-as-a-phd-scholar-in-epidemiology-from-university-of-miami-in-may-2025",
          title: 'Graduating as a PhD scholar in epidemiology from University of Miami in May...',
          description: "",
          section: "News",},{id: "news-featured-in-oncodaily-estimates-of-cannabis-and-classic-psychedelic-use-among-older-u-s-cancer-survivors",
          title: 'Featured in OncoDaily: Estimates of Cannabis and Classic Psychedelic Use Among Older U.S....',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%64%72.%61%6D%72%69%74%62%61%72%61%6C@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/amritbaral", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=qY-2_g0AAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
