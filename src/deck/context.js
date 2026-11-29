import { createContext, useContext } from 'react';

/** true on the print page: everything renders in its final state, no motion */
export const StaticCtx = createContext(false);
export const useStatic = () => useContext(StaticCtx);

/** deck controls a slide can use: { go(n), setDemo(bool), release() } */
export const DeckCtl = createContext(null);
export const useDeckCtl = () => useContext(DeckCtl);
