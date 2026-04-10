<template>
  <router-view />
</template>

<style>
/* 全局样式 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  font-size: 16px;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* 深色主题 */
html.dark {
  color-scheme: dark;
}

html.dark body {
  background-color: #121212;
}

/* 滚动条样式 */
::-webkit-scrollbar {
  width: 4px;
  height: 4px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.2);
  border-radius: 2px;
}

html.dark ::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.2);
}

/* Vant 深色主题适配 */
html.dark {
  --van-background: #121212;
  --van-background-2: #1e1e1e;
  --van-text-color: #ffffff;
  --van-text-color-2: #a0a0a0;
  --van-text-color-3: #666666;
  --van-border-color: #333333;
  --van-cell-background: #1e1e1e;
}
</style>
