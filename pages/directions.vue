<script setup lang="ts">
import { CustomPageMeta, NavigationTheme } from '~~/types'
import { ref, onMounted, onUnmounted } from 'vue'

const currentIndex = ref<number>(0)
const autoRotating = ref<boolean>(true)
const isHovering = ref<boolean>(false)
const textContainer = ref<HTMLElement | null>(null)
const shellVisible = ref<boolean>(false)
const isManualClick = ref<boolean>(false)
let autoRotateTimeout: ReturnType<typeof setTimeout> | null = null
const activeHover = ref<number>(0)

// 手风琴展开的卡片索引
const expandedIndex = ref<number>(0)

definePageMeta({
  title: '方向',
  layout: 'page',
  navigationOptions: {
    fixed: false,
    theme: NavigationTheme.NEGATIVE,
    bgColor: 'bg-primary'
  },
} as CustomPageMeta)

const directions = [
  {
    color: 'yellow',
    titleColor: 'text-yellow-600',
    icon: 'game',
    iconColor: 'bg-yellow-600',
    name: '游戏开发',
    desc: '在这个组里，你将学习如何运用引擎进行游戏开发。你可以学习游戏引擎开发/复刻自己心仪游戏，参加很多游戏设计比赛，制作独立游戏，去 BAT 大厂制作游戏。',
  },
  {
    color: 'blue',
    titleColor: 'text-blue-600',
    icon: 'web',
    iconColor: 'bg-blue-600',
    name: 'Web 开发',
    desc: 'Web 应用遍布于我们的生活当中，是目前火热的学习方向。在这里你可以跟随经验丰富的前辈们学习前后端开发，并有机会组成一个团队承接企业项目、比赛项目。',
  },
  {
    color: 'green',
    titleColor: 'text-green-600',
    icon: 'android',
    iconColor: 'bg-green-600',
    name: '移动开发',
    desc: '精通移动设备的应用开发，具有很强的实用性。在这里，你可以学到主流的移动开发技术并用来解决很多日常需求，快来一起开发你的专属应用，一起把技术装进口袋吧。',
  },
  {
    color: 'red',
    titleColor: 'text-red-600',
    icon: 'ai',
    iconColor: 'bg-red-600',
    name: '人工智能',
    desc: '学习自然语言处理(NLP)、计算机视觉(OpenCV，Object detection，Image segmentation，Matting)等方向。在这里有学长们引导你入门人工智能技术，动手实践人工智能demo。',
  }
]

const box = [
  {
    name: '游戏开发',
    desc: '19级<br>学长A-金山<br>学长B-过了字节最后去腾讯<br>学长C-中科大 <br>20级<br>学长A-金山<br>学长B腾<br>学长C-cetv（希沃白板的股东公司）<br>学长D-重庆大学',
    src: '/group/game.png'
  }, {
    name: 'Web 开发',
    desc: '21级<br>学长A-快手,网易实习最后去北京深势科技<br>学长B-anker（安克创新） <br>学长C-浙大、参加腾讯犀牛鸟计划浑元模型<br>学姐A-去哪儿<br>学长D-anker。',
    src: '/group/web.png'
  }, {
    name: '移动开发',
    desc: '22级<br>学长A-中国东信。<br>学长B-字节.<br>学长C-anker实习。<br>学姐A-七牛云+保研ing。<br>学姐B-推免in。',
    src: '/group/mobile.png'
  }, {
    name: '人工智能',
    desc: '23级<br>学长A-百度实习。<br>学长B-金山实习。<br>学长C-自变量offer+腾讯offer。<br>24级<br>学姐A-腾讯犀牛鸟开源项目。',
    src: '/group/ai.png'
  }
]

const contentRef = ref<HTMLElement | null>(null)
let animationFrameId: number | null = null
let autoRotateInterval: ReturnType<typeof setInterval> | null = null

function restartAutoRotate() {
  if (autoRotateInterval) {
    clearInterval(autoRotateInterval);
    autoRotateInterval = null;
  }
  if (autoRotateTimeout) {
    clearTimeout(autoRotateTimeout);
  }
  autoRotateTimeout = setTimeout(() => {
    autoRotating.value = true;
    isManualClick.value = false;
    if (autoRotateInterval) {
      clearInterval(autoRotateInterval);
    }
    autoRotateInterval = setInterval(() => {
      if (autoRotating.value && !isHovering.value) {
        currentIndex.value = (currentIndex.value + 1) % box.length;
        activeHover.value = currentIndex.value;
      }
    }, 3000);
  }, 5000);
}

