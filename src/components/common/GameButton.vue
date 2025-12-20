<template>
  <button
    class="game-button"
    :class="[type, size, { disabled, loading }]"
    :disabled="disabled || loading"
    @click="handleClick"
  >
    <view v-if="loading" class="loading-spinner"></view>
    <text v-if="icon && !loading" class="button-icon">{{ icon }}</text>
    <text class="button-text"><slot></slot></text>
  </button>
</template>

<script setup>
import { playSound } from '@/utils/audio'

const props = defineProps({
  type: {
    type: String,
    default: 'primary' // primary, secondary, success, danger, outline
  },
  size: {
    type: String,
    default: 'medium' // small, medium, large
  },
  icon: {
    type: String,
    default: ''
  },
  disabled: {
    type: Boolean,
    default: false
  },
  loading: {
    type: Boolean,
    default: false
  },
  sound: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['click'])

function handleClick(e) {
  if (props.disabled || props.loading) return
  if (props.sound) {
    playSound('click')
  }
  emit('click', e)
}
</script>

<style lang="scss" scoped>
.game-button {
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 40rpx;
  font-weight: bold;
  transition: all 0.2s;

  &::after {
    border: none;
  }

  &:active:not(.disabled) {
    transform: scale(0.98);
    opacity: 0.9;
  }

  // 类型
  &.primary {
    background: linear-gradient(135deg, #6B5CE7, #8B7CF7);
    color: #fff;
  }

  &.secondary {
    background: linear-gradient(135deg, #4ECDC4, #44B8AB);
    color: #fff;
  }

  &.success {
    background: linear-gradient(135deg, #4CAF50, #66BB6A);
    color: #fff;
  }

  &.danger {
    background: linear-gradient(135deg, #FF6B6B, #FF8B8B);
    color: #fff;
  }

  &.outline {
    background: transparent;
    border: 2rpx solid #6B5CE7;
    color: #6B5CE7;
  }

  // 尺寸
  &.small {
    height: 64rpx;
    padding: 0 32rpx;
    font-size: 26rpx;
  }

  &.medium {
    height: 88rpx;
    padding: 0 48rpx;
    font-size: 30rpx;
  }

  &.large {
    height: 100rpx;
    padding: 0 64rpx;
    font-size: 34rpx;
  }

  // 状态
  &.disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &.loading {
    opacity: 0.8;
  }

  .button-icon {
    margin-right: 12rpx;
    font-size: 1.2em;
  }

  .loading-spinner {
    width: 32rpx;
    height: 32rpx;
    border: 4rpx solid rgba(255, 255, 255, 0.3);
    border-top-color: #fff;
    border-radius: 50%;
    margin-right: 12rpx;
    animation: spin 0.8s linear infinite;
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
