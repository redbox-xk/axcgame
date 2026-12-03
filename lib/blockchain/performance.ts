// PERFORMANCE ENGINE - Fast Mode, Caching, Optimization
export interface CacheEntry {
  data: any
  timestamp: number
  ttl: number
}

export class PerformanceEngine {
  private cache: Map<string, CacheEntry> = new Map()
  private readonly maxCacheSize = 10000
  private readonly defaultTTL = 60000 // 1 minute
  private queryMetrics: Map<string, number[]> = new Map() // Query name -> response times

  public fastModeEnabled = true

  public cacheGet(key: string): any | undefined {
    const entry = this.cache.get(key)
    if (!entry) return undefined

    if (Date.now() - entry.timestamp > entry.ttl) {
      this.cache.delete(key)
      return undefined
    }

    return entry.data
  }

  public cacheSet(key: string, data: any, ttl: number = this.defaultTTL): void {
    // Implement LRU eviction if cache is full
    if (this.cache.size >= this.maxCacheSize) {
      const firstKey = this.cache.keys().next().value
      if (firstKey !== undefined) {
        this.cache.delete(firstKey)
      }
    }

    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      ttl,
    })
  }

  public cacheClear(): void {
    this.cache.clear()
  }

  public getCacheStats(): { size: number; maxSize: number; hitRate: number } {
    return {
      size: this.cache.size,
      maxSize: this.maxCacheSize,
      hitRate: (this.cache.size / this.maxCacheSize) * 100,
    }
  }

  public memoize<T>(fn: (...args: any[]) => T, cacheKey: string, ttl?: number): T {
    const cached = this.cacheGet(cacheKey)
    if (cached !== undefined) {
      return cached
    }

    const result = fn()
    this.cacheSet(cacheKey, result, ttl)
    return result
  }

  public async memoizeAsync<T>(
    fn: (...args: any[]) => Promise<T>,
    cacheKey: string,
    ttl?: number,
  ): Promise<T> {
    const cached = this.cacheGet(cacheKey)
    if (cached !== undefined) {
      return cached
    }

    const result = await fn()
    this.cacheSet(cacheKey, result, ttl)
    return result
  }

  public measureQuery(queryName: string, startTime: number): void {
    const duration = Date.now() - startTime
    const metrics = this.queryMetrics.get(queryName) || []
    metrics.push(duration)

    if (metrics.length > 1000) {
      metrics.shift()
    }

    this.queryMetrics.set(queryName, metrics)
  }

  public getQueryMetrics(queryName: string): {
    avg: number
    min: number
    max: number
    p95: number
    p99: number
  } {
    const metrics = this.queryMetrics.get(queryName) || []
    if (metrics.length === 0) {
      return { avg: 0, min: 0, max: 0, p95: 0, p99: 0 }
    }

    const sorted = [...metrics].sort((a, b) => a - b)
    const avg = metrics.reduce((a, b) => a + b, 0) / metrics.length
    const p95Index = Math.floor(sorted.length * 0.95)
    const p99Index = Math.floor(sorted.length * 0.99)

    return {
      avg,
      min: sorted[0],
      max: sorted[sorted.length - 1],
      p95: sorted[p95Index],
      p99: sorted[p99Index],
    }
  }

  public getSystemMetrics(): {
    cacheHealth: number
    avgQueryTime: number
    systemLoad: string
    uptime: number
  } {
    let totalTime = 0
    let totalQueries = 0

    this.queryMetrics.forEach((metrics) => {
      totalTime += metrics.reduce((a, b) => a + b, 0)
      totalQueries += metrics.length
    })

    const avgQueryTime = totalQueries > 0 ? totalTime / totalQueries : 0

    return {
      cacheHealth: (this.cache.size / this.maxCacheSize) * 100,
      avgQueryTime,
      systemLoad: avgQueryTime > 100 ? 'high' : avgQueryTime > 50 ? 'medium' : 'low',
      uptime: (typeof process !== 'undefined' && process.uptime) ? process.uptime() : 0,
    }
  }

  public optimizeBatchOperation<T>(items: T[], batchSize: number = 100): T[][] {
    const batches: T[][] = []
    for (let i = 0; i < items.length; i += batchSize) {
      batches.push(items.slice(i, i + batchSize))
    }
    return batches
  }

  public async executeBatchAsync<T, R>(
    items: T[],
    fn: (item: T) => Promise<R>,
    batchSize: number = 100,
  ): Promise<R[]> {
    const batches = this.optimizeBatchOperation(items, batchSize)
    const results: R[] = []

    for (const batch of batches) {
      const batchResults = await Promise.all(batch.map(fn))
      results.push(...batchResults)
    }

    return results
  }

  public enableFastMode(): void {
    this.fastModeEnabled = true
    // Reduce TTL for faster updates
    this.cache.forEach((entry) => {
      entry.ttl = Math.max(5000, entry.ttl / 2)
    })
  }

  public disableFastMode(): void {
    this.fastModeEnabled = false
  }

  public isFastModeEnabled(): boolean {
    return this.fastModeEnabled
  }

  public optimizeMemory(): void {
    // Remove half of oldest entries if cache is getting full
    if (this.cache.size > this.maxCacheSize * 0.9) {
      const entriesToRemove = Math.floor(this.maxCacheSize * 0.25)
      let removed = 0

      for (const [key] of this.cache) {
        if (removed >= entriesToRemove) break
        this.cache.delete(key)
        removed++
      }
    }
  }

  public getPerformanceReport(): string {
    const metrics = this.getSystemMetrics()
    return `
      Cache Health: ${metrics.cacheHealth.toFixed(2)}%
      Avg Query Time: ${metrics.avgQueryTime.toFixed(2)}ms
      System Load: ${metrics.systemLoad}
      Uptime: ${(metrics.uptime / 60).toFixed(2)}m
      Fast Mode: ${this.fastModeEnabled ? 'ENABLED' : 'DISABLED'}
    `
  }
}

export const performanceEngine = new PerformanceEngine()
performanceEngine.enableFastMode()
