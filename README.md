# Planar Collision — Three Scene Concept Review

这是图片第一点“平面内碰撞前后位移 / 转动速度 / 方向”的三个场景设计预览。

## 场景

1. 偏心块—圆盘碰撞：检验偏心法向冲量产生的平移与角速度。
2. 预旋转长方体—墙碰撞：检验碰撞前自转、恢复系数与切向摩擦冲量。
3. 滑块—铰链门碰撞：检验偏心受力对铰链结构的角冲量与后续转动。

每个场景均展示 True、Counterfactual、Binary mask 与 Mask overlay 四个真实 MP4。

严格二值的 `--mask.mp4` 使用 lossless RGB H.264 保存，供数据审计；HTML 使用其
`yuv420p` 浏览器兼容副本 `--mask-preview.mp4`，避免部分浏览器把 RGB H.264 错误
显示为绿色背景和粉色目标。

视频使用 Three.js 建立三维几何体、透视相机、灯光、地面和阴影，再由无头 Chrome
逐帧离线渲染并用 FFmpeg 编码为 12 个 512×512、24 fps、120 帧 H.264 MP4。
轨迹由确定性刚体冲量原型计算；它用于快速三维场景评审，不替代 Genesis 正式验收。

## 查看

直接用浏览器打开 `index.html`。页面不需要联网。

这是带实际 MP4 的场景和标注逻辑评审页，不是正式训练数据。正式交付仍需由 Genesis 或
Blender/Bullet 生成 512×512、24 fps、120 帧 MP4，并验证干预前逐像素一致、碰撞
能量/动量约束、mask 二值性及遮挡正确性。
