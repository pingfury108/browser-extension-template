# 贡献指南

感谢您对浏览器扩展模板项目的关注！以下是贡献指南：

## 🐛 报告问题

1. 检查是否已有相关issue
2. 使用正确的模板
3. 提供详细的复现步骤
4. 包含环境信息（操作系统、浏览器版本等）

## 💡 功能请求

1. 先开启discussion
2. 描述使用场景
3. 说明预期效果
4. 提供设计建议（如果有）

## 🔧 代码贡献

### 开发环境设置

```bash
# 克隆仓库
git clone https://github.com/yourusername/browser-extension-template.git
cd browser-extension-template

# 创建测试项目
node create-extension.js test-extension "Test Extension"

# 进入测试项目
cd test-extension
pnpm install
pnpm dev
```

### 贡献流程

1. **Fork仓库**
   ```bash
   # 在GitHub上fork仓库
   git clone https://github.com/yourusername/browser-extension-template.git
   ```

2. **创建功能分支**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **进行开发**
   - 修改模板文件
   - 在`template/`目录下添加新功能
   - 确保向后兼容性
   - 更新文档

4. **测试您的更改**
   ```bash
   # 创建测试项目验证功能
   node create-extension.js test-project
   cd test-project
   pnpm install
   pnpm dev
   ```

5. **提交更改**
   ```bash
   git add .
   git commit -m "feat: add new feature description"
   ```

6. **推送分支**
   ```bash
   git push origin feature/your-feature-name
   ```

7. **创建Pull Request**
   - 提供清晰的PR描述
   - 解释更改的目的
   - 包含测试步骤
   - 确保CI通过

## 📋 模板文件指南

### 文件结构

```
template/
├── manifest.json          # 扩展清单（使用模板变量）
├── package.json           # 项目配置（使用模板变量）
├── background.js           # 后台服务
├── content.js              # 内容脚本
├── sidebar/               # 侧边栏应用
├── options/               # 选项页面
├── css/                   # 样式文件
└── public/                # 静态资源
```

### 模板变量

在模板文件中使用以下变量：
- `{{PROJECT_NAME}}` - 项目名称
- `{{PROJECT_DESCRIPTION}}` - 项目描述
- `{{AUTHOR}}` - 作者名称

### 编码标准

- 使用ES6+语法
- 遵循React最佳实践
- 使用Tailwind CSS进行样式开发
- 保持代码简洁和可读性

### 样式指南

- 使用Tailwind CSS类名
- 遵循DaisyUI组件约定
- 确保响应式设计
- 支持浅色和深色主题

## 📖 文档贡献

- 更新README.md
- 添加使用示例
- 改进API文档
- 提供代码注释

## 🧪 测试

在提交PR之前，请确保：

1. **模板语法正确**
   - 模板变量使用正确
   - JSON文件格式有效
   - JSX语法正确

2. **功能完整**
   - 所有组件正常工作
   - 样式在不同主题下正常
   - 构建过程无错误

3. **兼容性检查**
   - Chrome和Firefox都支持
   - 不同操作系统下正常工作
   - 不同屏幕尺寸适配良好

## 🤝 代码审查

### 审查清单

- [ ] 代码符合项目风格
- [ ] 模板变量使用正确
- [ ] 添加了适当的测试
- [ ] 文档已更新
- [ ] CI/CD测试通过
- [ ] 向后兼容性得到保证

### 审查流程

1. **自动检查**：GitHub Actions会自动运行测试
2. **人工审查**：维护者会检查代码质量
3. **合并**：所有检查通过后合并到主分支

## 📞 获取帮助

- **GitHub Issues**：报告bug或功能请求
- **GitHub Discussions**：一般讨论和问题
- **Email**：重要事项通过邮件联系

## 📄 开发环境

- Node.js 18+
- pnpm 8+
- Chrome 120+
- Firefox 121+

感谢您的贡献！🎉