<script setup lang="ts">
const v: any = "33";
</script>

<template>
  <div>
    <p class="text">Footer {{ v }}</p>
    <Icon class="icon" name="mdi:github" size="24" color="black" />
  </div>
</template>

<style scoped lang="scss">
.text {
  font-family: "Din Pro", sans-serif;
  font-weight: 400;
}
</style>
