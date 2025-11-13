// app/store/wallet-store.ts
import { create } from 'zustand'

type ModalType = 'deposit' | 'withdraw' | null

type WalletStore = {
  selectedToken: string
  modal: ModalType
  setToken: (token: string) => void
  openModal: (type: ModalType, token: string) => void
  closeModal: () => void
}

export const useWalletStore = create<WalletStore>((set) => ({
  selectedToken: '',
  modal: null,
  setToken: (token) => set({ selectedToken: token }),
  openModal: (type, token) => set({ modal: type, selectedToken: token }),
  closeModal: () => set({ modal: null }),
}))
