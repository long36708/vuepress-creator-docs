module.exports = {
  "/category/": require("../../category/sidebar_contents"),
  '/components/': [{
    collapsable: true,
    children: [
      'button'
      //...
      // 每加一个菜单需要在这里也新增一下
    ]
  }
  ]
};
