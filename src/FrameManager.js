import frameData from './frameData.json';

export class FrameManager {
  constructor() {
    this.cache = new Map();
    this.loading = new Set();
  }

  getFrameCount(videoName) {
    return frameData[videoName] || 0;
  }

  getFrameUrl(videoName, index) {
    if (!frameData[videoName]) return null;
    const maxFrames = frameData[videoName];
    
    if (index < 0) index = 0;
    if (index >= maxFrames) index = maxFrames - 1;
    
    // 1-indexed for the actual file
    const paddedIndex = String(index + 1).padStart(4, '0');
    return `/optimized-frames/${videoName}/frame_${paddedIndex}.webp`;
  }

  getCacheKey(videoName, index) {
    return `${videoName}_${index}`;
  }

  preloadFrame(videoName, index) {
    const key = this.getCacheKey(videoName, index);
    if (this.cache.has(key)) return Promise.resolve(this.cache.get(key));
    if (this.loading.has(key)) return new Promise((resolve) => {
        const check = setInterval(() => {
            if (this.cache.has(key)) {
                clearInterval(check);
                resolve(this.cache.get(key));
            }
        }, 10);
    });

    this.loading.add(key);
    const url = this.getFrameUrl(videoName, index);
    if (!url) {
      this.loading.delete(key);
      return Promise.resolve(null);
    }

    return new Promise((resolve, reject) => {
      const img = new Image();
      img.src = url;
      img.decode().then(() => {
        this.cache.set(key, img);
        this.loading.delete(key);
        resolve(img);
      }).catch((e) => {
        console.warn(`[FrameManager] Failed to decode ${url} asynchronously. Falling back to onload. Error:`, e);
        img.onload = () => {
          this.cache.set(key, img);
          this.loading.delete(key);
          resolve(img);
        };
        img.onerror = (err) => {
          console.error(`[FrameManager] Failed to load ${url}:`, err);
          this.loading.delete(key);
          reject(err);
        };
      });
    });
  }

  updateWindow(videoName, currentIndex, direction = 1) {
    const totalCount = this.getFrameCount(videoName);
    if (!totalCount) return;

    // Extremely lightweight directional caching:
    // Forward (1): current + 8 next, 3 prev
    // Backward (-1): current + 3 next, 8 prev
    const forwardLookahead = direction >= 0 ? 8 : 3;
    const backwardLookahead = direction >= 0 ? 3 : 8;

    const minIndex = Math.max(0, currentIndex - backwardLookahead);
    const maxIndex = Math.min(totalCount - 1, currentIndex + forwardLookahead);

    // Evict frames strictly outside the tight bounds
    for (const [key, img] of this.cache.entries()) {
      const [vName, iStr] = key.split('_');
      const i = parseInt(iStr, 10);
      
      if (vName !== videoName || i < minIndex || i > maxIndex) {
        if (img) img.src = ""; // Free memory mapping
        this.cache.delete(key);
      }
    }

    // Prefetch logic - prioritize frames closest to current index based on direction
    const framesToLoad = [];
    if (direction >= 0) {
      for (let i = currentIndex; i <= maxIndex; i++) framesToLoad.push(i);
      for (let i = currentIndex - 1; i >= minIndex; i--) framesToLoad.push(i);
    } else {
      for (let i = currentIndex; i >= minIndex; i--) framesToLoad.push(i);
      for (let i = currentIndex + 1; i <= maxIndex; i++) framesToLoad.push(i);
    }

    for (const i of framesToLoad) {
      const key = this.getCacheKey(videoName, i);
      if (!this.cache.has(key) && !this.loading.has(key)) {
        this.preloadFrame(videoName, i);
      }
    }
  }

  getFrame(videoName, index) {
    return this.cache.get(this.getCacheKey(videoName, index)) || null;
  }
}
