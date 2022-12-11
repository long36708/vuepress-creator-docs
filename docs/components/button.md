
# Button组件
常用的操作按钮。
## 基础用法
基础的按钮用法。

<demo-block>
::: slot source
<el-button>按钮</el-button>
:::
使用type属性来定义 Button 的样式。
::: slot sourceCode
```html
<div>
    <poly-button>默认按钮</poly-button>
    <poly-button type="primary">主要按钮</poly-button>
    <poly-button type="success">成功按钮</poly-button>
    <poly-button type="info">信息按钮</poly-button>
    <poly-button type="warning">警告按钮</poly-button>
    <poly-button type="danger">危险按钮</poly-button>
</div>
```
:::
</demo-block>
