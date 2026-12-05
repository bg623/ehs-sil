# 场景卡片常显 · 2026-12-05

范围：将 preset-gallery 的折叠 details 改为带标题的 section，保留原 ID、按钮和确认流程。新增 `css/scenario-gallery-20261205.css`，仅作用于此区域，不修改已发布的 `dist/scenario/v0.2.2/`、JS、物料数据或工程审核状态。应用版本仍为 V0.2.2，这是一项独立 UI 修订，不冒充新的计算模型版本。

本地检查：299 项 Node 测试、目录/链接及敏感信息扫描；实际 Chrome 桌面和 360/390 CSS 像素视口；卡片初始常显、直接进入 D01 确认、取消保留当前草稿。视口模拟不是实体手机测试。浏览器回归辅助函数也改为直接检查 gallery 可见，不再替用户展开。

发布目标仅为新增 CSS 和 `tools/scenario-workbench.html`，先 CSS 后 HTML。独立清单、真实公网备份、发布收据保存在 continuity 工作区 `outputs/scenario-gallery-20261205/`，不整体上传此目录。

本轮修改前实际 HTML SHA256 为 `4fa139308a19723e34d17bad96af31a4609086b5b14b8772ce27e3a3f4ed907d`。回退时仅恢复该真实备份 HTML，保持 `text/html; charset=utf-8` / `no-cache`；新增 CSS 可保留但不再引用，不删除旧运行资源。该回退会恢复场景区折叠，不回退此前四场景融合。

不涉及首页、DNS、证书、桶权限、Worker、会员数据或用户项目上传。上线完成与否必须以本轮公网哈希和实际页面为证，GitHub 提交本身不代表部署。
