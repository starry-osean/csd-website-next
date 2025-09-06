<script setup lang="ts">
import { CustomPageMeta, NavigationTheme } from '~~/types'
import { ref, onMounted,nextTick } from 'vue'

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
    src: '/img/background.png'
  },
  {
    color: 'blue',
    titleColor: 'text-blue-600',
    icon: 'web',
    iconColor: 'bg-blue-600',
    name: 'Web 开发',
    desc: 'Web 应用遍布于我们的生活当中，是目前火热的学习方向。在这里你可以跟随经验丰富的前辈们学习前后端开发，并有机会组成一个团队承接企业项目、比赛项目。',
    src: '/img/borad.jpg'
  },
  {
    color: 'green',
    titleColor: 'text-green-600',
    icon: 'android',
    iconColor: 'bg-green-600',
    name: '移动开发',
    desc: '精通移动设备的应用开发，具有很强的实用性。在这里，你可以学到主流的移动开发技术并用来解决很多日常需求，快来一起开发你的专属应用，一起把技术装进口袋吧。',
    src: '/img/borad.jpg'
  },
  {
    color: 'red',
    titleColor: 'text-red-600',
    icon: 'ai',
    iconColor: 'bg-red-600',
    name: '人工智能',
    desc: '学习自然语言处理(NLP)、计算机视觉(OpenCV，Object detection，Image segmentation，Matting)等方向。在这里有学长们引导你入门人工智能技术，动手实践人工智能demo。',
    src: '/img/borad.jpg'
  },
]
const box=[
  {
    name: '游戏开发',
    desc: '在这个组里，你将学习如何运用引擎进行游戏开发。你可以学习游戏引擎开发/复刻自己心仪游戏，参加很多游戏设计比赛，制作独立游戏，去 BAT 大厂制作游戏。',
    src: '/img/background.png'
  },{
    name: 'Web 开发',
    desc: 'Web 应用遍布于我们的生活当中，是目前火热的学习方向。在这里你可以跟随经验丰富的前辈们学习前后端开发，并有机会组成一个团队承接企业项目、比赛项目。',
    src: '/img/borad.jpg'
  },{
    name: '移动开发',
    desc: '精通移动设备的应用开发，具有很强的实用性。在这里，你可以学到主流的移动开发技术并用来解决很多日常需求，快来一起开发你的专属应用，一起把技术装进口袋吧。',
    src: '/img/borad.jpg'
  },{
    name: '人工智能',
    desc: '学习自然语言处理(NLP)、计算机视觉(OpenCV，Object detection，Image segmentation，Matting)等方向。在这里有学长们引导你入门人工智能技术，动手实践人工智能demo。',
    src: '/img/borad.jpg'
  }
]
const currentSlide = ref(0)

function Click_DOT(index: number) {
  currentSlide.value = index;
 box.forEach((_, i) => {
    if (i !== index) {
      document.querySelector(`.items:nth-child(${i+1}) `)?.classList.remove('active');
      document.querySelector(`.items:nth-child(${i+1}) .content`)?.classList.remove('active');
    }
  });
  document.querySelector(`.items:nth-child(${index+1})`)?.classList.add('active');
  document.querySelector(`.items:nth-child(${index+1}) .content`)?.classList.add('active');
  
}
function rotateArray() {
  const firstElement = box.shift()!;
  box.push(firstElement); 
  
}
const prev = () => {
  rotateArray();
  if (currentSlide.value === box.length - 1) {
    currentSlide.value = 0;
  }else if(currentSlide.value<=2||currentSlide.value>0){
    currentSlide.value += 1;
  }
  currentSlide.value-=1;
  showContent(currentSlide.value);
  console.log('b', currentSlide.value);
  console.log('ha', box);
};

const next = () => {
  rotateArray()
  if (currentSlide.value === box.length - 1) {
    currentSlide.value = 0;
  }else if(currentSlide.value<=2||currentSlide.value>0){
    currentSlide.value += 1;
  }
  currentSlide.value-=1;
  console.log(currentSlide.value);
  
  showContent(currentSlide.value);
};

