(function () {
  const node = (tag, attrs = {}, children = []) => ({ tag, attrs, children });
  const textSlot = (text) => ({ default: [text] });
  const example = (title, props = {}, slots = {}, extra = {}) => ({ title, props, slots, ...extra });
  const button = (text) => node('v-button', { text, size: 'm' });
  const sports = ['跑步', '骑行', '徒步'];
  const titles = {
    'v-button': ['Button 按钮', '基础', '按钮支持 primary、secondary 等视觉类型、前后图标和多档尺寸。'],
    'v-icon': ['Icon 图标', '基础', '使用插件图标字体，按名称和尺寸展示图标。'],
    'v-logo': ['Logo 品牌标识', '基础', '加载插件中定义的 Decathlon 标志图片，支持完整标识、符号和 favicon。'],
    'v-typography': ['Typography 排版', '基础', '通过 type、lang 和 size 使用中文、英文标题、正文及辅助文字规范。'],
    'v-link': ['Link 文本链接', '基础', '插槽提供文字，组件负责链接排版和颜色，不负责页面跳转。'],
    'v-badge': ['Badge 角标', '基础', '展示 text 属性提供的内容，color 控制状态配色。'],
    'v-divider': ['Divider 分割线', '基础', '支持横向、纵向分隔以及长度、颜色配置。'],
    'v-tag': ['Tag 标签', '基础', '通过插槽显示文字，支持 surface、line 和选中、禁用状态。'],
    'v-sticker': ['Sticker 贴纸', '基础', '以品牌促销视觉展示插槽内容，支持尺寸和颜色。'],
    'v-input': ['Input 输入框', '表单', '插件内置搜索图标和原生 input；当前公开属性只有 mode、round、iconPerfix、height。'],
    'v-checkbox': ['Checkbox 选择项', '表单', '支持 checkbox、radio、checkAll，结合选择组实现多选、单选和全选。'],
    'v-checkbox-group': ['Checkbox Group 选择组', '表单', '通过 relations 管理选择项，支持初始值、全选和最大选择数量。'],
    'v-switch': ['Switch 开关', '表单', '点击切换布尔值，触发 change 事件；支持禁用和三个尺寸。'],
    'v-quantity-stepper': ['Quantity Stepper 步进器', '表单', '支持输入、增减、最小最大值以及 change、limit 事件。'],
    'v-rating': ['Rating 评分', '表单', '评分档位由 rateList 决定，支持取消评分、结果文本和禁用状态。'],
    'v-rating-display': ['Rating Display 评分展示', '表单', '单个星级图标配合插槽文字展示评分，不接收 rating 或 count 属性。'],
    'v-tabs': ['Tabs 标签页', '导航', '通过 items 和 defaultActiveKey 控制标签，切换触发 onChange。'],
    'v-indexes': ['Indexes 索引', '导航', '竖向索引导航，按触摸位置输出当前索引与序号。'],
    'v-titlebar': ['Titlebar 标题栏', '导航', '组合品牌标识、标题、返回和首页入口；浏览器预览采用模拟设备信息。'],
    'v-backtop': ['Backtop 返回顶部', '导航', '展示返回顶部入口，滚动行为由宿主页面绑定。'],
    'v-design-link': ['Design Link 设计链接', '导航', '支持文本、插槽、前后图标和下划线；导航行为由宿主绑定。'],
    'v-layout': ['Layout 页面布局', '容器', '组合标题栏、滚动区域、底部插槽、刷新和触底事件。'],
    'v-decorator': ['Decorator 页面容器', '容器', 'v-layout 的同实现兼容入口。'],
    'v-grid': ['Grid 栅格', '容器', 'columns 是列宽数组，数字转换为 fr，也可传入固定宽度。'],
    'v-list-item': ['List Item 列表项', '容器', '支持标题、辅助文本与首尾图标，按插件结构展示。'],
    'v-popup': ['Popup 弹出层', '容器', '调用 open、close 控制显示，支持 body、footer 插槽与 confirm、cancel 事件。'],
    'v-overlay': ['Overlay 遮罩层', '容器', '支持 visible 属性和 show、hide、toggle 方法，默认插槽承载内容。'],
    'v-loading': ['Loading 加载', '反馈', 'showLoading 控制加载遮罩，动画直接使用插件 Less。'],
    'v-loading-list': ['Loading List 列表加载', '反馈', '列表加载动画，通过 showLoading 控制显示。'],
    'v-empty': ['Empty 空状态', '反馈', '加载插件定义的空状态插画，展示 text 与 buttonText。'],
    'v-tips': ['Tips 提示', '反馈', '调用 show、hide 显示或隐藏提示，支持方向、箭头和关闭按钮。'],
    'v-toast': ['Toast 轻提示', '反馈', '调用 show({title, icon}) 显示短暂提示；仅公开 zIndex 属性。'],
    'v-notice-bar': ['Notice Bar 通知栏', '反馈', 'main 命名插槽提供内容，支持图标、颜色、最大行数和关闭事件。'],
    'v-coupon': ['Coupon 优惠券', '商业', '展示面额、使用条件、状态角标、说明与操作入口；点击返回 customerData。'],
    'v-price': ['Price 价格', '商业', '使用 price、unit、fixed 格式化价格，支持语义字号和配色。'],
    'v-price-group': ['Price Group 价格组', '商业', '组合优惠价、原价和折扣贴纸。'],
    'v-ui-compare': ['UI Compare 设计对比', '工具', '开发环境中选择设计图片叠加到页面，调整透明度及上下位置，用于校验还原度。'],
    'v-swiper-indicator': ['Swiper Indicator 轮播指示器', '数据展示', '通过 total 与从 1 开始的 current 展示 bar 或 indicator 样式。'],
    'v-scrollbar': ['Scrollbar 滚动指示器', '数据展示', 'v-swiper-indicator 的同实现兼容入口。'],
    'v-time-range-picker': ['Time Range Picker 日期范围', '表单', '调用 open 显示日历弹层，支持过去、未来及日期跨度限制。']
  };
  const samples = {
    'v-button': ['primary', 'secondary', 'tertiary'].map((variant) => example(variant, { variant, text: '按钮', size: 'l' })).concat([example('前置图标', { text: '加入购物车', iconPrefix: 'cart', size: 'm' }), example('禁用', { text: '不可操作', disabled: true })]),
    'v-icon': ['home', 'cart', 'star-fill', 'checkbox-checked', 'chevron-right'].map((name) => example(name, { name, size: 'size24' })),
    'v-logo': ['complete-brand', 'symbol-brand', 'favicon-brand', 'complete-white'].map((type) => example(type, { type, width: '180px' }, {}, { background: type.includes('white') ? '#3643ba' : '#fff' })),
    'v-typography': [
      ...['extral_large', 'large', 'medium', 'small_bold', 'small_medium', 'small_regular'].map((size) => example(`中文标题 / ${size}`, { type: 'title', lang: 'cn', size }, textSlot('探索你的运动'))),
      ...['large_bold', 'large_regular', 'medium_bold', 'medium_medium', 'medium_regular', 'small_bold', 'small_medium', 'small_regular'].map((size) => example(`中文正文 / ${size}`, { type: 'body', lang: 'cn', size }, textSlot('让运动的快乐惠及更多人。'))),
      example('英文标题', { type: 'title', lang: 'en', size: 'large' }, textSlot('READY TO PLAY')),
      example('辅助文字', { type: 'auxiliary', lang: 'cn', size: 'small' }, textSlot('支持到店自提及快递配送'))
    ],
    'v-link': [example('默认', {}, textSlot('查看详情'))],
    'v-badge': ['primary', 'negative'].map((color) => example(color, { text: '12', color })),
    'v-divider': [example('横向', { length: '100%' }), example('纵向', { direction: 'vertical', length: '48px' })],
    'v-tag': [example('surface', {}, textSlot('新品')), example('line', { type: 'line' }, textSlot('骑行')), example('选中', { selected: true }, textSlot('跑步')), example('禁用', { disabled: true }, textSlot('暂不可选'))],
    'v-sticker': [example('促销', {}, textSlot('-20%'))],
    'v-input': [example('Light', { mode: 'Light' }), example('Dark', { mode: 'Dark' })],
    'v-checkbox': [example('复选', { value: 'running' }, textSlot('跑步')), example('选中', { value: 'running', checked: true }, textSlot('跑步')), example('禁用', { disabled: true }, textSlot('跑步')), example('标签样式', { theme: 'surface', checked: true }, textSlot('骑行'))],
    'v-checkbox-group': [example('最多两项', { maxSelected: 2, defaultSelectedValues: ['跑步'] }, { default: sports.map((sport) => node('v-checkbox', { value: sport }, [sport])) }), example('全选', {}, { default: [node('v-checkbox', { type: 'checkAll' }, ['全选']), ...sports.map((sport) => node('v-checkbox', { value: sport }, [sport]))] })],
    'v-switch': ['large', 'normal', 'small'].map((size) => example(size, { size })).concat([example('禁用', { value: true, disabled: true })]),
    'v-quantity-stepper': [example('输入与上下限', { min: 1, max: 8, defaultValue: 2 }), example('不可输入', { canInput: false, defaultValue: 1 }), example('禁用', { disabled: true })],
    'v-rating': [example('可取消', { defaultValue: 3, allowClear: true, showResult: true }), example('中号', { size: 'medium', defaultValue: 4 }), example('禁用', { disabled: true, defaultValue: 3 })],
    'v-rating-display': [example('大号', { size: 'large' }, textSlot('4.8 / 126 条评价')), example('中号', { size: 'medium' }, textSlot('4.8'))],
    'v-tabs': ['underline', 'button-white', 'button-brand'].map((type) => example(type, { type, defaultActiveKey: 'running', items: [{ key: 'running', name: '跑步', badge: 12 }, { key: 'cycling', name: '骑行' }, { key: 'hiking', name: '徒步' }] })),
    'v-indexes': [example('字母索引', { hasTop: true })],
    'v-titlebar': [example('标题', { title: '商品详情', showHome: true }), example('Logo', { type: 'Logo' })],
    'v-backtop': [example('显示', { position: 'absolute', bottom: '24px', right: '16px' })],
    'v-design-link': [example('带图标', { text: '查看尺码指南', suffixIcon: 'chevron-right' }), example('下划线', { text: '查看详情', underline: true })],
    'v-layout': [example('页面容器', { title: '我的订单' }, { default: [node('view', { style: 'padding:32rpx;' }, ['订单列表'])], bottom: [button('继续选购')] }, { height: 600 })],
    'v-grid': [example('三等分', { columns: [1, 1, 1] }, { default: sports.map((sport) => node('view', { style: 'background:#E1E3F5;padding:24rpx;text-align:center;' }, [sport])) }), example('固定与弹性', { columns: ['80px', 1] }, { default: [node('view', {}, ['固定列']), node('view', {}, ['弹性列'])] })],
    'v-list-item': [example('标题与辅助信息', { title: '门店自提', subText: '最快2小时可取', perfixIcon: 'home' })],
    'v-popup': [example('底部弹层', { title: '选择尺码', direction: 'up', positionMode: 'fixed', confirmBtnText: '确定', cancelBtnText: '取消', showCloseBtn: true }, { body: [node('view', { style: 'padding:32rpx' }, ['商品尺码说明'])] }, { method: 'open', height: 520 })],
    'v-overlay': [example('遮罩', { visible: true, positionMode: 'fixed' }, { default: [node('view', { style: 'background:white;padding:32rpx;margin:80rpx;' }, ['遮罩内容'])] })],
    'v-loading': [example('加载中', { showLoading: true })],
    'v-loading-list': [example('加载中', { showLoading: true }), example('加载完成', { showLoading: false })],
    'v-empty': ['order', 'cart', 'coupon', 'general'].map((icon) => example(icon, { icon, text: '暂无相关内容', buttonText: '去逛逛', top: '32px', side: '32rpx' }, {}, { height: 420 })),
    'v-tips': [example('带关闭按钮', { text: '会员可享专属价格', showClose: true }, {}, { method: 'show' })],
    'v-toast': [example('操作成功', {}, {}, { method: 'show', args: [{ title: '已加入购物车', icon: 'success' }] })],
    'v-notice-bar': [example('品牌色', { color: 'brand' }, { main: ['部分门店营业时间有调整'] }), example('警示色', { color: 'warn' }, { main: ['请确认预约时间'] })],
    'v-coupon': [example('待领取', { couponValue: 50, usage: '满199元可用', title: '全场通用券', subTitle: '会员专享', description: '2026.09.11 - 2026.10.11', actionText: '立即领取', customerData: { id: 'coupon-1' } }), example('已领取', { couponValue: 50, usage: '满199元可用', title: '全场通用券', corner: 'claimed', actionText: '去使用', actionType: 'secondery' }), example('已过期', { couponValue: 50, usage: '满199元可用', title: '全场通用券', corner: 'expired', disabled: true })],
    'v-price': ['extralLarge', 'large', 'medium', 'small'].map((size) => example(size, { price: 299.9, unit: '¥', fixed: 2, size })),
    'v-price-group': [example('优惠价格', { discountedPrice: 299, originalPrice: 399, discount: '7.5', size: 'l' })],
    'v-ui-compare': [example('设计图片对齐', {}, {}, { height: 600 })],
    'v-swiper-indicator': [example('进度条', { total: 4, current: 2, type: 'bar' }), example('指示点', { total: 4, current: 2, type: 'indicator' })],
    'v-time-range-picker': [example('不限日期', { title: '选择日期' }, {}, { method: 'open', height: 620 }), example('未来30天跨度', { limitMode: 'future', maxRangeDays: 30 }, {}, { method: 'open', height: 620 })]
  };
  samples['v-decorator'] = samples['v-layout'];
  samples['v-scrollbar'] = samples['v-swiper-indicator'];
  const notes = {
    'v-typography': '当前插件 WXML 的样式类名前多了一个点，导致部分排版样式无法匹配。此 HTML 适配层去掉该点以展示 Less 定义的排版；未修改插件源码。',
    'v-coupon': '源码中的次级按钮值为 secondery。disabled 与 actionDisabled 目前仅控制外观，点击仍会触发事件；预览保留此行为。',
    'v-input': '模板当前固定使用 search 图标与“将会获取焦点”占位文字；未提供 value、placeholder 等公开属性。',
    'v-titlebar': '设备尺寸在浏览器中模拟。安全区、原生胶囊位置需在微信开发者工具验证。',
    'v-layout': '浏览器模拟滚动节点。微信下拉刷新、页面导航及安全区需在微信开发者工具验证。',
    'v-ui-compare': '浏览器使用本地文件选择代替 wx.chooseImage。显示条件在预览环境设为 dev。'
  };
  window.VITAMIN_CATALOGUE = Object.entries(titles).map(([name, [title, group, description]]) => ({ name, title, group, description, samples: samples[name], note: notes[name] || '', props: window.VITAMIN_SOURCE.definitions[window.VITAMIN_SOURCE.publicComponents[name]].props }));
})();