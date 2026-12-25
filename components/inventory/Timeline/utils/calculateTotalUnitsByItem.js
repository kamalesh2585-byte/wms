export const calculateTotalUnitsByItem = ({
  timelineData,
  timelineA,
  timelineB,
  timelineC,
}) => {
  const totalUnitsByItem = {};
  const currentTime = new Date();

  const processRow = (row) => {
    if (!Array.isArray(row)) return;

    const rowDate = new Date(`${row[0]} ${row[1]}`);
    const item = row[3];
    const qty = Number(row[5]) || 0;

    if (item === undefined || item === null || item === "") return;

    if (!totalUnitsByItem[item]) {
      totalUnitsByItem[item] = {
        totalMade: 0,
        totalRemaining: 0,
        instances: [],
      };
    }

    if (rowDate <= currentTime) {
      totalUnitsByItem[item].totalMade += qty;
      totalUnitsByItem[item].instances.push(row);
    }
  };

  const processTimeline = (timeline) => {
    if (!Array.isArray(timeline)) return;

    for (let index = 0; index < timeline.length; index++) {
      const row = timeline[index];
      processRow(row);

      if (!Array.isArray(row)) continue;
      const item = row[3];
      if (item === undefined || item === null || item === "") continue;

      for (let j = index + 1; j < timeline.length; j++) {
        if (!Array.isArray(timeline[j])) continue;
        if (timeline[j][3] === item) {
          totalUnitsByItem[item].totalRemaining +=
            Number(timeline[j][5]) || 0;
        } else {
          break;
        }
      }
    }
  };

  [timelineA, timelineB, timelineC].forEach((timeline) => {
    processTimeline(timeline);
  });

  for (const item in totalUnitsByItem) {
    const { totalMade, totalRemaining } = totalUnitsByItem[item];
    totalUnitsByItem[item].totalToBeCreated = totalMade + totalRemaining;
  }
  return totalUnitsByItem;
};
