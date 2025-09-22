<script setup lang="ts">
import { CustomPageMeta, NavigationTheme } from '~~/types'
import { ref, onMounted, onUnmounted } from 'vue'

const active = ref<number | null>(null)
const activeHover = ref<number | null>(null)
const activeRotation = ref<number | null>(null)
const current_p = ref<number | null>(null)
const textContainer = ref<HTMLElement | null>(null)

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
    color: 'red',
    titleColor: 'text-red-600',
    icon: 'ai',
    iconColor: 'bg-red-600',
    name: '人工智能',
    desc: '学习自然语言处理(NLP)、计算机视觉(OpenCV，Object detection，Image segmentation，Matting)等方向。在这里有学长们引导你入门人工智能技术，动手实践人工智能demo。',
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
    color: 'blue',
    titleColor: 'text-blue-600',
    icon: 'web',
    iconColor: 'bg-blue-600',
    name: 'Web 开发',
    desc: 'Web 应用遍布于我们的生活当中，是目前火热的学习方向。在这里你可以跟随经验丰富的前辈们学习前后端开发，并有机会组成一个团队承接企业项目、比赛项目。',
  },
]
const box=[
  {
    name: '游戏开发',
    desc: '19级<br>学长A-金山<br>学长B-过了字节最后去腾讯<br>学长C-中科大 <br>20级<br>学长A-金山<br>学长B腾<br>学长C-cetv（希沃白板的股东公司）<br>学长D-重庆大学。',
    src: '/img/background.png'
  },{
    name: 'Web 开发',
    desc: '21级<br>学长A-快手,网易实习最后去北京深势科技<br>学长B-anker（安克创新） <br>学长C-浙大、参加腾讯犀牛鸟计划浑元模型<br>学姐A-去哪儿<br>学长D-anker。',
    src: '/img/background1.jpg'
  },{
    name: '移动开发',
    desc: '22级<br>学长A-中国东信。<br>学长B-字节.<br>学长C-anker实习。<br>学姐A-七牛云+保研ing。<br>学姐B-推免in。',
    src: '/img/background3.jpg'
  },{
    name: '人工智能',
    desc: '23级<br>学长A-百度实习。<br>学长B-金山实习。<br>学长C-自变量offer+腾讯offer。<br>24级<br>学姐A-腾讯犀牛鸟开源项目。',
    src: '/img/background4.jpg'
  }
]
const contentRef = ref<HTMLElement | null>(null)
let animationFrameId: number | null = null
onMounted(() => {
  displayTextAnimation(directions.map(dir => dir.name));
});

function displayTextAnimation(texts: string[]) {
  let index = 0;
  function animate() {
    activeRotation.value = index;
   activeHover.value=  activeRotation.value 
    index = (index + 1) % texts.length; 
    setTimeout(animate, 5000); 
    console.log(activeRotation.value);
    console.log(activeHover.value);
    console.log(activeRotation.value);
    
  }
  animate(); 

  
}
function next() {
  if (activeHover.value === null) {
    activeHover.value = directions.length - 1;
  } else {
    activeHover.value = (activeHover.value + 1) % directions.length;
  }
  activeRotation.value = activeHover.value;
}

function pre() {
  if (activeHover.value === null) {
    activeHover.value = 0;
  } else {
    activeHover.value = (activeHover.value - 1 + directions.length) % directions.length;
  }
  activeRotation.value = activeHover.value;
}
</script>

