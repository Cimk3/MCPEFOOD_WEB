<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { CMD_PREFIX, FEATURES, GALLERY, REPO, REPO_LATEST, SITE, STATS, preview } from '@/data/site'
import { openLightbox } from '@/composables/useUi'
import CopyButton from '@/components/CopyButton.vue'
import PixelIcon from '@/components/PixelIcon.vue'

/* ---------- 首屏快捷栏：像游戏里一样切换物品 ---------- */
const HOTBAR = [
  { icon: 'shop', name: '便利店（1.0 新）', sub: '货架、冷柜、关东煮、包子蒸柜', file: 'patch_100_district_store.png' },
  { icon: 'bowl', name: '全部菜品', sub: '106 道，都能吃', file: 'menu.png' },
  { icon: 'post', name: '社区邮局', sub: '柜台、邮筒、包裹自提柜', file: 'patch_099_post_fixtures.png' },
  { icon: 'gym', name: '健身房', sub: '跑步机、深蹲架、哑铃、沙袋', file: 'patch_095_gym.png' },
  { icon: 'screen', name: '核磁与 Linux 电脑', sub: '电脑可交互打开桌面', file: 'patch_097_devices.png' },
  { icon: 'lamp', name: '书店与台灯', sub: '书架、杂志架、会发光的台灯', file: 'patch_100_district_books.png' },
  { icon: 'frame', name: '美食海报墙', sub: '挂满一整面墙', file: 'poster_wall.png' },
]

const slot = ref(0)
const current = computed(() => HOTBAR[slot.value])
const paused = ref(false)
let timer: number | undefined

function select(i: number) {
  slot.value = (i + HOTBAR.length) % HOTBAR.length
}

function startAuto() {
  window.clearInterval(timer)
  timer = window.setInterval(() => {
    if (!paused.value) select(slot.value + 1)
  }, 3400)
}

function onKey(e: KeyboardEvent) {
  const t = e.target as HTMLElement | null
  if (t && /INPUT|TEXTAREA|SELECT/.test(t.tagName)) return
  const n = Number(e.key)
  if (n >= 1 && n <= HOTBAR.length) {
    select(n - 1)
    startAuto()
  }
}

onMounted(() => {
  startAuto()
  window.addEventListener('keydown', onKey)
})

onUnmounted(() => {
  window.clearInterval(timer)
  window.removeEventListener('keydown', onKey)
})

function openHero() {
  openLightbox(
    HOTBAR.map((h) => ({ file: h.file, label: h.name, en: h.sub })),
    slot.value,
  )
}

/* ---------- 1.0 新街区切换预览 ---------- */
const DISTRICT_SPOTLIGHT = [
  { key: 'store', label: '便利店', file: 'patch_100_district_store.png', cap: '便利店 8 件套 · 货架、冷柜、关东煮、包子蒸柜' },
  { key: 'hotel', label: '酒店', file: 'patch_100_district_hotel.png', cap: '酒店与家电 · 行李车、清洁车、吹风机、电磁炉' },
  { key: 'books', label: '书店', file: 'patch_100_district_books.png', cap: '书店与台灯 · 书架、陈列台、杂志架、常亮台灯' },
  { key: 'street', label: '街道', file: 'patch_100_district_street.png', cap: '街区小件 · 外卖袋、雨伞架、四分类垃圾桶' },
]
const spotlightKey = ref(DISTRICT_SPOTLIGHT[0].key)
const spotlight = computed(() => DISTRICT_SPOTLIGHT.find((d) => d.key === spotlightKey.value) ?? DISTRICT_SPOTLIGHT[0])

function openSpotlight() {
  const idx = DISTRICT_SPOTLIGHT.findIndex((d) => d.key === spotlightKey.value)
  openLightbox(
    DISTRICT_SPOTLIGHT.map((d) => ({ file: d.file, label: d.label, en: d.cap })),
    idx < 0 ? 0 : idx,
  )
}

/* ---------- 图鉴 ---------- */
const activeGroup = ref(GALLERY[0].key)
const group = computed(() => GALLERY.find((g) => g.key === activeGroup.value) ?? GALLERY[0])

