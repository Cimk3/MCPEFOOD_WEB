<script setup lang="ts">
import { ASSETS, HISTORY, INSTALL_STEPS, REPO_LATEST, REPO_RELEASES, SITE } from '@/data/site'
import PageHero from '@/components/PageHero.vue'
import CopyButton from '@/components/CopyButton.vue'
import PixelIcon from '@/components/PixelIcon.vue'

const primary = ASSETS.find((a) => a.primary) ?? ASSETS[0]
const packs = ASSETS.filter((a) => a.kind === 'MCPACK')
const extras = ASSETS.filter((a) => !a.primary && a.kind !== 'MCPACK')
const winCmd = `certutil -hashfile ${primary.name} SHA256`
const unixCmd = `shasum -a 256 ${primary.name}`

const releaseNotes = [
  '超市 8 件：普通/零食货架、冷藏/冷冻柜、果蔬柜、自助收银机、电子秤、购物车',
  '教育 4 件 & 民航机场 3 件：多媒体讲台、智能/普通黑板、图书馆终端、航班屏、自助值机、行李车',
  '中餐蒸笼（饺子/小笼包）与电气设备（空调外机、公共信息屏），输入 /function mcpe_food/tasting_120 一次领齐',
  '同步收录 1.1.1 消防救援、洗衣店、维修店 23 件与公交站台设施，六种台柜支持继续摆放桌面物件',
]
</script>

