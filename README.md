# RovyPet 独立站 · 交付说明与落地指南

> 版本：2026-12-25（成品美化版 · 可直接上传 GitHub）  
> 域名：rovypet.com（阿里云注册）  
> 托管：Cloudflare Pages（免费 + 全球 CDN + 自动 HTTPS）  
> 后台：Decap CMS（免费，浏览器填表改内容）  
> 口吻：全站统一 **Our Factory / 我们自己的工厂**

---

## 一、这次做了什么

把 `D:/Rovy/Rovypet/可用素材` 里的真实产品、车间和认证物料，结合欧美宠物包装行业背调，做成了一套**可直接部署的完整英文 B2B 官网**：

- **7 个页面**：首页 + Our Factory 工厂页 + 5 个产品独立页
- **40 张二次美化图片**：全部来自你的真实素材，已统一调色 / 提亮 / 背景净化 / 影棚卡片构图 / 柔和投影 / 压缩优化，语义化命名，无一张外网占位图
- **透明底认证徽章**：`cert-marks.png` 及 3 枚独立徽章 PNG，保留原版透明通道，可直接放在任意深浅背景上，无白块无黑块
- **认证信息公开展示**：徽章 + 证书编号 + 标准 + 有效期；PDF 原件**不公开下载**，买家索证时私下发送
- **全站 Our Factory 口吻**：从原料、印刷、制袋、质检到包装，均以第一人称工厂身份表述
- **唯一联系方式**：Kevin — <kevin@rovypet.com>（全站联系区、表单、悬浮按钮、页脚统一指向此邮箱）
- **SEO 基础设施**：每页独立标题/描述/规范链接/结构化数据 + sitemap.xml + robots.txt

---

## 二、网站页面结构

| 页面      | 文件                                         | 核心内容                                             |
| ------- | ------------------------------------------ | ------------------------------------------------ |
| 首页      | `index.html`                               | Hero、认证徽章条、5 大产品线、Our Factory 预览、OEM 定制、质检、认证、联系 |
| 工厂页     | `factory.html`                             | 8 张真实车间图、5 步生产流程、5 项质检、5 项认证信息表                  |
| 可降解便便袋  | `products/biodegradable-poop-bags.html`    | OK compost HOME + DIN 认证、规格、定制、FAQ               |
| 分配器   | `products/bag-dispenser.html`              | 实心顶胶囊造型、8 色、挂绳、可视窗、套装                            |
| EPI 便便袋 | `products/epi-poop-bags.html`              | EPI 添加剂经济型定制，面向全球客户，不设市场限制                       |
| PE 便便袋  | `products/pe-poop-bags.html`               | 常规 HDPE/LDPE 定制，主打性价比                            |
| 抽绳猫砂袋   | `products/drawstring-cat-litter-bags.html` | 加固抽绳、防漏、尺寸定制                                     |

---

## 三、素材来源对照

| 网站素材                                                                                          | 来源（D:/Rovy/Rovypet/可用素材）                   | 用途                        |
| --------------------------------------------------------------------------------------------- | ------------------------------------------ | ------------------------- |
| `assets/images/hero-main.jpg` 等 3 张                                                           | 杂项 / `poopbags (1)(2).jpg`、`samples-1.png` | 首页 Hero                   |
| `assets/images/bag-compostable-*.jpg` 7 张                                                     | 杂项 / `poopbags (1)~(8)`                    | 可降解袋实拍、彩盒套装               |
| `assets/images/dispenser-*.jpg` 9 张                                                           | 分配器 / 8 色胶囊、爪印出袋口、手持实拍                     | 分配器产品页与首页                 |
| `assets/images/bag-epi-colorrolls.jpg`、`bag-pe-*.jpg`                                         | 照片 / `4.jpg`、`3.jpg`、`1.jpg`、`2.jpg`       | EPI / PE 产品线              |
| `assets/images/cat-litter-*.jpg` 2 张                                                          | 照片 / `5.jpg`、`10.jpg`                      | 抽绳猫砂袋                     |
| `assets/images/bag-custom-blue-box.jpg` 等                                                     | 杂项 / `poopbags (7).png`、20250609 系列        | 彩盒与定制包装展示                 |
| `assets/images/factory-*.jpg` 10 张                                                            | 杂项 / `微信图片_20260715144718~26`、工厂照片         | 印刷卷膜、车间、制袋机、包装区、厂房外景      |
| `assets/images/cert-marks.png` + `cert-home.png` / `cert-industrial.png` / `cert-en13432.png` | `认证/认证标志.png`                              | 透明底三联徽章与 3 枚独立徽章，保留原始透明通道 |
| 认证 PDF 5 份                                                                                    | 已移出网站目录，备份在本地 `rovypet-certs-private/`     | 不公开提供下载，仅买家索证时私下发送        |



