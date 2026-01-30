// Activity Selection Problem

function activitySelection(activities) {
  // Sort activities by finish time
  activities.sort((a, b) => a.finish - b.finish);

  const selected = [activities[0]];
  let lastFinish = activities[0].finish;

  for (let i = 1; i < activities.length; i++) {
    if (activities[i].start >= lastFinish) {
      selected.push(activities[i]);
      lastFinish = activities[i].finish;
    }
  }

  return selected;
}

module.exports = activitySelection;
