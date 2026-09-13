<script setup lang="ts">
import { CustomPageMeta, NavigationTheme } from '~~/types'
import { ref, onMounted } from 'vue'
import Reward from '~/components/Reward.vue'
import Where from '~/components/Where.vue'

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
          {{ dir.desc.slice(0, 60) }}{{ dir.desc.length > 60 ? '...' : '' }}
        </p>

        <!-- 完整描述（展开时显示） -->
        <div class="accordion-body">
          <p class="accordion-desc">{{ dir.desc }}</p>
        </div>

        <!-- 底部装饰条 -->
        <div class="accordion-bar" :class="`bg-${dir.color}-500`"></div>
      </div>
    </div>

    <!-- 部门去向 3D 轮播 -->
    <where/>
    <Reward/>
  </div>
</template>

<style scoped lang="scss">
/* ========== 手风琴样式 ========== */
.accordion-container {
  display: flex;
  gap: 16px;
  margin-bottom: 40px;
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
    flex: 2;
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
  font-size: 23px;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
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
.bg-yellow-500 { background: #eab308; }
.bg-blue-500 { background: #3b82f6; }
.bg-green-500 { background: #22c55e; }
.bg-red-500 { background: #ef4444; }

/* ========== 响应式适配 ========== */
@media (max-width: 1024px) {
  .accordion-container {
    gap: 12px;
    min-height: auto;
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
    font-size: 16px;
    line-height: 1.6;
  }
  .accordion-preview {
    font-size: 15px;
  }
}

@media (max-width: 768px) {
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
      min-height: 200px;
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
    font-size: 17px;
    line-height: 1.7;
  }
  .accordion-preview {
    font-size: 17px;
    margin-top: 8px;
  }
  .accordion-bar {
    height: 3px;
  }
}

@media (max-width: 480px) {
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
    font-size: 15px;
    line-height: 1.6;
  }
  .accordion-preview {
    font-size: 15px;
    margin-top: 6px;
  }
  .accordion-arrow {
    font-size: 10px;
  }
  .accordion-bar {
    height: 3px;
  }
}
</style>