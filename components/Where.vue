<template>
  <div class="carousel-wrapper">
    <div class="shell" :class="{ 'shell-visible': shellVisible }">
      <div>
        <svg t="1757778428715" class="icon" viewBox="0 0 1068 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="9213" width="3em" height="3em">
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
      <div 
        v-if="activeHover !== null" 
        class="info-panel glass-card"
        @mouseenter="onPanelEnter"
        @mouseleave="onPanelLeave"
      >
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
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

export interface DirectionItem {
  name: string
  desc: string
  src: string
}

const props = withDefaults(defineProps<{
  data?: DirectionItem[]
  autoRotateInterval?: number
}>(), {
  data: () => [
    {
      name: '游戏开发',
      desc: '19级<br>● 去向：金山（游戏开发部门）<br><br>21级<br>● 实习：杭州某公司',
      src: '/group/game.png'
    },
    {
      name: 'Web 开发',
      desc: '19级<br>● 实习：字节跳动<br>● 去向：某研究所<br><br>20级<br>● 实习：字节跳动 → 去向：腾讯<br>● 实习：七牛云、EMQ → 去向：腾讯云智、金山办公（最终去向）<br>● 推免：西安电子科技大学<br><br>21级<br>● 实习：快手、网易有道<br>● 实习：小米、腾讯<br>● 实习：七牛云<br>● 实习：某外企企业<br>● 实习：某外企企业<br><br>22级<br>● 推免：深圳大学<br><br>23级<br>● 实习：百度+字节跳动<br>● 实习：金山+快手<br><br>24级<br>● 实习：腾讯<br>● 实习：滴滴',
      src: '/group/web.png'
    },
    {
      name: '移动开发',
      desc: '19级<br>● 去向：网易云<br><br>20级<br>● 实习：CVTE → 去向：CVTE<br><br>21级<br>● 去向：字节跳动<br><br>22级<br>● 实习：滴滴<br>● 实习：字节跳动',
      src: '/group/mobile.png'
    },
    {
      name: '人工智能',
      desc: '19级<br>● 上岸：中国科学院大学自动化研究所<br>● 上岸：浙江大学<br><br>20级<br>● 推免：重庆大学<br><br>21级<br>● 推免：浙江大学<br>● 推免：天津大学<br><br>22级<br>● 保研：浙江大学',
      src: '/group/ai.png'
    }
  ],
  autoRotateInterval: 3000
})

const box = ref<DirectionItem[]>(props.data)
const currentIndex = ref<number>(0)
const activeHover = ref<number>(0)
const shellVisible = ref<boolean>(false)
const isHovering = ref<boolean>(false)
const isManualClick = ref<boolean>(false)
const autoRotating = ref<boolean>(true)
const isPanelHover = ref(false)

let autoRotateTimer: ReturnType<typeof setInterval> | null = null
let autoRotateTimeout: ReturnType<typeof setTimeout> | null = null

// 暴露方法供父组件调用
const next = () => {
  currentIndex.value = (currentIndex.value + 1) % box.value.length
  activeHover.value = currentIndex.value
  autoRotating.value = false
  isManualClick.value = true
  restartAutoRotate()
}

const pre = () => {
  currentIndex.value = (currentIndex.value - 1 + box.value.length) % box.value.length
  activeHover.value = currentIndex.value
  autoRotating.value = false
  isManualClick.value = true
  restartAutoRotate()
}

const handleMouseEnter = (index: number) => {
  isHovering.value = true
  activeHover.value = index
  autoRotating.value = false
  currentIndex.value = index
}

const handleMouseLeave = () => {
  isHovering.value = false
  activeHover.value = currentIndex.value
  if (!isManualClick.value) {
    autoRotating.value = true
  } else {
    restartAutoRotate()
  }
}

// 信息面板鼠标进入
const onPanelEnter = () => {
  isPanelHover.value = true
}
// 信息面板鼠标离开
const onPanelLeave = () => {
  isPanelHover.value = false
}

const restartAutoRotate = () => {
  if (autoRotateTimer) {
    clearInterval(autoRotateTimer)
    autoRotateTimer = null
  }
  if (autoRotateTimeout) {
    clearTimeout(autoRotateTimeout)
  }
  autoRotateTimeout = setTimeout(() => {
    autoRotating.value = true
    isManualClick.value = false
    if (autoRotateTimer) {
      clearInterval(autoRotateTimer)
    }
    autoRotateTimer = setInterval(() => {
      // 面板悬浮时不旋转
      if (autoRotating.value && !isHovering.value && !isPanelHover.value) {
        currentIndex.value = (currentIndex.value + 1) % box.value.length
        activeHover.value = currentIndex.value
      }
    }, props.autoRotateInterval)
  }, 5000)
}

const startAutoRotate = () => {
  if (autoRotateTimer) {
    clearInterval(autoRotateTimer)
  }
  autoRotateTimer = setInterval(() => {
    // 面板悬浮时不旋转
    if (autoRotating.value && !isHovering.value && !isManualClick.value && !isPanelHover.value) {
      currentIndex.value = (currentIndex.value + 1) % box.value.length
      activeHover.value = currentIndex.value
    }
  }, props.autoRotateInterval)
}

