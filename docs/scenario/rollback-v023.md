# V0.2.3 视觉升级候选：发布与回退

基准为 2026-12-13 核实的 GitHub 主线 `4a9b3785118ec42ea27daf9f1ac9a962483f6ab4` 和独立从公网备份的 V0.2.2 工作台（含常显演示卡片）。备份 HTML 的 SHA256 是 `ef30515a1dbf246d765454d76e80dd357de4efa351647224819029d00fb53ff3`。这是本轮回退目标，不是更早的折叠页面。

1. 私有目录中保留从正式域名 GET 的 `scenario-workbench.html` 和 `headers.txt`。从已提交且干净的仓库运行 `node scripts/package-scenario-release.mjs --rollback-dir <私有备份目录> --out <全新候选目录>`。打包仅核对和复制文件，不执行生产写入。对照清单确认共享依赖仍可用、旧版运行对象未动、新版路径未占用。再次 GET 正式页，哈希或元数据不符时暂停并重新核实。
2. 按授权只发布 `public/` 内清单所列对象。阶段 1 为 `dist/scenario/v0.2.3/` 的新对象，逐项验证公网 SHA256、MIME 和一年不可变缓存。全部验证成功后，阶段 2 仅替换 `tools/scenario-workbench.html`，保持 `text/html; charset=utf-8` 和 `no-cache`。检查版本、常显卡片和五类场景，独立记录真实验收结果。
3. 若主效果缺失、明显穿模、串场、导出错误、草稿或 A/B 损失、能力门控退化或依赖不可用，停止切换。若已切换，仅把步骤 1 中备份的真实 HTML 恢复至原路径并复原 Content-Type、Cache-Control。重新 GET 确认 SHA256 匹配、HTML 引用 V0.2.2、卡片常显、旧版运行对象及场景加载正常。ETag 和 Last-Modified 用于审计，不手工伪造。
4. 所有版本化资源留在原处，不删除、不覆盖。备份、截图、测试记录、源文件、用户草稿不上传。不得改动 DNS、桶权限、证书或会员服务。源码合并及打包都不证明已上线。
