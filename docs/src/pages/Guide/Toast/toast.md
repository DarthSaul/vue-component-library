<script setup>
import ToastTriggers from './ToastTriggers.vue'
import ToastQueueStatus from './ToastQueueStatus.vue'
</script>

# Toast

Short messages that appear over the page and dismiss themselves.

## Import

```js
import { CnbToast, ToastService } from '@darthsaul/vue-component-library'
import '@darthsaul/vue-component-library/css/Toast'
```

## Setup

Mount `CnbToast` once, in `App.vue`:

```html
<CnbToast />
```

## Basic usage

```js
const toastStore = ToastService()

toastStore.info({ title: 'Toast Title', text: 'Toast message', closable: true })
toastStore.warning({ title: 'Toast Title', text: 'Toast message', closable: true })
```

<ToastTriggers />

## Shared queue

`ToastService()` returns the same object on every call, so separate components
queue into one list. This component reads the count and adds its own toasts:

<ToastQueueStatus />