onMounted(() => {
  displayTextAnimation(directions.map(dir => dir.name));
  setTimeout(() => {
    shellVisible.value = true
  }, 50)
});

function displayTextAnimation(texts: string[]) {
  autoRotateInterval = setInterval(() => {
    if (autoRotating.value && !isHovering.value && !isManualClick.value) {
      currentIndex.value = (currentIndex.value + 1) % texts.length;
      activeHover.value = currentIndex.value;
    }
  }, 5000);
}

onUnmounted(() => {
  if (autoRotateInterval) {
    clearInterval(autoRotateInterval);
  }
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
  }
  if (autoRotateTimeout) {
    clearTimeout(autoRotateTimeout);
  }
});

function next() {
  currentIndex.value = (currentIndex.value + 1) % box.length;
  activeHover.value = currentIndex.value;
  autoRotating.value = false;
  isManualClick.value = true;
  restartAutoRotate();
}

function pre() {
  currentIndex.value = (currentIndex.value - 1 + box.length) % box.length;
  activeHover.value = currentIndex.value;
  autoRotating.value = false;
  isManualClick.value = true;
  restartAutoRotate();
}

function handleMouseEnter(index: number) {
  isHovering.value = true;
  activeHover.value = index;
  autoRotating.value = false;
  currentIndex.value = index;
}

function handleMouseLeave() {
  isHovering.value = false;
  activeHover.value = currentIndex.value;
  if (!isManualClick.value) {
    autoRotating.value = true;
  } else {
    restartAutoRotate();
  }
}

// 手风琴：点击切换展开
function toggleAccordion(index: number) {
  expandedIndex.value = expandedIndex.value === index ? -1 : index
}

// 手风琴：hover 展开
function handleCardHover(index: number) {
  expandedIndex.value = index
}

function handleCardLeave() {
  // 不自动收起，保持当前展开状态
}
</script>

