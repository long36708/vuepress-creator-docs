module.exports = {
    theme: "",
    title: "VuePress-文档",
    description: "一个VuePress 1.x快速构建模板",
    base: "/vuepress-creator-docs/",
    // dest: './build', // 设置输出目录
    port: 1234, //端口
    head: [
        ["link", {rel: "icon", href: "/assets/logo.png"}]
    ],
    markdown: {
        lineNumbers: true
    },
    themeConfig: {
        smoothScroll: true,
        nav: require("./config/nav"),
        sidebar: require("./config/sidebar"),
        lastUpdated: "最后一次更新",
        repo: "https://gitee.com/longmo666/vuepress-creator-docs",
        editLinks: false,
    },
    plugins: [
        ['vuepress-plugin-code-copy', true],
        '@vuepress-reco/extract-code'
    ]

};
