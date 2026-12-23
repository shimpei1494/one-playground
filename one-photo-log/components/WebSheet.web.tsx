import type { SheetPresentationProps } from 'one'
import * as UI from 'one/ui'

export function WebSheet({ open, onOpenChange, children }: SheetPresentationProps) {
  return (
    <UI.Dialog.Root open={open} onOpenChange={onOpenChange} presentation="adaptive">
      <UI.Dialog.Viewport className="dialog-viewport">
        <UI.Dialog.Backdrop className="dialog-backdrop" />
        <UI.Dialog.Popup aria-label="新しい記録" className="dialog-popup">{children}</UI.Dialog.Popup>
      </UI.Dialog.Viewport>
    </UI.Dialog.Root>
  )
}
