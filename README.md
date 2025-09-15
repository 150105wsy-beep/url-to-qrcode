# 🔗 URL转二维码工具

一个简单易用的网页工具，可以将任何URL快速转换为二维码，方便分享和访问。

## ✨ 功能特点

- 🚀 **快速生成** - 输入URL即可快速生成二维码
- 📱 **响应式设计** - 完美适配手机、平板和桌面设备
- 💾 **下载功能** - 支持将二维码保存为PNG图片
- 📋 **复制功能** - 一键复制原始URL到剪贴板
- ✅ **智能验证** - 自动验证URL格式是否正确
- 🎨 **现代界面** - 美观的渐变设计和流畅动画

## 🚀 快速开始

### 方法一：直接使用
1. 下载所有文件到本地文件夹
2. 双击打开 `index.html` 文件
3. 在浏览器中开始使用

### 方法二：本地服务器（推荐）
```bash
# 使用Python启动本地服务器
python -m http.server 8000

# 或使用Node.js
npx http-server

# 然后在浏览器中访问 http://localhost:8000
```

## 📖 使用说明

### 基本使用
1. **输入URL** - 在输入框中输入要转换的URL地址
   - 现在支持“省略协议自动补全”：如果未输入 `http://` 或 `https://`，系统会自动补全为 `https://`
   - 示例输入均可正常识别：
     - `https://www.example.com`
     - `www.example.com` → 自动变为 `https://www.example.com`
     - `example.com/path?a=1` → 自动变为 `https://example.com/path?a=1`
   
2. **生成二维码** - 点击"生成二维码"按钮或按回车键
   - 系统会自动验证URL格式
   - 生成过程会有加载动画提示
   
3. **查看结果** - 二维码会显示在下方
   - 显示原始URL地址
   - 提供下载和复制功能

### 高级功能
- **下载二维码** - 点击"下载二维码"按钮保存图片
  - 文件名格式：`qrcode-域名.png`
  - 图片尺寸：300x300像素
  
- **复制链接** - 点击"复制链接"按钮复制原始URL
  - 支持现代浏览器的剪贴板API
  - 自动降级到传统复制方法

### 键盘快捷键
- `Enter` - 生成二维码
- `Ctrl/Cmd + Enter` - 快速生成二维码

## 🛠️ 技术栈

- **HTML5** - 语义化结构和现代标签
- **CSS3** - Flexbox布局、渐变背景、动画效果
- **JavaScript ES6+** - 原生JavaScript，无框架依赖
- **QRCode.js** - 可靠的二维码生成库

## 📁 文件结构

```
VibeCoding/
├── index.html          # 主页面文件
├── style.css           # 样式文件
├── script.js           # 功能脚本
└── README.md           # 说明文档
```

## 🔧 自定义配置

### 修改二维码样式
在 `script.js` 文件中找到二维码生成配置：

```javascript
await QRCode.toCanvas(qrcodeCanvas, url, {
    width: 300,                    // 二维码尺寸
    margin: 2,                     // 边距
    color: {
        dark: '#000000',          // 前景色
        light: '#FFFFFF'          // 背景色
    },
    errorCorrectionLevel: 'M'      // 纠错级别 (L/M/Q/H)
});
```

### 修改界面主题
在 `style.css` 文件中修改颜色变量：

```css
/* 主背景渐变 */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* 按钮颜色 */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

## 🌐 浏览器兼容性

| 浏览器 | 版本要求 | 支持状态 |
|--------|----------|----------|
| Chrome | 60+ | ✅ 完全支持 |
| Firefox | 55+ | ✅ 完全支持 |
| Safari | 12+ | ✅ 完全支持 |
| Edge | 79+ | ✅ 完全支持 |
| IE | 11+ | ⚠️ 部分支持 |

## 📱 移动端支持

- 完全响应式设计
- 触摸友好的界面
- 支持移动端下载和复制功能
- 优化的移动端布局

## 🔒 隐私说明

- 所有处理都在本地浏览器中完成
- 不会向任何服务器发送数据
- 不会收集或存储用户信息
- 完全离线可用

## 🐛 常见问题

### Q: 为什么生成的二维码无法扫描？
A: 请确保：
- URL格式正确（以http://或https://开头）
- URL可以正常访问
- 二维码图片清晰完整

### Q: 下载功能不工作怎么办？
A: 可能的原因：
- 浏览器阻止了下载
- 检查浏览器下载设置
- 尝试使用现代浏览器

### Q: 复制功能不工作怎么办？
A: 系统会自动使用降级方案，如果仍然失败：
- 手动选择URL文本复制
- 检查浏览器权限设置

### Q: 可以生成其他内容的二维码吗？
A: 当前版本专门针对URL优化，如需生成其他内容：
- 可以修改JavaScript代码
- 支持文本、邮箱、电话等格式

## 🚀 未来计划

- [ ] 支持批量生成多个URL的二维码
- [ ] 添加二维码样式自定义选项
- [ ] 支持更多内容类型（文本、邮箱、电话等）
- [ ] 添加二维码扫描功能
- [ ] 支持二维码历史记录
- [ ] 添加更多导出格式（SVG、PDF等）

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

1. Fork 本项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 📞 联系方式

如有问题或建议，请通过以下方式联系：

- 提交 [Issue](https://github.com/yourusername/url-to-qrcode/issues)
- 发送邮件至：your-email@example.com

---

⭐ 如果这个项目对你有帮助，请给它一个星标！

