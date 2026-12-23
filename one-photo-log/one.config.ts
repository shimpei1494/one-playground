import type { OneProjectOptions } from 'one'

export default {
  app: { name: 'PhotoLog', scheme: 'photolog' },
  web: { defaultRenderMode: 'spa' },
  native: {
    app: {
      imagePicker: { camera: '記録に付ける写真を撮影します。' },
      ios: { bundleId: 'com.example.onephotolog' },
    },
  },
} satisfies OneProjectOptions
