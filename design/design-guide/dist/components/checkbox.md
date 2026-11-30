# Checkbox 复选框

## 概述

Checkbox 是一个多功能的选择组件，支持复选框、单选框和全选功能。提供多种主题样式和布局选项，可单独使用或与 CheckboxGroup 组件配合使用。

## 特性

- ☑️ 支持复选框、单选框、全选三种类型
- 🎨 提供多种主题样式（default、surface、line）
- 📐 支持水平和垂直布局
- 📏 支持多种尺寸（l、m、s）
- 🚫 支持禁用状态
- 👥 支持分组管理
- 🎯 自定义图标映射

## 引入

```json
{
  "usingComponents": {
    "v-checkbox": "plugin://vitamin-plugins/checkbox",
    "v-checkbox-group": "plugin://vitamin-plugins/checkbox/group"
  }
}
```

## 基础用法

### 基本复选框

```xml
<v-checkbox value="option1">选项1</v-checkbox>
<v-checkbox value="option2" checked="{{true}}">选项2（默认选中）</v-checkbox>
```

### 单选框

```xml
<v-checkbox type="radio" value="radio1">单选选项1</v-checkbox>
<v-checkbox type="radio" value="radio2">单选选项2</v-checkbox>
```

### 全选复选框

```xml
<v-checkbox type="checkAll" value="selectAll">全选</v-checkbox>
```

### 垂直布局

```xml
<v-checkbox layout="vertical" value="vertical1">垂直布局选项1</v-checkbox>
<v-checkbox layout="vertical" value="vertical2">垂直布局选项2</v-checkbox>
```

### 不同主题

```xml
<!-- 默认主题 -->
<v-checkbox theme="default" value="default1">默认主题</v-checkbox>

<!-- 表面主题 -->
<v-checkbox theme="surface" size="l" value="surface1">表面主题（大）</v-checkbox>
<v-checkbox theme="surface" size="m" value="surface2">表面主题（中）</v-checkbox>
<v-checkbox theme="surface" size="s" value="surface3">表面主题（小）</v-checkbox>

<!-- 线条主题 -->
<v-checkbox theme="line" size="l" value="line1">线条主题</v-checkbox>
```

### 禁用状态

```xml
<v-checkbox disabled="{{true}}" value="disabled1">禁用的复选框</v-checkbox>
<v-checkbox disabled="{{true}}" checked="{{true}}" value="disabled2">禁用且选中</v-checkbox>
```

### 与 CheckboxGroup 配合使用

```xml
<v-checkbox-group bind:change="onGroupChange">
  <v-checkbox value="group1">分组选项1</v-checkbox>
  <v-checkbox value="group2">分组选项2</v-checkbox>
  <v-checkbox value="group3">分组选项3</v-checkbox>
</v-checkbox-group>
```

## API

### Checkbox Properties

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| layout | String | `'horizontal'` | 布局方向，可选值：`horizontal`、`vertical` |
| theme | String | `'default'` | 主题样式，可选值：`default`、`surface`、`line` |
| size | String | `'l'` | 尺寸大小（仅在 `surface` 和 `line` 主题下有效），可选值：`l`、`m`、`s` |
| checked | Boolean | `false` | 是否选中 |
| type | String | `'checkbox'` | 组件类型，可选值：`checkbox`、`radio`、`checkAll` |
| value | String | `''` | 选项的值 |
| disabled | Boolean | `false` | 是否禁用 |

### Checkbox Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| change | 选中状态改变时触发 | `{value: string, isChecked: boolean}` |

### Checkbox Methods

| 方法名 | 说明 | 返回值 |
|--------|------|--------|
| getValue() | 获取选项值 | String |
| getType() | 获取组件类型 | String |
| getChecked() | 获取选中状态 | Boolean |
| isDisabled() | 获取禁用状态 | Boolean |

### CheckboxGroup Properties

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| name | String | `'checkboxName'` | 分组名称，用于标识不同的复选框组 |
| maxSelected | Number | `9999` | 最大可选择数量，超过此数量的选项将被禁用 |
| defaultSelectedValues | Array | `[]` | 默认选中的值数组 |

### CheckboxGroup Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| change | 选中状态改变时触发 | `{name: string, selectedValues: array}` |

### CheckboxGroup 完整示例