---

## 四、认证清单（已核实原件）

| 认证                                    | 编号           | 标准 / 范围                                      | 有效期至       |
| ------------------------------------- | ------------ | -------------------------------------------- | ---------- |
| TÜV Austria **OK compost HOME**       | TA8022508837 | 家庭堆肥袋（biodegradable refuse bags），彩色印刷，≤55 µm | 2030-02-11 |
| DIN CERTCO **HOME COMPOSTABLE**       | 7P1716       | 购物袋，DIN EN 13432 + ASTM D6400，≤61 µm         | 2028-02-29 |
| DIN CERTCO **HOME COMPOSTABLE**       | 7P1717       | 垃圾袋，DIN EN 13432 + ASTM D6400，≤61 µm         | 2028-02-29 |
| DIN CERTCO **DIN-Geprüft Industrial** | 9G0514       | 工业堆肥购物袋，DIN EN 13432 + AS 4736，≤61 µm        | 2028-02-29 |
| DIN CERTCO **DIN-Geprüft Industrial** | 9G0515       | 工业堆肥垃圾袋，DIN EN 13432 + AS 4736，≤61 µm        | 2028-02-29 |

**有效期仅留在本表供你内部跟进，网站前台已按你的要求不展示 Valid Until / 有效期。**

**重要说明**：以上证书持证主体为 **Anhui Miuhi Biotechnology Co., Ltd.**（生产实体）。网站已如实标注，买家可核验原件。若你与该主体无关联，请把网站中 "our manufacturing entity, Anhui Miuhi Biotechnology Co., Ltd." 改为 "our certified production partner, Anhui Miuhi Biotechnology Co., Ltd."，避免证书主体不一致的风险。

**合规提醒**：  
0\. **EPI 属于 oxo-degradable**：按你的要求，网站已取消"仅非欧盟市场"等市场限制表述，且欧洲也有客户采购该材质。欧盟 SUP 指令 (EU) 2019/904 对 oxo-degradable 塑料有投放限制，接欧洲订单时建议按客户所在国要求确认合规口径；主推环保卖点时仍建议优先推荐可堆肥袋。  
2\. 认证覆盖厚度上限为 55 µm（OK compost HOME）/ 61 µm（DIN CERTCO），实际规格不要超出该范围宣称认证。  
3\. 工厂实拍中有少量中文标牌（如"包装区"），已在页面中尽量避开；如需更干净，可替换为无中文标识的角度。

---

## 五、上线前需要你确认的 3 件事

1. **认证主体关系**：确认 Anhui Miuhi Biotechnology Co., Ltd. 与你的关系（见第四节说明）。
2. **真实规格与 MOQ**：页面中的尺寸（9×13 in）、厚度（15–20 µm）、每卷袋数（15/20/30）为欧美行业通用规格示例，请按工厂实际参数校准。
3. **分配器款式**：网站按你既有文案描述为"实心顶胶囊造型 + 挂绳 + 可视窗 + 8 色"，与素材一致；如主推款有变化请告知。

> 公司英文名已按确认统一为 **Rovy Pet Products**（页脚版权、结构化数据、OG 标题）；页眉品牌保持 `RovyPet`。如需再改，改 `content/site.json` 的 `footerCompany` 即可。

---

## 六、零基础上线 6 步

> **直接可用说明**：`index.html`、`factory.html`、`products/`、`assets/`、`content/`、`css/`、`js/`、`sitemap.xml`、`robots.txt` 全部为最终成品，文案与图片均已定稿，原样拖进 GitHub 仓库即可上线。只有可选的可视化后台 `admin/config.yml` 需要填写你自己的 2 个 GitHub 账号参数（第 5 步）。

### 第 1 步：注册 GitHub（免费）

打开 https://github.com/signup ，用邮箱注册并验证；注册后登录 https://github.com/ ，确认右上角显示的是**头像**（而不是 Sign up / Log in）。

### 第 2 步：上传网站文件

