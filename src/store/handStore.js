import { create } from "zustand";

export const useHandStore = create((set) => ({
  leftHand: null,
  rightHand: null,

  setHands: (leftHand, rightHand) =>
    set({
      leftHand,
      rightHand,
    }),
}));