<template>
  <div >
    <div class="flex mb-4 text-white" >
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

    <div class="grid sm:grid-cols-2 gap-4">
      <div
        v-for="dir in directions"
        :key="dir.name"
        class="rounded-3xl bg-white space-y-4 p-8"
      >
        <h3
          :class="dir.titleColor"
          class="text-xl"
        >
          <span
            class="text-white iconfont p-2 rounded-full mr-2 font-normal"
            :class="['icon-' + dir.icon, `bg-${dir.color}-600`]"
          /><span class="font-semibold">{{ dir.name }}</span>
        </h3>
        <p class="text-gray-600">{{ dir.desc }}</p>
        <!-- <button 
            :class="[`bg-${dir.color}-600`, `hover:bg-${dir.color}-700`]"
            class=" px-3 py-2 rounded-lg">了解更多</button> -->
      </div>
    </div>
    <div class="shell">
      <div>
        <svg t="1757778428715" class="icon" viewBox="0 0 1068 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="9213" width="3em" height="3em"  style=" position:absolute;left: -10em;top: -8em;"><path d="M553.2394 778.224h-0.05c-7.99 0-16.092-0.08-24.08-0.231-139.472-2.679-270.492-28.227-368.938-71.938C55.6134 659.625-1.2666 597.068 0.0224 529.92c1.252-65.252 57.605-124.407 158.69-166.561 94.734-39.506 220.97-61.264 355.443-61.264 7.972 0 16.073 0.077 24.073 0.226 139.475 2.673 270.495 28.221 368.947 71.943 104.553 46.43 161.437 108.98 160.144 176.124-1.248 65.262-57.613 124.412-158.693 166.567-94.715 39.508-220.944 61.269-355.386 61.269m-39.085-431.16c-128.673 0-248.76 20.528-338.137 57.802C93.6154 439.232 45.8614 485.124 44.9814 530.786c-0.904 47.198 47.734 96.106 133.445 134.166 93.081 41.336 217.934 65.515 351.543 68.075 7.702 0.152 15.512 0.224 23.224 0.224h0.046c128.648 0 248.713-20.528 338.087-57.796 82.392-34.364 130.153-80.26 131.03-125.926 0.906-47.205-47.732-96.111-133.44-134.162-93.09-41.346-217.94-65.518-351.546-68.08a1224.355 1224.355 0 0 0-23.214-0.223" p-id="9214" fill="#7dc5eb"></path><path d="M756.9434 1005.515c-59.176 0-131.026-32.34-207.793-93.514-75.843-60.441-149.83-143.674-213.94-240.688-76.91-116.372-130.195-238.778-150.027-344.65-21.076-112.447-1.83-194.769 54.203-231.8C259.5284 81.556 283.4234 74.8 310.3924 74.8c59.177 0 131.035 32.332 207.792 93.514 75.848 60.446 149.832 143.676 213.941 240.694 76.904 116.374 130.182 238.765 150.027 344.642 21.07 112.456 1.82 194.771-54.209 231.803-20.144 13.311-44.028 20.062-71 20.062M310.3934 119.77c-18.002 0-33.549 4.246-46.209 12.614-39.39 26.032-52.073 93.829-34.802 186 18.758 100.116 69.668 216.65 143.35 328.13 61.543 93.136 132.243 172.772 204.446 230.318 67.73 53.982 131.58 83.713 179.766 83.713 18 0 33.55-4.247 46.205-12.606 39.388-26.034 52.08-93.831 34.798-186.008-18.754-100.11-69.662-216.642-143.339-328.127-61.548-93.135-132.243-172.777-204.45-230.319-67.738-53.98-131.576-83.715-179.766-83.715" p-id="9215" fill="#7dc5eb"></path><path d="M336.2474 1022.571c-21.815 0-41.914-4.884-59.874-14.774-58.847-32.38-84.69-112.869-72.783-226.66 11.211-107.126 54.414-233.438 121.658-355.652C398.6414 292.103 493.0914 178.773 584.3814 114.555c10.16-7.147 24.19-4.707 31.334 5.448 7.145 10.163 4.707 24.185-5.456 31.332-85.885 60.418-175.404 168.245-245.604 295.836-64.417 117.082-105.735 237.347-116.342 338.652-9.757 93.266 8.37 159.819 49.734 182.574 41.363 22.758 107.278 2.454 180.845-55.713 79.893-63.172 159.371-162.448 223.786-279.529 70.2-127.587 113.367-260.914 118.428-365.804 0.605-12.404 11.138-21.978 23.546-21.378 12.402 0.6 21.976 11.14 21.38 23.544-5.38 111.497-50.557 251.94-123.949 385.319-67.24 122.217-150.808 226.318-235.3 293.128-62.346 49.294-120.885 74.607-170.536 74.607" p-id="9216" fill="#7dc5eb"></path><path d="M655.3074 113.592c0 29.6 12.182 59.013 33.111 79.95 20.93 20.929 50.348 33.11 79.952 33.11 29.602 0 59.014-12.181 79.945-33.11 20.934-20.937 33.112-50.352 33.112-79.95 0-29.602-12.178-59.021-33.112-79.95C827.3854 12.717 797.9724 0.528 768.3714 0.528c-29.604 0-59.023 12.189-79.952 33.112-20.93 20.93-33.11 50.349-33.11 79.95" p-id="9217" fill="#7dc5eb"></path></svg>
        <h3>部门去向</h3>
      </div>
      <div class="content" ref="contentRef"  :style="{ transform: `rotateY(${activeRotation !== null ? activeRotation * 90 : 0}deg)` }">
        <div
          v-for="(dir, i) in box"
          :key="i"
          class="item"
          @mouseenter="activeHover  = i"
          @mouseleave="activeRotation = null"
        >
        <div class="text-center text-white text-2xl " style="writing-mode: vertical-rl;">{{ dir.name }}</div>
      </div>
    </div>
        <div class="left" @click="pre"  >❮</div>
        <div class="right" @click="next"  >❯</div>
     </div>
  <transition name="fade" mode="out-in">
      <div v-if="activeHover !== null || activeRotation !== null" class="info-panel">
        <p v-html=" activeHover !== null ? box[activeHover].desc: box[activeRotation].desc"></p>
      </div>
    </transition>
  