1. **新建仓库**：登录后直接打开 https://github.com/new ，或点右上角 **「+」→ New repository**（中文界面：右上角「+」→「新建仓库」；也可点头像 → Your repositories → 右上角 **New** 按钮）。
   - Repository name（仓库名称）填 `rovypet-site`
   - 选 **Public**（公开）
   - 勾选 **Add a README file**（添加 README 文件）
   - 点 **Create repository**（创建仓库）
2. 创建完成后，在仓库页面点 **uploading an existing file**（或 **Add file → Upload files**；中文界面：「添加文件」→「上传文件」），把 `soho-site` 文件夹里的**全部文件和子文件夹**（不是 `soho-site` 这个文件夹本身）一次性拖进网页，点 **Commit changes**（提交更改）。

> 提示：如果觉得英文界面难找，可点右上角头像 → **Settings → Appearance → Language** 切换为「简体中文」，菜单名称会对应变成「新建仓库 / 上传文件 / 提交更改」。

### 第 3 步：Cloudflare Pages 部署（免费）

1. 注册并登录 <https://dash.cloudflare.com>
2. 左侧 **Workers & Pages → Create → Pages → Connect to Git**，授权 GitHub，选 `rovypet-site`。
3. Build settings：**Framework preset = None**，**Build command 留空**，**Build output directory = `/`**，点 Save and Deploy。
4. 约 1 分钟后会得到一个 `xxx.pages.dev` 的临时网址，打开检查是否正常。

### 第 4 步：绑定 rovypet.com 并迁移 DNS（关键，决定海外访问速度）

1. 在 Cloudflare Pages 项目里点 **Custom domains → Set up a custom domain**，输入 `rovypet.com`，按提示添加 DNS 记录。
2. Cloudflare 会提示把域名的 Nameserver 改到 Cloudflare。登录**阿里云 → 域名控制台 → rovypet.com → 修改 DNS 服务器**，替换为 Cloudflare 给的两个 Nameserver（如 `xxx.ns.cloudflare.com`）。
3. 保存后等待 10 分钟～数小时生效。生效后全球欧美客户就近从 Cloudflare 节点加载，且自动 HTTPS 免费签发。

> 注意：迁移 Nameserver 后，阿里云里原有的解析记录会自动导入 Cloudflare，如有企业邮箱 MX 记录请核对是否保留。

### 第 5 步：配置可视化后台（Decap CMS）

1. 在 GitHub 仓库 **Settings → Developer settings → OAuth Apps → New OAuth App**：
   - Application name：`RovyPet CMS`
   - Homepage URL：`https://rovypet.com`
   - Authorization callback URL：`https://rovypet.com/admin/`
   - 生成后记下 **Client ID** 和 **Client Secret**。
2. 用 Cloudflare Pages 的 **Settings → Environment variables** 添加 `GITHUB_OAUTH_CLIENT_ID` 和 `GITHUB_OAUTH_CLIENT_SECRET`；或按 Cloudflare 官方 Decap CMS 教程配置 OAuth 端点。
3. 打开 `admin/config.yml`，把 2 处账号参数替换（**仅后台需要，网站本身无需任何修改**）：
   - `YOUR_GITHUB_USERNAME/YOUR_REPO_NAME`
   - `YOUR_OAUTH_CLIENT_ID`
4. 访问 `https://rovypet.com/admin/`，用 GitHub 账号登录即可填表改内容。

### 第 6 步：提交 Google 收录（免费 SEO 起点）

1. 打开 https://search.google.com/search-console ，添加资源选「域名」，输入 `rovypet.com`，按提示在 Cloudflare DNS 添加 TXT 验证记录。
2. 提交站点地图：`https://rovypet.com/sitemap.xml`。
3. 保持内容更新，通常 2～6 个月开始获得自然搜索流量。

---

## 七、日常怎么改产品和文字

- 打开 `https://rovypet.com/admin/` → GitHub 登录
- **Site Settings**：改公司名、首页标题、Kevin 联系邮箱
- **Product Cards (Homepage)**：改首页产品卡片名称、简介、图片
- **Product Details**：改每个产品的规格表、定制选项、FAQ
- 点 **Publish**，约 1 分钟后自动更新到线上，不需要碰代码

---

## 八、成本

| 项目                                   | 费用            |
| ------------------------------------ | ------------- |
| Cloudflare Pages 托管 + 全球 CDN + HTTPS | ¥0            |
| Decap CMS 后台                         | ¥0            |
| GitHub 仓库                            | ¥0            |
| 域名续费（阿里云）                            | 约 ¥50–100 / 年 |

**总计：每年仅域名续费，其余全部免费。**
