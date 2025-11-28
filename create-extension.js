import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function createExtension() {
  const projectName = process.argv[2];
  const description = process.argv[3] || 'A browser extension';
  const author = process.argv[4] || 'Developer';

  if (!projectName) {
    console.error('❌ 请提供项目名称');
    console.log('用法: node create-extension.js <项目名称> [描述] [作者]');
    process.exit(1);
  }

  console.log(`🚀 创建扩展项目: ${projectName}`);
  const projectPath = path.join(process.cwd(), projectName);
  await fs.mkdir(projectPath, { recursive: true });

  // 创建目录结构
  const dirs = ['css', 'sidebar/components', 'options', 'public'];
  for (const dir of dirs) {
    await fs.mkdir(path.join(projectPath, dir), { recursive: true });
  }

  // 复制并配置模板文件
  const templateDir = path.join(__dirname, 'template');

  // 配置变量
  const replacements = {
    '{{PROJECT_NAME}}': projectName,
    '{{PROJECT_DESCRIPTION}}': description,
    '{{AUTHOR}}': author
  };

  // 处理每个文件
  const files = [
    'manifest.json',
    'package.json',
    'background.js',
    'content.js',
    'sidebar/index.html',
    'sidebar/sidebar.jsx',
    'options/index.html',
    'options/options.jsx',
    'tailwind.config.js',
    'postcss.config.js',
    'css/main.css',
    'extension.js.config.js'
  ];

  for (const file of files) {
    const srcPath = path.join(templateDir, file);
    const dstPath = path.join(projectPath, file);

    try {
      let content = await fs.readFile(srcPath, 'utf8');

      // 替换模板变量 - 使用全局替换避免JSX语法问题
      for (const [placeholder, value] of Object.entries(replacements)) {
        const regex = new RegExp(placeholder.replace(/[{}]/g, '\\$&'), 'g');
        content = content.replace(regex, value);
      }

      // 特殊处理JSX文件中的花括号
      if (file.endsWith('.jsx')) {
        // 确保JSX中的花括号不被错误替换
        // 只替换双花括号包围的变量
        const jsxRegex = /{{([^}]+)}}/g;
        content = content.replace(jsxRegex, (match, varName) => {
          return replacements[`{{${varName}}}`] || match;
        });
      }

      await fs.writeFile(dstPath, content);
    } catch (error) {
      console.warn(`⚠️ 文件不存在: ${file}`);
    }
  }

  // 复制图标文件到根目录（构建后Extension.js会将public文件复制到根目录）
  const iconSrc = path.join(templateDir, 'public/icon.svg');
  const iconDstRoot = path.join(projectPath, 'icon.svg');
  const iconDstPublic = path.join(projectPath, 'public/icon.svg');

  try {
    const iconContent = await fs.readFile(iconSrc, 'utf8');
    await fs.writeFile(iconDstRoot, iconContent);
    await fs.writeFile(iconDstPublic, iconContent);
  } catch (error) {
    console.warn('⚠️ 图标文件复制失败，使用默认图标');
    const iconSvg = `<svg width="128" height="128" xmlns="http://www.w3.org/2000/svg">
    <rect width="128" height="128" fill="#3b82f6"/>
    <text x="64" y="70" font-family="Arial" font-size="48" fill="white" text-anchor="middle" font-weight="bold">${projectName.substring(0, 3).toUpperCase()}</text>
  </svg>`;
    await fs.writeFile(iconDstRoot, iconSvg);
    await fs.writeFile(iconDstPublic, iconSvg);
  }

  // 创建 README
  const readme = `# ${projectName}

${description}

## 快速开始

\`\`\`bash
cd ${projectName}
pnpm install
pnpm dev
\`\`\`

## 功能

- ✅ 侧边栏面板
- ✅ 选项页面
- ✅ 内容脚本
- ✅ 右键菜单
- ✅ Chrome 和 Firefox 支持

## 开发

修改 \`sidebar/sidebar.jsx\` 添加新的Tab组件
修改 \`content.js\` 添加页面功能
修改 \`background.js\` 添加后台逻辑

## 部署

Chrome: 加载 \`dist/chrome/\` 目录
Firefox: 加载 \`dist/firefox/\` 目录

## 作者

${author}
`;

  await fs.writeFile(path.join(projectPath, 'README.md'), readme);

  console.log(`✅ 项目创建完成！`);
  console.log(`📁 位置: ${projectPath}`);
  console.log(`\n🎯 下一步:`);
  console.log(`  cd ${projectName}`);
  console.log(`  pnpm install`);
  console.log(`  pnpm dev`);
}

createExtension().catch(console.error);