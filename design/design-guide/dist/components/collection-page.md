# Collection Page 个人信息收集清单页面

## 概述

Collection Page 是插件内置的个人信息收集清单页面，用于展示宿主小程序配置的 `infoList`，并将隐私统计调用次数合并后展示给用户。

## 特性

- 📋 宿主小程序通过 `export` 文件提供静态 `infoList`
- 📊 支持通过 `getCallCounts` 获取调用次数，并按字段合并到页面展示
- 🔍 页面筛选完全在前端本地处理，不依赖再次请求
- 👤 非会员场景下仅展示“最近一周”筛选项
- 🛡️ 当 `getCallCounts()` 返回 `null` 时，页面仍展示 `infoList`，调用次数回落为 `0`

## 引入

宿主需要先在 `app.json` 中为插件声明 `export` 文件：

```json
{
  "plugins": {
    "vitamin-c": {
      "version": "1.11.0",
      "provider": "wxdbc3f1ac061903dd",
      "export": "plugin-export.js"
    }
  }
}
```

然后通过路由打开插件页面：

```javascript
wx.navigateTo({
  url: 'plugin-private://wxdbc3f1ac061903dd/pages/collection/person-info',
})
```

## 基础用法

### 1. 配置宿主导出文件

在 `plugin-export.js` 中导出当前页面依赖的 `infoList`和`getCallCounts`。

```javascript
const privacyStatistic = require('./privacyStatistic')

const infoList = [
  {
    category: '一、用户基本信息',
    items: [
      {
        title: '姓名',
        key: 'name',
        rows: [
          { label: '使用目的', value: '完善会员账号信息' }
        ]
      }
    ]
  }
]

module.exports = {
  infoList,
  getCallCounts() {
    if (isMember) {
      return new Promise((resolve) => {
        request.get(`/consents/api/v1/consents/member/${CHANNEL}/info`)
          .then((response) => {
            if (response.code === '0') {
              resolve(response.data)
              return
            }

            resolve(null)
          })
          .catch(() => {
            resolve(null)
          })
      })
    }

    return Promise.resolve({
      items: privacyStatistic.getPrivacyStatistic(),
    })
  },
}
```

### 2. 配置静态清单数据

`infoList` 用于描述页面展示内容，页面最终会按 `item.key` 将调用次数合并进去。

```javascript
const infoList = [
  {
    category: '一、用户基本信息',
    items: [
      {
        title: '姓名',
        key: 'name',
        rows: [
          { label: '使用目的', value: '完善会员账号信息' },
          { label: '使用场景', value: '会员资料完善' }
        ]
      }
    ]
  }
]
```

### 3. 跳转页面

页面路由不再需要传递 `channel`，请求逻辑全部由宿主在 `getCallCounts()` 内部处理。

```javascript
wx.navigateTo({
  url: 'plugin-private://wxdbc3f1ac061903dd/pages/collection/person-info',
})
```

## API

### Export 字段

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| infoList | Array | 是 | 页面展示的静态个人信息清单 |
| getCallCounts | Function | 否 | 获取调用次数数据，返回 `Promise<object \| null>` |

### infoList 数据结构

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| category | String | 是 | 分类标题 |
| items | Array | 是 | 分类下的字段列表 |

`items` 中单项结构如下：

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| title | String | 是 | 字段展示名称 |
| key | String | 是 | 字段唯一标识，用于匹配调用次数 |
| rows | Array | 是 | 字段说明内容 |

`rows` 中单项结构如下：

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| label | String | 是 | 行标题 |
| value | String | 是 | 行内容 |

### getCallCounts 返回结构

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| person_id / personid | String \| Number | 否 | 会员标识；缺失时按非会员处理 |
| items | Array | 否 | 调用次数列表 |

`items` 中单项结构如下：

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| event_id | String | 是 | 对应 `infoList.items[].key` |
| count_last7_days | Number | 否 | 最近一周调用次数 |
| count_last30_days | Number | 否 | 最近一个月调用次数 |
| count_last365_days | Number | 否 | 最近一年调用次数 |

## 注意事项

1. `infoList` 由各个小程序自行配置，插件页不会根据路由参数切换数据源。
2. `getCallCounts()` 内部请求逻辑由宿主控制，插件页不再传递 `channel`。
3. 如果 `getCallCounts()` 返回 `null`，页面会继续展示 `infoList`，调用次数按 `0` 显示。
4. 如果返回结果中没有 `person_id` 或 `personid`，页面会按非会员处理，只保留“最近一周”筛选项。