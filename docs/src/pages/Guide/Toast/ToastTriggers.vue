<script setup>
import { Button, ToastService } from '@darthsaul/vue-component-library-ui'

const toastStore = ToastService()

const showInfo = () =>
  toastStore.info({ title: 'Toast Title', text: 'Toast message', closable: true })

const showWarning = () =>
  toastStore.warning({ title: 'Toast Title', text: 'Toast message', closable: true })

const showSuccess = () =>
  toastStore.success({ title: 'Saved', text: 'Your changes were saved.' })

const showError = () =>
  toastStore.error({ title: 'Something went wrong', text: 'Please try again.', closable: true })

// Stands in for a network request.
const save = () => new Promise((resolve) => setTimeout(resolve, 800))

// Called after an await, where Vue's injection context is gone. A Pinia store
// resolved here would need the active pinia; the composable needs nothing.
async function saveThenToast() {
  await save()
  ToastService().success({ title: 'Saved after await', text: 'Queued once the request resolved.' })
}
</script>

<template>
  <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
    <Button @click="showInfo">Info</Button>
    <Button @click="showWarning">Warning</Button>
    <Button @click="showSuccess">Success</Button>
    <Button @click="showError">Error</Button>
    <Button variant="secondary" @click="saveThenToast">Save, then toast</Button>
  </div>
</template>
