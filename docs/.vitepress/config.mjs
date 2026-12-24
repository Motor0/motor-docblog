// docs/.vitepress/config.mjs
import { defineConfig } from 'vitepress'
import { sidebarObj, getNavLink } from './auto-gen.mjs'  //自动生成侧边栏

/**
 * 中文友好的搜索分词函数（VitePress Local Search / MiniSearch）。
 * 默认分词只按空格和标点切分，中文长句会变成一个完整 token，难以检索；
 * 这里将拉丁文按词、CJK 按单字 + 相邻双字切分，兼顾完整词与部分匹配。
 * 注意：该函数会被 VitePress 序列化到客户端执行，必须自包含，不能引用外部变量。
 */
function tokenizeCJK(text) {
  const tokens = []
  const segments = text.toLowerCase().match(/[a-z0-9]+|[\u3400-\u9fff]+/g) || []
  for (const segment of segments) {
    if (/^[a-z0-9]+$/.test(segment)) {
      tokens.push(segment)
      continue
    }
    for (let i = 0; i < segment.length; i++) {
      tokens.push(segment[i])
      if (i + 1 < segment.length) tokens.push(segment.slice(i, i + 2))
    }
  }
  return tokens
}

export default defineConfig({
  title: "博客-文档站",
  description: "Be Water, My friends",
  base: '/motor-docblog/', //部署到 GitHub Pages，需与仓库名一致
  lang: 'zh-CN', // 中文站点：影响 <html lang>、字体回退与辅助技术

  themeConfig: {
    logo: "logo.svg",  // 站点 logo

    // 导航栏配置：使用 getNavLink 获取无缝跳转链接
    nav: [
      { text: '首页', link: '/' },
      {
        text: '前端',
        items: [
          { text: '框架', link: getNavLink('/frontent/frame/') },
          { text: '三件套', link: getNavLink('/frontent/three/') },
        ]
      },
      {
        text: '后端',
        items: [
          { text: '数据库', link: getNavLink('/backend/databases/') },
          { text: '语言', link: getNavLink('/backend/language/') },
        ]
      },
      {
        text: 'Python',
        items: [
          { text: '基础', link: getNavLink('/python/base/') },
          { text: '进阶', link: getNavLink('/python/advance/') },
        ]
      },
      {
        text: 'MODULE FIVE',
        items: [
          { text: 'Linux', link: getNavLink('/module/linux/') },  //更改路由需要到auto-gen.mjs中进行对应的修改(路由修改)
          { text: 'Git', link: getNavLink('/module/git/') },
          { text: '关于部署的问题', link: getNavLink('/module/xc/') },
        ]
      }
    ],

    // 内置本地搜索（minisearch 随 VitePress 内置，不引入第三方搜索依赖）
    search: {
      provider: 'local',
      options: {
        detailedView: 'auto',
        translations: {
          button: {
            buttonText: '搜索文档',
            buttonAriaLabel: '搜索文档（Ctrl + K）'
          },
          modal: {
            displayDetails: '显示详细列表',
            resetButtonTitle: '清除搜索',
            backButtonTitle: '关闭搜索',
            noResultsText: '没有找到相关内容：',
            footer: {
              selectText: '选择',
              selectKeyAriaLabel: '回车',
              navigateText: '切换',
              navigateUpKeyAriaLabel: '上箭头',
              navigateDownKeyAriaLabel: '下箭头',
              closeText: '关闭',
              closeKeyAriaLabel: 'Esc'
            }
          }
        },
        miniSearch: {
          options: {
            tokenize: tokenizeCJK
          }
        }
      }
    },

    // 侧边栏配置：直接使用生成的对象
    sidebar: sidebarObj,

    //目录层级显示
    outline: {
      level: [2, 4],
      label: '本页目录'
    },

    // 中文界面文案（默认主题的按钮与提示）
    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    skipToContentLabel: '跳转到正文',
    langMenuLabel: '切换语言',

    socialLinks: [
      { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    ],

    footer: {
      message: '测试使用静态站点生成器',
      copyright: 'Copyright © 2019-present Evan You'
    }
  }
})
