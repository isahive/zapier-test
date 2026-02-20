export type TakeoffJson = {
  walls_area_m2: number;
  floor_area_m2: number;
  doors_count: number;
  windows_count: number;
};

export function generateMockTakeoff(): TakeoffJson {
  return {
    walls_area_m2: 120,
    floor_area_m2: 85,
    doors_count: 6,
    windows_count: 4,
  };
}