// 设置当前索引（外部控制）
const setCurrentIndex = (index: number) => {
  if (index >= 0 && index < box.value.length) {
    currentIndex.value = index
    activeHover.value = index
  }
}

// 获取当前数据
const getCurrentData = () => {
  return box.value[currentIndex.value]
}

// 获取所有数据
const getAllData = () => {
  return box.value
}

// 更新数据
const updateData = (newData: DirectionItem[]) => {
  box.value = newData
  if (currentIndex.value >= newData.length) {
    currentIndex.value = 0
    activeHover.value = 0
  }
}

onMounted(() => {
  setTimeout(() => {
    shellVisible.value = true
  }, 50)
  startAutoRotate()
})

onUnmounted(() => {
  if (autoRotateTimer) {
    clearInterval(autoRotateTimer)
    autoRotateTimer = null
  }
  if (autoRotateTimeout) {
    clearTimeout(autoRotateTimeout)
    autoRotateTimeout = null
  }
})

defineExpose({
  next,
  pre,
  setCurrentIndex,
  getCurrentData,
  getAllData,
  updateData,
  currentIndex,
  box
})
</script>

<style scoped lang="scss">
/* ========== 3D 轮播容器 ========== */
.carousel-wrapper {
  position: relative;
  min-height: 32em;
  margin-bottom: 4em;
}

.shell {
  width: 12em;
  height: 16em;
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
    margin-left: -1.5em;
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
  transform: rotateY(0deg) translateZ(10em);
}
.item:nth-child(2) {
  transform: rotateY(90deg) translateZ(10em);
}
.item:nth-child(3) {
  transform: rotateY(180deg) translateZ(10em);
}
.item:nth-child(4) {
  transform: rotateY(270deg) translateZ(10em);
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
  right: -2em;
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
  background: rgba(20, 50, 80, 0.55);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 2px solid rgba(239, 241, 243, 0.35);
  box-shadow:
    0 0 22px rgba(241, 242, 243, 0.25),
    inset 0 0 20px rgba(170, 220, 255, 0.08);
  position: absolute;
  padding: 40px 44px;
  box-sizing: border-box;
  overflow: hidden;
  transform: translateY(-10em) translateX(35em);
  transition: all 0.4s ease;

  &::after {
    content: "";
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 220px;
    height: 6px;
    background: radial-gradient(ellipse, rgba(160, 220, 255, 0.6) 0%, transparent 70%);
  }

  .bottom-glow {
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 260px;
    height: 10px;
    background: radial-gradient(ellipse, rgba(130, 210, 255, 0.5) 0%, transparent 70%);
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
  color: #ffffff;
  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.3);
  display: flex;
  gap: 2px 24px;
  max-height: 280px;
  overflow-y: auto;
  padding-right: 4px;

  &::-webkit-scrollbar {
    width: 4px;
  }
  &::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.08);
    border-radius: 4px;
  }
  &::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.3);
    border-radius: 4px;
  }

  &:has(br:only-child) {
    text-align: center;
  }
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
    transform: translateY(-10em) translateX(28em);
  }
  .info-title {
    font-size: 22px;
  }
  .info-desc {
    font-size: 15px;
    line-height: 1.7;
    gap: 2px 16px;
    max-height: 220px;
  }
  .shell {
    transform: translateX(5em) translateY(8em);
  }
}

@media (max-width: 768px) {
  .carousel-wrapper {
    min-height: 28em;
  }

  .info-panel {
    width: 60%;
    min-height: 180px;
    padding: 24px 28px;
    position: relative;
    transform: translateY(-10em) translateX(15em);
    margin: 20px auto 0;
    border-radius: 24px;
    left: auto;
    right: auto;
    top: auto;
  }
  .info-title {
    font-size: 20px;
  }
  .info-desc {
    font-size: 14px;
    line-height: 1.6;
    gap: 2px 12px;
    max-height: 180px;
  }
  .info-badge {
    font-size: 12px;
    padding: 1px 12px;
  }

  .shell {
    width: 14em;
    height: 14em;
    transform: translateX(50%) translateY(4em);
    margin-top: 4em;
    margin-left: -7em;

    .content .item {
      margin-top: 3em;
    }

    .left {
      left: -2.5em;
    }
    .right {
      right: -2.5em;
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
    font-size: 3em;
  }
  .shell h3 {
    font-size: 1.5em;
    left: -2.5em;
    top: -3em;
  }
}

@media (max-width: 480px) {
  .carousel-wrapper {
    min-height: 24em;
  }

  .info-panel {
    min-height: 160px;
    padding: 18px 20px;
    border-radius: 20px;
    width: 95%;
    margin: 16px auto 0;
  }
  .info-title {
    font-size: 17px;
  }
  .info-desc {
    font-size: 12px;
    line-height: 1.5;
    gap: 0px 8px;
    max-height: 150px;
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
    transform: translateX(50%) translateY(3em);
    margin-left: -6em;
    margin-top: 3em;

    .content .item {
      margin-top: 2.5em;
    }

    .left {
      left: -2em;
    }
    .right {
      right: -2em;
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
  .shell h3 {
    font-size: 1.2em;
    left: -2em;
    top: -2.5em;
  }
}
</style>