<template>
  <PageHero
    eyebrow="下载"
    title="下载"
    highlight="方寸街区"
    lead="完全免费。不知道该下哪个？直接点下面的绿色大按钮就对了。"
  >
    <template #meta>
      <span class="chip chip-green"><span class="dot"></span>最新版 v{{ SITE.version }}</span>
      <span class="chip">{{ SITE.releaseDate }} 发布</span>
      <span class="chip">原「{{ SITE.formerName }}」</span>
      <span class="chip">适用于 {{ SITE.target }}</span>
    </template>
  </PageHero>

  <!-- ============ 主下载卡 ============ -->
  <section class="section-tight dl-top">
    <div class="container">
      <div class="dl-card reveal">
        <div class="dl-main">
          <div class="dl-head">
            <span class="slot dl-slot"><PixelIcon name="shop" :size="44" /></span>
            <div>
              <span class="dl-kicker">推荐 · 一键安装包</span>
              <h2>方寸街区 <span class="pixel">v{{ SITE.version }}</span></h2>
            </div>
          </div>

          <ul class="dl-checks">
            <li><span class="tick">✓</span>行为包 + 资源包都在里面，一次装好</li>
            <li><span class="tick">✓</span>支持 Windows 和安卓版</li>
            <li><span class="tick">✓</span>不用开实验性玩法</li>
            <li><span class="tick">✓</span>适用于 {{ SITE.targetFull }}</li>
          </ul>

          <div class="btn-row">
            <a :href="primary.url" class="btn btn-primary btn-lg dl-btn" rel="noopener noreferrer">
              <PixelIcon name="download" :size="24" /> 立即下载
              <span class="dl-size">{{ primary.size }}</span>
            </a>
          </div>
          <p class="dl-tip">文件从 GitHub 直接下载。下载慢的话，可以多试几次或换个网络。</p>
        </div>

        <aside class="dl-notes">
          <div class="dl-notes-head">
            <b>1.2.0 版本亮点</b>
            <a :href="REPO_LATEST" target="_blank" rel="noopener noreferrer">完整说明 ↗</a>
          </div>
          <ul>
            <li v-for="(n, i) in releaseNotes" :key="i">
              <span class="pixel">{{ i + 1 }}</span>{{ n }}
            </li>
          </ul>
        </aside>
      </div>
    </div>
  </section>

  <!-- ============ 安装步骤 ============ -->
  <section class="section-tight" id="install">
    <div class="container">
      <div class="section-head reveal">
        <div>
          <div class="eyebrow has-num"><span class="px-num">01</span>下载之后</div>
          <h2 class="section-title">四步装好</h2>
          <p class="section-sub">第一次装附加包也不用怕，照着做就行。</p>
        </div>
      </div>

      <ol class="steps-row">
        <li v-for="(s, i) in INSTALL_STEPS" :key="s.title" class="step-card card reveal">
          <div class="step-top">
            <span class="slot"><PixelIcon :name="s.icon" :size="34" /></span>
            <span class="step-no pixel">{{ i + 1 }}</span>
          </div>
          <h3>{{ s.title }}</h3>
          <p>{{ s.body }}</p>
          <span class="step-tip">{{ s.tip }}</span>
        </li>
      </ol>

      <div class="callout callout-warn reveal">
        <span class="callout-icon"><PixelIcon name="chest" :size="36" /></span>
        <div>
          <b>从旧版「方寸食光」升级？</b>
          <p>请先复制一份世界做备份，然后启用新版「方寸街区」的行为包和资源包，并把旧版「方寸食光」关掉，不要同时启用两个版本。</p>
        </div>
        <RouterLink to="/docs#faq" class="btn btn-sm">常见问题 <span class="arrow">▶</span></RouterLink>
      </div>
    </div>
  </section>

  <!-- ============ 其他文件 ============ -->
  <section class="section-tight" id="files">
    <div class="container">
      <div class="section-head reveal">
        <div>
          <div class="eyebrow has-num"><span class="px-num">02</span>其他文件</div>
          <h2 class="section-title">我该下载哪个？</h2>
          <p class="section-sub">绝大多数玩家只需要上面的“一键安装包”。下面这些是给特殊情况准备的。</p>
        </div>
      </div>

      <div class="which-grid">
        <div class="which-card card reveal">
          <span class="which-who">需要分开导入的玩家</span>
          <h3>行为包 + 资源包</h3>
          <p>和一键安装包内容一样，只是拆成了两个文件。<b>两个都要下载、都要启用</b>，版本也必须一致。</p>
          <div class="file-list">
            <div v-for="a in packs" :key="a.name" class="file-row">
              <div class="file-info">
                <b>{{ a.label }}</b>
                <small>{{ a.desc }}</small>
              </div>
              <span class="file-size">{{ a.size }}</span>
              <a :href="a.url" class="btn btn-sm" rel="noopener noreferrer">下载</a>
            </div>
          </div>
        </div>

        <div class="which-card card reveal">
          <span class="which-who">开发者 / 进阶玩家</span>
          <h3>源代码与校验清单</h3>
          <p>想研究制作方法、二次创作，或者确认下载的文件完整无损时使用。</p>
          <div class="file-list">
            <div v-for="a in extras" :key="a.name" class="file-row">
              <div class="file-info">
                <b>{{ a.label }}</b>
                <small>{{ a.desc }}</small>
              </div>
              <span class="file-size">{{ a.size }}</span>
              <a :href="a.url" class="btn btn-sm" rel="noopener noreferrer">下载</a>
            </div>
          </div>
        </div>
      </div>

      <details class="advanced reveal">
        <summary>
          <span>进阶：核对文件是否完整（SHA-256 校验）</span>
          <span class="adv-plus pixel">+</span>
        </summary>
        <div class="adv-body">
          <p>
            如果担心文件下载损坏，可以计算文件的 SHA-256 值，和下面的官方值对比，一致就说明没问题。普通玩家可以跳过这一步。
          </p>
          <div class="hash-list">
            <div v-for="a in ASSETS" :key="a.name" class="hash-row">
              <span class="hash-name">{{ a.name }}</span>
              <code>{{ a.sha256 }}</code>
              <CopyButton :text="a.sha256" toast="校验值已复制" />
            </div>
          </div>
          <div class="hash-cmds">
            <div>
              <span>Windows（命令提示符）</span>
              <div class="cmd-line light">
                <code>{{ winCmd }}</code>
                <CopyButton :text="winCmd" toast="命令已复制" />
              </div>
            </div>
            <div>
              <span>macOS / Linux（终端）</span>
              <div class="cmd-line light">
                <code>{{ unixCmd }}</code>
                <CopyButton :text="unixCmd" toast="命令已复制" />
              </div>
            </div>
          </div>
        </div>
      </details>
    </div>
  </section>

  <!-- ============ 历史版本 ============ -->
  <section class="section-tight" id="history">
    <div class="container">
      <div class="section-head reveal">
        <div>
          <div class="eyebrow has-num"><span class="px-num">03</span>历史版本</div>
          <h2 class="section-title">以前的版本</h2>
          <p class="section-sub">旧版本仍然可以下载，但建议一直用最新版。升级前记得备份世界。</p>
        </div>
        <a :href="REPO_RELEASES" target="_blank" rel="noopener noreferrer" class="btn btn-sm">全部版本 ↗</a>
      </div>

      <div class="history-list reveal">
        <a
          v-for="h in HISTORY"
          :key="h.version"
          :href="h.url"
          target="_blank"
          rel="noopener noreferrer"
          class="history-row"
        >
          <span class="hr-v pixel">v{{ h.version }}</span>
          <span class="hr-title">{{ h.title }}</span>
          <span class="hr-date">{{ h.date }}</span>
          <span class="hr-arrow">↗</span>
        </a>
      </div>
    </div>
  </section>
</template>
