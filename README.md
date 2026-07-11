<div align="center">

# PULSE//LANE

### 一款横屏 3D 四轨 Web 音游

<p>
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/Three.js-3D-000000?logo=threedotjs&logoColor=white" alt="Three.js" />
  <img src="https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Keys-A%20S%20K%20L-35D7F3" alt="A S K L" />
</p>

<p>在充满霓虹与城市雾气的四轨高速轨道上，击中每一个节拍。</p>

</div>

<br />

## 特性

| | |
|:--|:--|
| **透视 3D 轨道** | 近宽远窄的四轨高速公路，半透明路面映出身后的赛博城市。 |
| **键盘游玩** | 四个轨道依次对应 `A`、`S`、`K`、`L`。 |
| **Tap 与 Hold** | 点击音符穿过判定线后继续滑出屏幕；长按需要持续到尾部通过判定线。 |
| **实时反馈** | 分数、连击、进度、Perfect / Great / Miss 反馈实时更新。 |
| **完整流程** | 关卡卡片、3 秒倒计时、暂停菜单、结束转场与评级结算。 |
| **自定义谱面** | 上传 JSON 谱面，加载自己的封面、音乐与音符序列。 |

## 快速开始

**前置条件：** Node.js 20+。

```bash
git clone https://github.com/<your-account>/musicgame-web.git
cd musicgame-web
npm install
npm run dev
```

打开终端显示的本地地址即可开始。首次进入曲库为空，点击右上角 **导入谱面** 并选择 JSON 文件。

仓库内附带一份可直接导入的示例：

```text
example-chart.json
```

开发时也可访问 `/?demo=1` 直接载入示例关卡。

## 操作

| 按键 | 行为 |
|:--:|:--|
| `A` / `S` / `K` / `L` | 击中对应轨道的音符 |
| 按住对应按键 | 保持 Hold，直到尾部通过判定线 |
| `Esc` | 暂停 / 从暂停恢复 |

> 提前松开 Hold 会触发 **HOLD BREAK**；完整通过尾部会触发 **HOLD COMPLETE**。

## 谱面格式

谱面为 UTF-8 编码的 JSON 文件。根对象字段如下：

```json
{
  "name": "Neon Afterimage",
  "artist": "PULSE//LAB",
  "coverUrl": "https://example.com/cover.jpg",
  "musicUrl": "https://example.com/song.mp3",
  "duration": 120,
  "difficulty": 4,
  "notes": [
    { "time": 3.2, "lane": 0, "type": "tap" },
    { "time": 5.6, "lane": 2, "type": "hold", "duration": 1.8 }
  ]
}
```

### 字段说明

| 字段 | 说明 |
|:--|:--|
| `name` | 关卡名称 |
| `artist` | 可选，艺术家或谱师名称 |
| `coverUrl` | 封面图片 URL |
| `musicUrl` | 音乐 URL；需允许浏览器跨域加载 |
| `duration` | 关卡总时长，单位：秒 |
| `difficulty` | 难度，整数 `1`–`5` |
| `notes[].time` | 音符头部抵达判定线的时间，单位：秒 |
| `notes[].lane` | 轨道：`0` → A、`1` → S、`2` → K、`3` → L |
| `notes[].type` | `tap` 或 `hold` |
| `notes[].duration` | 仅 `hold` 必填，长按时长，单位：秒 |

## 开发命令

```bash
npm run dev      # 启动本地开发服务器
npm run build    # 类型检查并构建生产版本
npm run preview  # 预览生产构建
```

## 技术栈

- React + TypeScript + Vite
- React Three Fiber / Three.js
- Postprocessing Bloom
- Lucide 图标

---

<div align="center">Made for the next beat. ✦</div>
