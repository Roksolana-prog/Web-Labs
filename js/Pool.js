export class Pool {
  constructor(id, address, waterVolume, maxVisitors) {
    this.id = id;
    this.address = address;
    this.waterVolume = Number(waterVolume);
    this.maxVisitors = Number(maxVisitors);
  }
}