function showContent(index: number) {
  box.forEach((_, i) => {
    if (i !== index) {
      document.querySelector(`.items:nth-child(${i+1}) `)?.classList.remove('active');
      document.querySelector(`.items:nth-child(${i+1}) .content`)?.classList.remove('active');
    }
  });
  document.querySelector(`.items:nth-child(${index+1})`)?.classList.add('active');
  document.querySelector(`.items:nth-child(${index+1}) .content`)?.classList.add('active');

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
        class="sm:block hidden aspect-[4/3]"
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
      </div>
    </div>
    <div class="box">
      <div id="slide">
          <div class="items" v-for="(item, index) in box" :key="index" :class="{ active: index ===0}">
            <img :src="item.src" :class="{ active: index === 0}">
            <div class="content" :class="{ active: index ===0 }">
              <div class="name">{{ item.name }}</div>
              <div class="des">{{ item.desc }}</div>
            </div>
          </div>
          <div>
               <ul class="dots">
                <li
                  v-for="(dot, idx) in box"
                  :key="idx"
                  @click="Click_DOT(idx)"
                   :class="{ active: currentSlide === idx }"
                >
                </li>
              
          </ul>
          </div>
          <button type="button" @click="prev" class="left">❮</button>
          <button type="button" @click="next" class="right">❯</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.box {
  position: relative;
  width: 1000px;
  height: 600px;
  margin: 0 auto;
  margin-top: 100px;
  justify-content: center;
  align-items: center;
}
.items {
  width: 100%;
  height: 600px;
  position: absolute;
  top: 50%;
  transform: translateY(-50%) translateX(-25%);
  transition: 0.5s;
}
.items.active {
  display: block;
}
.items  img {
  width: 300px;
  display: block;
  height: 300px;
  border-radius: 10px;
  display: inline-block;
  position: absolute;
  top: 50%;
  transform: translateY(-20%);
  margin-left: 1px;
  transition: transform 1s ease;
}
.items.active img {
  transform:   translateY(-20%);
}
.items:nth-child(1) img{
  top: 0 ;
  left: 0;
  width: 1000px;
  height: 600px ;
  transform: translateX(0) ;
  transition: left 0.5s ease, transform 1s ease;
}
.items:nth-child(1) .content{
  display: block;
}
.items:nth-child(2) img{
 left: 800px;
}
.items:nth-child(3) img{
 left: 1200px;
}
.items:nth-child(4) img{
 left: 1600px;
}
.items:nth-child(1) .content{
    position: absolute;
}
.items .content{
  width: 600px;
  position: absolute;
  left: 40px;
  height: 600px;
  top: 30%;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  color: black;
  display: none;
  transform: translateY(-10%) ;
  animation: showContent 1s ease-in-out;
  opacity: 0;
}
.items.active .content {
  display: block;
  opacity: 1;
  transform: translateY(0);
}
@keyframes showContent{
  from{
    opacity: 0;
    transform: translateY(0px);
    filter: blur(200px);
  }to{
    opacity: 1;
    transform: translateY(0);
    filter: blur(0);
  }
}
.items .name{
font-size: 100px;
font-weight: bold;
animation: showContent 1s ease-in-out;
}
.items .des{
    margin: 20px;
   animation: showContent 1s ease-in-out;
}
.dots {
position: absolute;
bottom: 10px;
width: 100%;
text-align: center;
list-style: none;
padding: 0;
margin: 0;
left: -260px;
}
.dots li {
display: inline-block;
width: 10px;
height: 10px;
margin: 0 5px;
border-radius: 50%;
background-color: #ccc;
cursor: pointer;
}
.dots li.active {
background-color: #333;
}
button {
position: absolute;
bottom: -60px;
background-color: rgba(0, 0, 0, 0.5);
color: white;
border: none;
padding: 10px;
cursor: pointer;
left: 200px;
}
button:focus {
outline: none;
}
button:active {
transform: scale(0.9);
}
.left {
margin-right: 40px;
z-index: 999;
}
.right {
margin-left: 40px;
z-index: 999;
}
</style>