import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "飞酱的SlimeVR教程",
  description: "SlimeVR",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: '首页', link: '/' },
      { text: '文档', link: '/Start' }
    ],

    sidebar: [
      {
        text: '文档列表',
        items: [
          { text: '起步', link: '/start' },
          { text: 'SlimeVR安装', link: '/slime-install' },
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/SlimeVR' }
    ]
  }
})
