export interface ObservableFigure {
  id: string;
  subscribeWarehouse(): void;
  notifyWarehouse(): void;
}