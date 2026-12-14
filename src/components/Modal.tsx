import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogTitle,
} from '@ui-sdk/react/dialog';
import type { ReactNode } from 'react';

export interface ModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}

export function Modal({ open, title, onClose, children }: ModalProps) {
  if (!open) return null;
  return (
    <Dialog
      open
      onOpenChange={(next: boolean) => {
        if (!next) onClose();
      }}
    >
      <DialogBackdrop />
      <DialogContent className="modal">
        <div className="modal__header">
          <DialogTitle className="modal__title">{title}</DialogTitle>
          <DialogClose className="modal__close" aria-label="Close">
            <span aria-hidden="true">✕</span>
          </DialogClose>
        </div>
        <div className="modal__body">{children}</div>
      </DialogContent>
    </Dialog>
  );
}