# V0.2.2 四场景融合回退

2026-12-05 已发布 V0.2.2；首页与其他工具不变。实际备份 SHA256 和回退步骤见 [正式发布记录](production-v022-20261205.md)。以下为原发布顺序与回退原则。

1. 发布前从公网GET备份真实 `tools/scenario-workbench.html` 字节、SHA256及Content-Type/Cache-Control/ETag/Last-Modified，保存到私有运维材料。不可用Git版本冒充生产备份。
2. 先上传新 `dist/scenario/v0.2.2/` 清单内全部对象并核验哈希/MIME，然后才允许更新工具HTML，HTML为 `text/html; charset=utf-8` 和 `no-cache`。不上传源码、tests、参考项目或用户草稿。
3. 若任一场景缺效果、串场、草稿/A损失、导出失败或数值门控变化，停止发布。用第1步的真实备份恢复工具HTML及原元数据，再GET核对恢复哈希并检查仍引用V0.2.1。
4. 旧v0.1.x/v0.2.0/v0.2.1资源全部保留，新v0.2.2资源不删除，留作排查。用户本地草稿与原始备份不修改、不清空。

线上验收必须独立记录，源分支合并不等于OSS发布成功。DNS、SSL、VIP及桶权限不在本次范围。