<template>
  <div>
    <div class="flex mb-4 text-white">
      <div class="flex flex-col justify-center space-y-4">
        <h1 class="font-semibold text-shadow-md text-2xl">方向介绍</h1>
        <p class="text-shadow-sm">
          软件部内的学习方向都是当前的热门方向，但我们学习内容很自由，在软件部里你也可以学习到除这些方向之外的东西。在这里你可以得到相关方向学长学姐的细心指导，教会你如何学有所成~
        </p>
      </div>
      <img
        class="sm:block hidden aspect-[3/3]"
        src="~/assets/svg/discovery.svg"
        alt=""
        srcset=""
      />
    </div>

    <!-- 手风琴卡片 -->
    <div class="accordion-container">
      <div
        v-for="(dir, index) in directions"
        :key="dir.name"
        class="accordion-item"
        :class="{
          'accordion-expanded': expandedIndex === index,
        }"
        @mouseenter="handleCardHover(index)"
        @mouseleave="handleCardLeave"
        @click="toggleAccordion(index)"
      >
        <!-- 头部 -->
        <div class="accordion-header">
          <div class="header-left">
            <span
              class="text-white iconfont p-2 rounded-full mr-2 font-normal"
              :class="['icon-' + dir.icon, `bg-${dir.color}-600`]"
            />
            <span class="font-semibold accordion-name" :class="dir.titleColor">
              {{ dir.name }}
            </span>
          </div>
          <span class="accordion-arrow" :class="{ 'arrow-rotated': expandedIndex === index }">
            ▶
          </span>
        </div>

        <!-- 预览文字（始终显示，展开时隐藏） -->
        <p class="accordion-preview" :class="{ 'preview-hidden': expandedIndex === index }">
          {{ dir.desc.slice(0, 36) }}{{ dir.desc.length > 36 ? '...' : '' }}
        </p>

        <!-- 完整描述（展开时显示） -->
        <div class="accordion-body">
          <p class="accordion-desc">{{ dir.desc }}</p>
          <!-- <span class="accordion-tag" :class="`bg-${dir.color}-100 text-${dir.color}-700`">
            了解更多 →
          </span> -->
        </div>

        <!-- 底部装饰条 -->
        <div class="accordion-bar" :class="`bg-${dir.color}-500`"></div>
      </div>
    </div>

    <!-- 部门去向 3D 轮播 -->
    <div style="min-height: 28em; margin-bottom: 8em;">
      <div class="shell" :class="{ 'shell-visible': shellVisible }">
        <div >
          <svg t="1757778428715" class="icon" viewBox="0 0 1068 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="9213" width="3em" height="3em" style="position:absolute;left: -10em;top: -8em;">
            <path d="M553.2394 778.224h-0.05c-7.99 0-16.092-0.08-24.08-0.231-139.472-2.679-270.492-28.227-368.938-71.938C55.6134 659.625-1.2666 597.068 0.0224 529.92c1.252-65.252 57.605-124.407 158.69-166.561 94.734-39.506 220.97-61.264 355.443-61.264 7.972 0 16.073 0.077 24.073 0.226 139.475 2.673 270.495 28.221 368.947 71.943 104.553 46.43 161.437 108.98 160.144 176.124-1.248 65.262-57.613 124.412-158.693 166.567-94.715 39.508-220.944 61.269-355.386 61.269m-39.085-431.16c-128.673 0-248.76 20.528-338.137 57.802C93.6154 439.232 45.8614 485.124 44.9814 530.786c-0.904 47.198 47.734 96.106 133.445 134.166 93.081 41.336 217.934 65.515 351.543 68.075 7.702 0.152 15.512 0.224 23.224 0.224h0.046c128.648 0 248.713-20.528 338.087-57.796 82.392-34.364 130.153-80.26 131.03-125.926 0.906-47.205-47.732-96.111-133.44-134.162-93.09-41.346-217.94-65.518-351.546-68.08a1224.355 1224.355 0 0 0-23.214-0.223" p-id="9214" fill="#7dc5eb"></path>
            <path d="M756.9434 1005.515c-59.176 0-131.026-32.34-207.793-93.514-75.843-60.441-149.83-143.674-213.94-240.688-76.91-116.372-130.195-238.778-150.027-344.65-21.076-112.447-1.83-194.769 54.203-231.8C259.5284 81.556 283.4234 74.8 310.3924 74.8c59.177 0 131.035 32.332 207.792 93.514 75.848 60.446 149.832 143.676 213.941 240.694 76.904 116.374 130.182 238.765 150.027 344.642 21.07 112.456 1.82 194.771-54.209 231.803-20.144 13.311-44.028 20.062-71 20.062M310.3934 119.77c-18.002 0-33.549 4.246-46.209 12.614-39.39 26.032-52.073 93.829-34.802 186 18.758 100.116 69.668 216.65 143.35 328.13 61.543 93.136 132.243 172.772 204.446 230.318 67.73 53.982 131.58 83.713 179.766 83.713 18 0 33.55-4.247 46.205-12.606 39.388-26.034 52.08-93.831 34.798-186.008-18.754-100.11-69.662-216.642-143.339-328.127-61.548-93.135-132.243-172.777-204.45-230.319-67.738-53.98-131.576-83.715-179.766-83.715" p-id="9215" fill="#7dc5eb"></path>
            <path d="M336.2474 1022.571c-21.815 0-41.914-4.884-59.874-14.774-58.847-32.38-84.69-112.869-72.783-226.66 11.211-107.126 54.414-233.438 121.658-355.652C398.6414 292.103 493.0914 178.773 584.3814 114.555c10.16-7.147 24.19-4.707 31.334 5.448 7.145 10.163 4.707 24.185-5.456 31.332-85.885 60.418-175.404 168.245-245.604 295.836-64.417 117.082-105.735 237.347-116.342 338.652-9.757 93.266 8.37 159.819 49.734 182.574 41.363 22.758 107.278 2.454 180.845-55.713 79.893-63.172 159.371-162.448 223.786-279.529 70.2-127.587 113.367-260.914 118.428-365.804 0.605-12.404 11.138-21.978 23.546-21.378 12.402 0.6 21.976 11.14 21.38 23.544-5.38 111.497-50.557 251.94-123.949 385.319-67.24 122.217-150.808 226.318-235.3 293.128-62.346 49.294-120.885 74.607-170.536 74.607" p-id="9216" fill="#7dc5eb"></path>
            <path d="M655.3074 113.592c0 29.6 12.182 59.013 33.111 79.95 20.93 20.929 50.348 33.11 79.952 33.11 29.602 0 59.014-12.181 79.945-33.11 20.934-20.937 33.112-50.352 33.112-79.95 0-29.602-12.178-59.021-33.112-79.95C827.3854 12.717 797.9724 0.528 768.3714 0.528c-29.604 0-59.023 12.189-79.952 33.112-20.93 20.93-33.11 50.349-33.11 79.95" p-id="9217" fill="#7dc5eb"></path>
          </svg>
          <h3>部门去向</h3>
        </div>
        <div class="content" ref="contentRef" :style="{ transform: `rotateY(-${currentIndex * 90}deg)` }">
          <div
            v-for="(dir, i) in box"
            :key="i"
            class="item"
            @mouseenter="handleMouseEnter(i)"
            @mouseleave="handleMouseLeave"
          >
            <div class="item-text" :class="{ 'show-text': activeHover === i }" style="writing-mode: vertical-rl;"></div>
            <img :src="dir.src" alt="group" class="object-cover">
          </div>
        </div>
        <div class="left" @click="pre">❮</div>
        <div class="right" @click="next">❯</div>
      </div>

      <transition name="fade" mode="out-in">
        <div v-if="activeHover !== null" class="info-panel glass-card">
          <div class="bottom-glow"></div>
          <div class="info-content">
            <div class="info-header">
              <span class="info-title">{{ box[activeHover].name }}</span>
              <span class="info-badge">去向</span>
            </div>
            <div class="info-divider"></div>
            <p class="info-desc" v-html="box[activeHover].desc"></p>
          </div>
        </div>
      </transition>
    </div>
  </div>
