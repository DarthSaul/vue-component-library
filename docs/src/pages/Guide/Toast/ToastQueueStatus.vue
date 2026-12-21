<script setup>
import { Button, ToastService } from '@darthsaul/vue-component-library-ui'

// A second, unrelated component: it gets the same object as ToastTriggers, so
// it sees that component's toasts and queues into the same list.
const toastStore = ToastService()

const notify = () =>
  toastStore.info({ title: 'From the second component', text: 'Same queue, different caller.', closable: true })
</script>

<template>
  <div style="display: flex; align-items: center; flex-wrap: wrap; gap: 0.75rem;">
    <Button @click="notify">Toast from here</Button>
    <Button variant="secondary" @click="toastStore.$reset()">Clear all</Button>
    <span>Toasts in queue: <strong data-test="queue-count">{{ toastStore.toasts.length }}</strong></span>
  </div>
</template>
