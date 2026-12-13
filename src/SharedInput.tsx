import {useSyncExternalStore} from 'react';
import {createInputSource} from './input-source.mjs';
export const inputSource=createInputSource(()=>navigator.getGamepads?.()||[],()=>performance.now());
export function useRawInput(){return useSyncExternalStore(inputSource.subscribe,inputSource.getSnapshot)}
export function startInputSource(){inputSource.poll();const id=setInterval(()=>inputSource.poll(),50);return()=>clearInterval(id)}