</template>

<style scoped lang="scss">
@import url('https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap');

/* ========== 手风琴样式 ========== */
.accordion-container {
  display: flex;
  gap: 16px;
  margin-bottom: 40px;
  min-height: 400px;
}

.accordion-item {
  flex: 1;
  min-width: 80px;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(8px);
  border-radius: 20px;
  padding: 24px 20px 16px;
  cursor: pointer;
  transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1);
  box-shadow: 
    0 4px 16px rgba(0, 0, 0, 0.06),
    inset 0 1px 0 rgba(255, 255, 255, 0.8);
  position: relative;
  overflow: hidden;
  border: 1.5px solid rgba(255, 255, 255, 0.4);
  display: flex;
  flex-direction: column;

  &::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle at 30% 20%, rgba(255,255,255,0.4) 0%, transparent 60%);
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.6s ease;
  }

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 16px 48px rgba(0, 0, 0, 0.12);
    border-color: rgba(255, 255, 255, 0.8);

    &::before {
      opacity: 1;
    }
  }

  &.accordion-expanded {
    flex: 3.5;
    min-width: 180px;
    background: rgba(255, 255, 255, 0.98);
    border-color: rgba(100, 180, 255, 0.35);
    box-shadow: 0 12px 48px rgba(0, 0, 0, 0.10);

    .accordion-body {
      max-height: 300px;
      opacity: 1;
      transform: translateY(0);
      margin-top: 12px;
    }

    .accordion-arrow {
      transform: rotate(90deg);
      color: #3b82f6;
    }

    .accordion-preview {
      opacity: 0;
      max-height: 0;
      margin: 0;
    }

    .accordion-bar {
      width: 100%;
      opacity: 1;
    }
  }
}

.accordion-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
  gap: 12px;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.accordion-name {
  font-size: 19px;
  font-weight: 600;
  white-space: nowrap;
  transition: font-size 0.3s ease;
}

.accordion-expanded .accordion-name {
  font-size: 20px;
}

.accordion-arrow {
  font-size: 12px;
  color: #cbd5e1;
  transition: all 0.4s ease;
  flex-shrink: 0;

  &.arrow-rotated {
    transform: rotate(90deg);
    color: #3b82f6;
  }
}