</div>
</template>

<style scoped lang="scss">
@import url('https://fonts.googleapis.com/css2?family=Roboto:wght@400  ;700&display=swap');
.shell {
  width: 17em;
  height:17em;
  position: relative;
  perspective: 62em;
  margin-top: 8em;
  transform-origin: center center;
  transform: translateX(10em) translateY(8em);
  z-index: 999;

  .content {
    display: flex;
    width: 100%;
    height: 100%;
    transform-origin: center center;
    transform-style: preserve-3d;
    transition: 0.5s;
    margin-left: 0.5em;
    margin-top: 8em;
    z-index: 999;
    .item {
      width: 100%;
      height: 100%;
      position: absolute;
      box-shadow: rgba(0, 0, 0, 0.3) 0px 5px 20px;
      background-size: cover;
      border-radius: 6px;
      cursor: pointer;
      -webkit-box-reflect: below 1.5em -webkit-linear-gradient(transparent 50%, rgba(255, 255, 255, 0.3));
      animation-play-state: paused;
      display: flex;
      justify-content: center;
      align-items: center;
      background: linear-gradient(180deg,     #F0FFFF    , #004C8C); 
      font-family:'Times New Roman', Times, serif;
      transform-style: preserve-3d;
      margin-top: 3em;
      z-index: 999;
    }
  }
}
.item:hover {
  filter: drop-shadow(0 0 2em white);
}
.item:nth-child(1) {
  transform: rotateY(0deg) translateZ(15em);
}
.item:nth-child(2) {
  transform: rotateY(270deg) translateZ(15em);
}
.item:nth-child(3) {
  transform: rotateY(180deg) translateZ(15em);
}
.item:nth-child(4) {
  transform: rotateY(90deg) translateZ(15em);
}
@keyframes rotate {
  0% {
    transform: rotateY(0deg);
  }
  100% {
    transform: rotateY(360deg);
  }
}
.content:hover {
  animation-play-state: paused;
}
.info-panel {
  margin-top: -5em;
  width: 32em;
  height: 18em;
  background: #192B52;
  animation: sweep 1.2s ease-out infinite;
  color: #fff;
  border-radius: 8px;
  margin-left: 42em;
  text-align: left;
  background-size: 200% 100%;
  p{
    font-size: 1.7em;
    font-family: Arial, "Helvetica Neue", Helvetica, sans-serif;
    background: linear-gradient(90deg, white, #1E90FF, #00FFFF);
    background-size: 200% 100%;
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    animation: flow 3s linear infinite;
  }
}
@keyframes sweep {
  0% {
    background-position: 150% 0;
  }
  100% {
    background-position: -50% 0;
  }
}
@keyframes flow {
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
.left,.right{
   display: flex;
   font-size: 4em;
   height: 1em;
   width: 1em;
   cursor: pointer;
}
.left{
    margin-left: -3em;
    margin-top: -2em;

}
.right{
    margin-left: 7em;
    margin-top: -1em;
}
.shell h3{
  position: absolute;
  left: -3.2em;
  top: -4em;
  font-size: 2em;
  color: white;
  font-weight: 900;
  filter: drop-shadow(0 0 1em white);
}
</style>

