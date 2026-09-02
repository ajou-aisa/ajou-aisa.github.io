// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-team",
          title: "team",
          description: "members of AISA Research Group",
          section: "Navigation",
          handler: () => {
            window.location.href = "/team/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "the entire collection of papers from AISA",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "open research projects of AISA",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "news-aisa-research-group-webpage-is-open-sparkles-rocket-smiley",
          title: 'AISA Research Group webpage is open! :sparkles: :rocket: :smiley:',
          description: "",
          section: "News",},{id: "team-dong",
          title: 'Dong',
          description: "",
          section: "Team",handler: () => {
              window.location.href = "/team/dong/";
            },},{id: "team-example",
          title: 'Example',
          description: "",
          section: "Team",handler: () => {
              window.location.href = "/team/example/";
            },},{id: "team-jch",
          title: 'Jch',
          description: "",
          section: "Team",handler: () => {
              window.location.href = "/team/jch/";
            },},{id: "team-jjh",
          title: 'Jjh',
          description: "",
          section: "Team",handler: () => {
              window.location.href = "/team/jjh/";
            },},{id: "team-jys",
          title: 'Jys',
          description: "",
          section: "Team",handler: () => {
              window.location.href = "/team/jys/";
            },},{id: "team-kde",
          title: 'Kde',
          description: "",
          section: "Team",handler: () => {
              window.location.href = "/team/kde/";
            },},{id: "team-kjy",
          title: 'Kjy',
          description: "",
          section: "Team",handler: () => {
              window.location.href = "/team/kjy/";
            },},{id: "team-kwj",
          title: 'Kwj',
          description: "",
          section: "Team",handler: () => {
              window.location.href = "/team/kwj/";
            },},{id: "team-lds",
          title: 'Lds',
          description: "",
          section: "Team",handler: () => {
              window.location.href = "/team/lds/";
            },},{id: "team-lsi",
          title: 'Lsi',
          description: "",
          section: "Team",handler: () => {
              window.location.href = "/team/lsi/";
            },},{id: "team-parkjs",
          title: 'Parkjs',
          description: "",
          section: "Team",handler: () => {
              window.location.href = "/team/parkjs/";
            },},{id: "team-pjs",
          title: 'Pjs',
          description: "",
          section: "Team",handler: () => {
              window.location.href = "/team/pjs/";
            },},{id: "team-professor",
          title: 'Professor',
          description: "",
          section: "Team",handler: () => {
              window.location.href = "/team/professor/";
            },},{id: "team-pss",
          title: 'Pss',
          description: "",
          section: "Team",handler: () => {
              window.location.href = "/team/pss/";
            },},{id: "team-ssong",
          title: 'Ssong',
          description: "",
          section: "Team",handler: () => {
              window.location.href = "/team/ssong/";
            },},{id: "team-zjhc",
          title: 'Zjhc',
          description: "",
          section: "Team",handler: () => {
              window.location.href = "/team/zjhc/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%79%6F%75%6E%67%68%6F%68@%61%6A%6F%75.%61%63.%6B%72", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=4x1sO8gAAAAJ", "_blank");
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
