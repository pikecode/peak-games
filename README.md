# 灵活脑学校 - 益智游戏小程序

基于 UniApp + Vue3 开发的益智训练游戏小程序，灵感来自任天堂的《灵活脑学校》。

## 功能特性

- 🧠 **多种训练类型**：记忆力、计算力、识别力、分析力、直觉力
- 🎮 **丰富的小游戏**：卡片记忆、速算挑战、找不同、图形匹配等
- 📊 **完整的计分系统**：基础分、时间加成、连击加成
- 🏆 **成绩记录**：本地保存历史成绩，支持最高分记录
- 🎨 **精美界面**：流畅动画，友好交互

## 项目结构

```
peak-games/
├── pages/                  # 页面
│   ├── home/              # 首页
│   ├── select/            # 游戏选择
│   ├── game/              # 游戏主页面
│   └── result/            # 结果页
├── components/            # 组件
│   ├── games/             # 游戏组件
│   │   ├── memory/        # 记忆类游戏
│   │   ├── calculate/     # 计算类游戏
│   │   └── identify/      # 识别类游戏
│   └── common/            # 通用组件
├── stores/                # Pinia 状态管理
├── utils/                 # 工具函数
│   ├── timer.js           # 计时器
│   ├── score.js           # 计分系统
│   └── audio.js           # 音效管理
├── static/                # 静态资源
│   ├── images/
│   └── audio/
├── App.vue                # 应用入口
├── main.js                # 主入口
├── pages.json             # 页面配置
├── manifest.json          # 应用配置
└── uni.scss               # 全局样式变量
```

## 安装运行

```bash
# 安装依赖
npm install

# 开发模式 - 微信小程序
npm run dev:mp-weixin

# 构建 - 微信小程序
npm run build:mp-weixin
```

## 游戏列表

### 记忆力训练
- **卡片记忆**：翻开卡片，找到相同的配对
- **顺序记忆**：按顺序记住闪现的数字
- **图案记忆**：记住并还原图案

### 计算力训练
- **速算挑战**：快速完成加减乘除运算
- **大小比较**：比较两边算式的大小
- **填空计算**：填入正确的数字

### 识别力训练
- **找不同**：找出不同的那一个
- **数量统计**：快速数出指定物品数量
- **图形匹配**：找出相同的图形

## 技术栈

- **框架**：UniApp + Vue 3
- **状态管理**：Pinia
- **构建工具**：Vite
- **样式**：SCSS

## 添加音效

在 `static/audio/` 目录下添加以下音效文件：

- `correct.mp3` - 答对音效
- `wrong.mp3` - 答错音效
- `click.mp3` - 点击音效
- `complete.mp3` - 完成音效
- `countdown.mp3` - 倒计时音效
- `start.mp3` - 开始音效

## 发布到小程序

1. 在 `manifest.json` 中填入小程序 AppID
2. 运行 `npm run build:mp-weixin`
3. 用微信开发者工具打开 `dist/build/mp-weixin` 目录
4. 上传并提交审核

## License

MIT