```xml
<!-- 基础分组使用 -->
<v-checkbox-group name="basicGroup" bind:change="onGroupChange">
  <v-checkbox value="option1">选项1</v-checkbox>
  <v-checkbox value="option2">选项2</v-checkbox>
  <v-checkbox value="option3">选项3</v-checkbox>
</v-checkbox-group>

<!-- 带全选功能的分组 -->
<v-checkbox-group name="selectAllGroup" bind:change="onGroupChange">
  <v-checkbox value="selectAll" type="checkAll">全选</v-checkbox>
  <v-checkbox value="item1">商品1</v-checkbox>
  <v-checkbox value="item2">商品2</v-checkbox>
  <v-checkbox value="item3">商品3</v-checkbox>
</v-checkbox-group>

<!-- 单选框分组 -->
<v-checkbox-group name="radioGroup" bind:change="onGroupChange">
  <v-checkbox value="radio1" type="radio">单选项1</v-checkbox>
  <v-checkbox value="radio2" type="radio">单选项2</v-checkbox>
  <v-checkbox value="radio3" type="radio">单选项3</v-checkbox>
</v-checkbox-group>

<!-- 限制最大选择数量 -->
<v-checkbox-group 
  name="limitedGroup" 
  maxSelected="{{2}}" 
  defaultSelectedValues="{{['default1']}}"
  bind:change="onGroupChange">
  <v-checkbox value="default1">默认选中</v-checkbox>
  <v-checkbox value="option1">选项1</v-checkbox>
  <v-checkbox value="option2">选项2</v-checkbox>
  <v-checkbox value="option3">选项3</v-checkbox>
</v-checkbox-group>

<!-- 不同主题的分组 -->
<v-checkbox-group name="themeGroup" bind:change="onGroupChange">
  <v-checkbox value="surface1" theme="surface" size="l">表面主题大</v-checkbox>
  <v-checkbox value="surface2" theme="surface" size="m">表面主题中</v-checkbox>
  <v-checkbox value="line1" theme="line" size="s">线条主题小</v-checkbox>
</v-checkbox-group>
```

```javascript
Page({
  onGroupChange(event) {
    const { name, selectedValues } = event.detail;
    console.log(`分组 ${name} 选中值:`, selectedValues);
    
    // 根据不同的分组名称处理不同的逻辑
    switch (name) {
      case 'basicGroup':
        this.handleBasicGroupChange(selectedValues);
        break;
      case 'selectAllGroup':
        this.handleSelectAllGroupChange(selectedValues);
        break;
      case 'radioGroup':
        this.handleRadioGroupChange(selectedValues);
        break;
    }
  },
  
  handleBasicGroupChange(selectedValues) {
    // 处理基础分组变化
  },
  
  handleSelectAllGroupChange(selectedValues) {
    // 处理全选分组变化
  },
  
  handleRadioGroupChange(selectedValues) {
    // 处理单选分组变化
  }
});
```

## 类型说明

### 复选框类型 (checkbox)
- 标准的复选框，可以多选
- 图标：未选中状态显示空复选框，选中状态显示勾选复选框

### 单选框类型 (radio)
- 单选框，同一组内只能选中一个
- 图标：未选中状态显示空圆圈，选中状态显示实心圆点

### 全选类型 (checkAll)
- 用于全选/反选功能
- 图标：未选中状态显示中间状态，选中状态显示勾选复选框

## 主题说明

### Default 主题
- 经典的复选框样式
- 包含图标和文本
- 适用于大多数场景

### Surface 主题
- 标签样式的选择器
- 提供三种尺寸选择
- 适用于标签选择场景

### Line 主题
- 线条边框样式
- 提供三种尺寸选择
- 适用于简洁风格的界面

## 样式变量

组件使用以下 CSS 类名：

- `.v-checkbox` - 基础样式类
- `.v-checkbox-horizontal` - 水平布局类
- `.v-checkbox-vertical` - 垂直布局类
- `.v-checkbox-disabled` - 禁用状态类
- `.v-checkbox-selected` - 选中状态类
- `.v-checkbox-tag` - 标签主题类

## 注意事项

### Checkbox 组件
1. `size` 属性仅在 `surface` 和 `line` 主题下生效
2. 在 CheckboxGroup 中使用时，会自动处理分组逻辑
3. `type` 为 `radio` 时建议配合 CheckboxGroup 使用以确保单选逻辑
4. 禁用状态下点击无效，不会触发 `change` 事件
5. `checkAll` 类型主要用于全选场景，通常需要配合其他复选框使用

### CheckboxGroup 组件
1. CheckboxGroup 通过微信小程序的 relations 机制自动关联子 Checkbox 组件
2. `maxSelected` 属性会自动禁用超出数量限制的未选中选项
3. 全选功能（`type="checkAll"`）会自动处理与普通选项的联动
4. 单选模式下，选中新选项会自动取消其他选项的选中状态
5. `defaultSelectedValues` 变化时会自动更新子组件的选中状态
6. 每个 CheckboxGroup 建议设置唯一的 `name` 属性以便区分不同分组
7. 禁用的选项不会参与全选/反选操作
8. 当达到最大选择数量时，未选中的选项会被自动禁用

## 设计指导

### Checkbox 使用指导
- 复选框用于多选场景，单选框用于单选场景
- 同一界面内保持选择组件的样式一致性
- 合理使用禁用状态，并提供清晰的视觉反馈
- 标签文本应简洁明了，易于理解
- 在表单中使用时，建议提供清晰的分组和标题

### CheckboxGroup 使用指导
- **分组管理**：将相关的选择项放在同一个 CheckboxGroup 中
- **全选功能**：在有较多选项时提供全选/反选功能，提升用户体验
- **数量限制**：合理设置 `maxSelected` 避免用户选择过多选项
- **默认值**：为常用场景设置合理的 `defaultSelectedValues`
- **事件处理**：根据分组名称区分不同分组的事件处理逻辑

### 场景应用建议
- **表单填写**：使用 CheckboxGroup 管理表单中的多选项
- **商品筛选**：结合不同主题样式实现商品属性筛选
- **权限设置**：使用全选功能管理用户权限选择
- **设置偏好**：用于应用设置中的多项开关配置