function openAt(index: number) {
  openLightbox(group.value.images, index)
}

const NEW_IN_120 = [
  { t: '超市 8 件套上线', d: '货架、零食架、冷藏/冷冻柜、果蔬柜、自助收银、电子秤和购物车，轻松搭出完整大超市。' },
  { t: '学校教室 & 民航机场', d: '多媒体讲台、智能电子黑板、普通黑板、图书馆自助终端，还有航班动态屏、自助值机和行李推车。' },
  { t: '中餐蒸笼 & 街区电气', d: '新增饺子、小笼包展示蒸笼，以及空调外机和集广告、导览、出口指引于一体的公共信息屏。' },
  { t: '消防、洗衣、维修与公交站全收录', d: '同步包含 1.1.1 的消防救援、洗衣店、维修店 23 件与公交候车亭，六种台柜台面可直接摆小物件。' },
]
</script>

<template>
  <!-- ============ 首屏 ============ -->
  <section class="home-hero">
    <div class="hero-sky" aria-hidden="true">
      <svg class="cloud c1" viewBox="0 0 16 6" shape-rendering="crispEdges">
        <path d="M3 1h7v1h3v1h3v3H0V3h3z" fill="#fff" />
      </svg>
      <svg class="cloud c2" viewBox="0 0 16 6" shape-rendering="crispEdges">
        <path d="M5 0h5v2h4v2h2v2H0V3h2V2h3z" fill="#fff" />
      </svg>
      <svg class="cloud c3" viewBox="0 0 16 6" shape-rendering="crispEdges">
        <path d="M2 2h4V1h6v2h4v3H0V4h2z" fill="#fff" />
      </svg>
    </div>

    <div class="container hero-inner">
      <div class="hero-copy">
        <div class="hero-badges">
          <span class="chip chip-green hero-chip">
            <span class="dot"></span> v{{ SITE.version }} 正式版已发布
          </span>
          <span class="chip hero-former">原「{{ SITE.formerName }}」升级更名</span>
        </div>

        <h1 class="hero-title">
          方寸<span class="hero-title-accent">街区</span>
        </h1>
        <p class="hero-tagline">{{ SITE.tagline }}</p>
        <p class="hero-desc">{{ SITE.description }}</p>

        <div class="btn-row hero-btns">
          <RouterLink to="/download" class="btn btn-primary btn-lg">
            <PixelIcon name="download" :size="22" /> 免费下载
          </RouterLink>
          <RouterLink to="/docs" class="btn btn-lg">怎么安装？ <span class="arrow">▶</span></RouterLink>
        </div>

        <ul class="hero-facts">
          <li><span class="tick">✓</span>Windows / 安卓都能用</li>
          <li><span class="tick">✓</span>不用开实验性玩法</li>
          <li><span class="tick">✓</span>老存档无缝升级</li>
        </ul>
      </div>

      <div class="hero-visual" @mouseenter="paused = true" @mouseleave="paused = false">
        <div class="hv-bar" aria-hidden="true">
          <span class="hv-dots"><i></i><i></i><i></i></span>
          <span class="pixel hv-coord">FANGCUN · v{{ SITE.version }}</span>
        </div>
        <button class="hv-screen" type="button" aria-label="放大查看当前预览图" @click="openHero">
          <Transition name="swap" mode="out-in">
            <img :key="current.file" :src="preview(current.file)" :alt="current.name" />
          </Transition>
          <span class="hv-zoom pixel">+</span>
        </button>

        <div class="hv-tip-wrap">
          <Transition name="swap" mode="out-in">
            <div :key="current.name" class="mc-tip hv-tip">
              <b>{{ current.name }}</b>
              <small>{{ current.sub }}</small>
              <i>方寸街区</i>
            </div>
          </Transition>
        </div>

        <div class="hotbar" role="tablist" aria-label="切换预览内容">
          <button
            v-for="(h, i) in HOTBAR"
            :key="h.name"
            class="hotbar-slot"
            :class="{ active: slot === i }"
            type="button"
            role="tab"
            :aria-selected="slot === i"
            :aria-label="h.name"
            @click="select(i); startAuto()"
          >
            <PixelIcon :name="h.icon" :size="34" />
            <span class="hs-key pixel">{{ i + 1 }}</span>
          </button>
        </div>
        <p class="hv-hint">点格子切换 · 键盘按 1–7 也可以 · 点大图放大</p>
      </div>
    </div>
  </section>

  <!-- ============ 数字 ============ -->
  <section class="stats-wrap">
    <div class="container">
      <div class="stats-grid reveal">
        <div v-for="s in STATS" :key="s.label" class="stat">
          <div class="stat-num">
            <b class="pixel">{{ s.value }}</b><span>{{ s.unit }}</span>
          </div>
          <div class="stat-label">{{ s.label }}</div>
          <div class="stat-note">{{ s.note }}</div>
        </div>
      </div>
    </div>
  </section>

  <!-- ============ 特色 ============ -->
  <section class="section" id="features">
    <div class="container">
      <div class="section-head reveal">
        <div>
          <div class="eyebrow has-num"><span class="px-num">01</span>它能做什么</div>
          <h2 class="section-title">装上它，空房子立刻<span class="mark">有人住过</span></h2>
          <p class="section-sub">
            不改动原版玩法，只是让你在创造模式里，多了 533 件好看又有生活感的菜品与街区摆件。
          </p>
        </div>
      </div>

      <div class="feature-grid">
        <article v-for="f in FEATURES" :key="f.title" class="feature-card card card-hover reveal">
          <span class="slot"><PixelIcon :name="f.icon" :size="36" /></span>
          <h3>{{ f.title }}</h3>
          <p>{{ f.body }}</p>
        </article>
      </div>
    </div>
  </section>

  <!-- ============ 图鉴 ============ -->
  <section class="section gallery-section" id="gallery">
    <div class="container">
      <div class="section-head reveal">
        <div>
          <div class="eyebrow has-num"><span class="px-num">02</span>物品图鉴</div>
          <h2 class="section-title">先看看都长什么样</h2>
          <p class="section-sub">点任意一张图可以放大。这些是作者生成的三视图预览，游戏里的实际效果会受光线和画质影响。</p>
        </div>
      </div>

      <div class="gallery-tabs reveal" role="tablist" aria-label="图鉴分类">
        <button
          v-for="g in GALLERY"
          :key="g.key"
          class="tab-btn"
          :class="{ active: activeGroup === g.key }"
          type="button"
          role="tab"
          :aria-selected="activeGroup === g.key"
          @click="activeGroup = g.key"
        >
          {{ g.label }}
        </button>
        <span class="gallery-note">{{ group.note }}</span>
      </div>

      <div class="gallery-grid">
        <button
          v-for="(img, i) in group.images"
          :key="img.file"
          class="shot gallery-item reveal"
          :class="{ 'is-wide': img.wide }"
          type="button"
          @click="openAt(i)"
        >
          <img :src="preview(img.file)" :alt="img.label" loading="lazy" />
          <span class="mc-tip shot-tip">
            <b>{{ img.label }}</b>
            <small>点击放大</small>
          </span>
        </button>
      </div>
    </div>
  </section>

  <!-- ============ 1.2 街区更新 ============ -->
  <section class="section night-section" id="whats-new">
    <div class="container">
      <div class="whats-new">
        <div class="wn-copy reveal">
          <div class="eyebrow has-num"><span class="px-num">1.2</span>v{{ SITE.version }} 更新了什么</div>
          <h2 class="section-title">超市、学校、机场，<br />整片街区更热闹了</h2>
          <p class="section-sub">
            1.2.0 一口气新增超市、教育、民航机场、蒸笼和电气共 19 件新品，还完整收录了消防站、洗衣店、维修店和公交站台。
          </p>

          <ul class="wn-list">
            <li v-for="(n, i) in NEW_IN_120" :key="n.t">
              <span class="wn-no pixel">{{ i + 1 }}</span>
              <div>
                <b>{{ n.t }}</b>
                <p>{{ n.d }}</p>
              </div>
            </li>
          </ul>

          <div class="cmd-line">
            <code>{{ CMD_PREFIX }}tasting_120</code>
            <CopyButton :text="`${CMD_PREFIX}tasting_120`" toast="命令已复制，去游戏聊天栏粘贴吧" />
          </div>

          <div class="btn-row">
            <RouterLink to="/download" class="btn btn-primary">下载 v{{ SITE.version }} <span class="arrow">▶</span></RouterLink>
            <a :href="REPO_LATEST" target="_blank" rel="noopener noreferrer" class="btn btn-dark">完整更新说明 ↗</a>
          </div>
        </div>

        <div class="wn-visual reveal">
          <div class="wn-tabs" role="tablist" aria-label="街区场景预览">
            <button
              v-for="d in DISTRICT_SPOTLIGHT"
              :key="d.key"
              class="wn-tab"
              :class="{ active: spotlightKey === d.key }"
              type="button"
              role="tab"
              :aria-selected="spotlightKey === d.key"
              @click="spotlightKey = d.key"
            >
              {{ d.label }}
            </button>
          </div>
          <button class="shot wn-main" type="button" @click="openSpotlight">
            <Transition name="swap" mode="out-in">
              <img :key="spotlight.file" :src="preview(spotlight.file)" :alt="spotlight.label" loading="lazy" />
            </Transition>
            <span class="mc-tip shot-tip"><b>{{ spotlight.label }}</b><small>{{ spotlight.cap }}</small></span>
          </button>
          <div class="wn-side">
            <button
              class="shot"
              type="button"
              @click="openLightbox([{ file: 'patch_099_post_countertop.png', label: '社区邮局 · 柜台与纸箱', en: '社区邮局' }], 0)"
            >
              <img :src="preview('patch_099_post_countertop.png')" alt="社区邮局预览" loading="lazy" />
              <span class="mc-tip shot-tip"><b>社区邮局</b><small>点击放大</small></span>
            </button>
            <div class="wn-badge">
              <span class="pixel">+19</span>
              <b>件 1.2.0 街区新品</b>
              <small>超市 · 学校 · 民航机场 · 中餐蒸笼 · 空调外机与信息屏</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ============ 三步上手 ============ -->
  <section class="section" id="how">
    <div class="container">
      <div class="section-head reveal">
        <div>
          <div class="eyebrow has-num"><span class="px-num">03</span>怎么开始</div>
          <h2 class="section-title">三步装好，马上开摆</h2>
        </div>
        <RouterLink to="/docs" class="btn btn-sm">看详细新手指南 <span class="arrow">▶</span></RouterLink>
      </div>

      <ol class="how-steps">
        <li class="reveal">
          <span class="slot"><PixelIcon name="download" :size="34" /></span>
          <span class="how-no pixel">1</span>
          <b>下载</b>
          <p>点“免费下载”，拿到一个 <code>.mcaddon</code> 文件。</p>
        </li>
        <li class="reveal">
          <span class="slot"><PixelIcon name="chest" :size="34" /></span>
          <span class="how-no pixel">2</span>
          <b>双击导入</b>
          <p>双击这个文件，游戏会自动打开并完成导入。</p>
        </li>
        <li class="reveal">
          <span class="slot"><PixelIcon name="grass" :size="34" /></span>
          <span class="how-no pixel">3</span>
          <b>在世界里启用</b>
          <p>编辑世界，把“方寸街区”的两个包都打开，进创造模式就能找到。</p>
        </li>
      </ol>
    </div>
  </section>

  <!-- ============ 行动号召 ============ -->
  <section class="cta-section">
    <div class="container">
      <div class="cta-card reveal">
        <div class="cta-icon"><PixelIcon name="shop" :size="72" /></div>
        <div class="cta-copy">
          <h2>今天，把你的方块街区开起来。</h2>
          <p>免费下载 · 约 36 MB · 适用于 {{ SITE.targetFull }}</p>
        </div>
        <div class="btn-row">
          <RouterLink to="/download" class="btn btn-primary btn-lg">免费下载 <span class="arrow">▶</span></RouterLink>
          <a :href="REPO" target="_blank" rel="noopener noreferrer" class="btn btn-lg">GitHub ↗</a>
        </div>
      </div>
    </div>
  </section>
</template>
