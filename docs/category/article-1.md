---
title: Article 1
---

# Article 1


```js
Vue.directive('highlight',function (el) {
    let blocks = el.querySelectorAll('pre code');
    blocks.forEach((block)=>{
        hljs.highlightBlock(block)
    })
})
export default ({
                    Vue,
                    options,
                    router,
                    siteData
                }) => {
    Vue.use(Element);
    // Vue.use(polyUi) // 设置为全局组件
}
```
