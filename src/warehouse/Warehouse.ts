export interface FigureMetrics {
  area: number;
  perimeter?: number;
  volume?: number;
}

export class Warehouse {
  private static instance: Warehouse;
  private metrics: Map<string, FigureMetrics> = new Map();

  private constructor() {}

  static getInstance(): Warehouse {
    if (!Warehouse.instance) {
      Warehouse.instance = new Warehouse();
    }
    return Warehouse.instance;
  }

  setMetrics(id: string, metrics: FigureMetrics): void {
    this.metrics.set(id, metrics);
  }

  getMetrics(id: string): FigureMetrics | undefined {
    return this.metrics.get(id);
  }

  getAllMetrics(): [string, FigureMetrics][] {
    return Array.from(this.metrics.entries());
  }
}