.accordion-preview {
  font-size: 20px;
  color: #94a3b8;
  line-height: 1.5;
  margin-top: 12px;
  transition: all 0.4s ease;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  overflow: hidden;
  flex: 1;

  &.preview-hidden {
    opacity: 0;
    max-height: 0;
    margin: 0;
  }
}

.accordion-body {
  max-height: 0;
  opacity: 0;
  overflow: hidden;
  transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1);
  transform: translateY(-8px);
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.accordion-desc {
  font-size: 20px;
  line-height: 1.8;
  color: #334155;
  flex: 1;
}

.accordion-tag {
  display: inline-block;
  font-size: 12px;
  font-weight: 500;
  padding: 4px 16px;
  border-radius: 20px;
  align-self: flex-start;
  opacity: 0.8;
  transition: all 0.3s ease;
}

.accordion-item:hover .accordion-tag {
  opacity: 1;
  transform: translateX(4px);
}

.accordion-bar {
  position: absolute;
  bottom: 0;
  left: 0;
  height: 4px;
  width: 30%;
  border-radius: 0 4px 0 0;
  transition: all 0.6s cubic-bezier(0.23, 1, 0.32, 1);
  opacity: 0.6;
}

/* ========== 颜色工具类 ========== */
.bg-yellow-100 { background: #fef3c7; }
.text-yellow-700 { color: #b45309; }
.bg-yellow-500 { background: #eab308; }

.bg-blue-100 { background: #dbeafe; }
.text-blue-700 { color: #1d4ed8; }
.bg-blue-500 { background: #3b82f6; }

.bg-green-100 { background: #d1fae5; }
.text-green-700 { color: #047857; }
.bg-green-500 { background: #22c55e; }

.bg-red-100 { background: #fee2e2; }
.text-red-700 { color: #b91c1c; }
.bg-red-500 { background: #ef4444; }

/* ========== 3D 轮播样式 ========== */
.shell {
  width: 14em;
  height: 18em;
  position: relative;
  perspective: 62em;
  margin-top: 8em;
  transform-origin: center center;
  transform: translateX(10em) translateY(8em);
  z-index: 999;
  opacity: 0;
  filter: blur(10px);
  transition: opacity 0.8s ease-out, filter 0.8s ease-out;

  &.shell-visible {
    opacity: 1;
    filter: blur(0);
  }

  .content {
    display: flex;
    width: 100%;
    height: 100%;
    transform-origin: center center;
    transform-style: preserve-3d;
    transition: 0.5s;
    margin-left: 0.5em;
    z-index: 999;

    .item {
      width: 100%;
      height: 100%;
      position: absolute;
      box-shadow: rgba(0, 0, 0, 0.3) 0px 5px 20px;
      background-size: cover;
      border-radius: 6px;
      cursor: pointer;
      -webkit-box-reflect: below 3em -webkit-linear-gradient(transparent 80%, rgba(255, 255, 255, 0.3));
      animation-play-state: paused;
      display: flex;
      justify-content: center;
      align-items: center;
      background: linear-gradient(180deg, #F0FFFF, #004C8C);
      font-family: 'Times New Roman', Times, serif;
      transform-style: preserve-3d;
      z-index: 999;

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: 6px;
      }
    }
  }
}

.item:hover {
  filter: drop-shadow(0 0 2em white);
}

.item-text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 2em;
  font-weight: 700;
  color: white;
  text-shadow: 0 0 20px rgba(0, 0, 0, 0.8);
  opacity: 0;
  transition: opacity 0.3s ease;
  z-index: 10;
  pointer-events: none;
}

.item:hover .item-text,
.item-text.show-text {
  opacity: 1;
}

.item:nth-child(1) {
  transform: rotateY(0deg) translateZ(12em);
}
.item:nth-child(2) {
  transform: rotateY(90deg) translateZ(12em);
}
.item:nth-child(3) {
  transform: rotateY(180deg) translateZ(12em);
}
.item:nth-child(4) {
  transform: rotateY(270deg) translateZ(12em);
}

.left,
.right {
  display: flex;
  font-size: 4em;
  height: 1em;
  width: 1em;
  cursor: pointer;
  color: white;
  position: absolute;
  z-index: 1000;
  text-shadow: 0 0 20px rgba(0, 0, 0, 0.5);
  transition: transform 0.2s ease;
}

.left {
  left: -2.5em;
  top: 50%;
  transform: translateY(-50%);
}

.right {
  right: -3em;
  top: 50%;
  transform: translateY(-50%);
}

.shell h3 {
  position: absolute;
  left: -3.2em;
  top: -4em;
  font-size: 2em;
  color: white;
  font-weight: 900;
  filter: drop-shadow(0 0 1em white);
  z-index: 1000;
}

.shell .icon {
  position: absolute;
  left: -10em;
  top: -8em;
  z-index: 1000;
}

/* ========== 玻璃拟态信息面板 ========== */
.info-panel {
  width: 520px;
  min-height: 280px;
  border-radius: 32px;
  background: rgba(140, 170, 210, 0.22);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 2px solid rgba(239, 241, 243, 0.45);
  box-shadow:
    0 0 22px rgba(241, 242, 243, 0.35),
    inset 0 0 20px rgba(170, 220, 255, 0.12);
  position: absolute;
  padding: 40px 44px;
  box-sizing: border-box;
  overflow: hidden;
  transform: translateY(-10em) translateX(40em);
  transition: all 0.4s ease;

  &::after {
    content: "";
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 220px;
    height: 8px;
    background: radial-gradient(ellipse, rgba(160, 220, 255, 0.7) 0%, transparent 70%);
  }

  .bottom-glow {
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 260px;
    height: 10px;
    background: radial-gradient(ellipse, rgba(130, 210, 255, 0.65) 0%, transparent 70%);
  }
}

.info-content {
  position: relative;
  z-index: 2;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.info-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 12px;
}

.info-title {
  font-size: 28px;
  font-weight: 700;
  color: #ffffff;
  text-shadow: 0 0 20px rgba(100, 200, 255, 0.3);
  letter-spacing: 1px;
}

.info-badge {
  font-size: 14px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.8);
  background: rgba(100, 200, 255, 0.2);
  border: 1px solid rgba(180, 225, 255, 0.3);
  border-radius: 20px;
  padding: 2px 16px;
  letter-spacing: 2px;
}

.info-divider {
  width: 60px;
  height: 3px;
  background: linear-gradient(90deg, rgba(100, 200, 255, 0.8), transparent);
  border-radius: 4px;
  margin-bottom: 18px;
}

.info-desc {
  font-size: 19px;
  line-height: 1.9;
  font-family: 'PingFang SC', 'Microsoft YaHei', sans-serif;
  letter-spacing: 0.5px;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  background: linear-gradient(135deg, #ffffff 30%, #7ec8f0 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

/* ========== 过渡动画 ========== */
.fade-enter-active {
  transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}
.fade-leave-active {
  transition: all 0.3s cubic-bezier(0.55, 0.085, 0.68, 0.53);
}
.fade-enter-from {
  opacity: 0;
  transform: translateY(16px) scale(0.96);
}
.fade-leave-to {
  opacity: 0;
  transform: translateY(-12px) scale(0.96);
}

/* ========== 响应式适配 ========== */
@media (max-width: 1024px) {
  .info-panel {
    width: 400px;
    min-height: 220px;
    padding: 30px 32px;
    margin-left: 30em;
    margin-top: -3em;
  }
  .info-title {
    font-size: 22px;
  }
  .info-desc {
    font-size: 15px;
    line-height: 1.7;
  }
  .shell {
    transform: translateX(5em) translateY(8em);
  }

  .accordion-container {
    gap: 12px;
    min-height: 240px;
  }
  .accordion-item {
    padding: 18px 14px 12px;
    border-radius: 16px;
  }
  .accordion-name {
    font-size: 15px;
  }
  .accordion-expanded .accordion-name {
    font-size: 18px;
  }
  .accordion-desc {
    font-size: 20px;
    line-height: 1.6;
  }
  .accordion-preview {
    font-size: 20px;
  }
}

@media (max-width: 768px) {
  .info-panel {
    width: 90%;
    min-height: 180px;
    padding: 24px 28px;
    margin-left: 0;
    margin-top: 2em;
    border-radius: 24px;
  }
  .info-title {
    font-size: 20px;
  }
  .info-desc {
    font-size: 14px;
    line-height: 1.6;
  }
  .info-badge {
    font-size: 12px;
    padding: 1px 12px;
  }
  .shell {
    width: 14em;
    height: 14em;
    transform: translateX(2em) translateY(6em);
    margin-top: 4em;

    .content .item {
      margin-top: 3em;
    }
  }
  .item:nth-child(1) {
    transform: rotateY(0deg) translateZ(12em);
  }
  .item:nth-child(2) {
    transform: rotateY(270deg) translateZ(12em);
  }
  .item:nth-child(3) {
    transform: rotateY(180deg) translateZ(12em);
  }
  .item:nth-child(4) {
    transform: rotateY(90deg) translateZ(12em);
  }
  .left,
  .right {
    font-size: 3em;
  }
  .left {
    left: -0.8em;
  }
  .right {
    right: -0.8em;
  }
  .shell h3 {
    font-size: 1.5em;
    left: -2.5em;
    top: -3em;
  }

  .accordion-container {
    flex-direction: column;
    gap: 10px;
    min-height: auto;
  }
  .accordion-item {
    min-width: 100%;
    padding: 16px 18px 12px;
    border-radius: 14px;
    flex: none;
    max-height: 64px;
    transition: max-height 0.5s ease, padding 0.5s ease;

    &.accordion-expanded {
      flex: none;
      min-width: 100%;
      max-height: 320px;
      padding: 20px 18px 16px;
    }
  }
  .accordion-header {
    font-size: 16px;
  }
  .accordion-name {
    font-size: 16px;
  }
  .accordion-expanded .accordion-name {
    font-size: 18px;
  }
  .accordion-desc {
    font-size: 20px;
    line-height: 1.7;
  }
  .accordion-preview {
    font-size: 20px;
    margin-top: 8px;
  }
  .accordion-bar {
    height: 3px;
  }
}

@media (max-width: 480px) {
  .info-panel {
    min-height: 160px;
    padding: 18px 20px;
    border-radius: 20px;
  }
  .info-title {
    font-size: 17px;
  }
  .info-desc {
    font-size: 12px;
    line-height: 1.5;
  }
  .info-badge {
    font-size: 10px;
    padding: 1px 10px;
  }
  .info-divider {
    width: 40px;
    height: 2px;
    margin-bottom: 12px;
  }
  .info-header {
    gap: 10px;
    margin-bottom: 8px;
  }
  .shell {
    width: 12em;
    height: 12em;
    transform: translateX(1em) translateY(4em);
    margin-top: 3em;

    .content .item {
      margin-top: 2.5em;
    }
  }
  .item:nth-child(1) {
    transform: rotateY(0deg) translateZ(10em);
  }
  .item:nth-child(2) {
    transform: rotateY(270deg) translateZ(10em);
  }
  .item:nth-child(3) {
    transform: rotateY(180deg) translateZ(10em);
  }
  .item:nth-child(4) {
    transform: rotateY(90deg) translateZ(10em);
  }
  .left,
  .right {
    font-size: 2.5em;
  }
  .left {
    left: -0.6em;
  }
  .right {
    right: -0.6em;
  }
  .shell h3 {
    font-size: 1.2em;
    left: -2em;
    top: -2.5em;
  }

  .accordion-item {
    padding: 12px 14px 10px;
    max-height: 54px;
    border-radius: 12px;

    &.accordion-expanded {
      max-height: 300px;
      padding: 16px 14px 14px;
    }
  }
  .accordion-header {
    font-size: 14px;
    gap: 8px;
  }
  .accordion-name {
    font-size: 14px;
  }
  .accordion-expanded .accordion-name {
    font-size: 16px;
  }
  .accordion-desc {
    font-size: 20px;
    line-height: 1.6;
  }
  .accordion-preview {
    font-size: 12px;
    margin-top: 6px;
  }
  .accordion-arrow {
    font-size: 10px;
  }
  .accordion-tag {
    font-size: 11px;
    padding: 3px 12px;
  }
  .accordion-bar {
    height: 3px;
  }
}
</style>