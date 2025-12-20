<template>
  <view v-if="visible" class="toast-container" :class="type">
    <text v-if="icon" class="toast-icon">{{ icon }}</text>
    <text class="toast-message">{{ message }}</text>
  </view>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  message: {
    type: String,
    default: ''
  },
  type: {
    type: String,
    default: 'info' // info, success, error, warning
  },
  duration: {
    type: Number,
    default: 2000
  },
  show: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close'])

const visible = ref(false)

const icons = {
  info: 'ℹ️',
  success: '✅',
  error: '❌',
  warning: '⚠️'
}

const icon = ref(icons[props.type] || '')

watch(() => props.show, (val) => {
  if (val) {
    visible.value = true
    icon.value = icons[props.type] || ''

    if (props.duration > 0) {
      setTimeout(() => {
        visible.value = false
        emit('close')
      }, props.duration)
    }
  } else {
    visible.value = false
  }
}, { immediate: true })
</script>

<style lang="scss" scoped>
.toast-container {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  padding: 24rpx 48rpx;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  z-index: 9999;
  animation: fadeIn 0.2s ease;

  &.info {
    background: rgba(0, 0, 0, 0.8);
    color: #fff;
  }

  &.success {
    background: rgba(76, 175, 80, 0.95);
    color: #fff;
  }

  &.error {
    background: rgba(244, 67, 54, 0.95);
    color: #fff;
  }

  &.warning {
    background: rgba(255, 152, 0, 0.95);
    color: #fff;
  }

  .toast-icon {
    font-size: 36rpx;
    margin-right: 16rpx;
  }

  .toast-message {
    font-size: 28rpx;
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.9);
  }
  to {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }
}
</style>
