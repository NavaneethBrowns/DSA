// Job Sequencing Problem

function jobSequencing(jobs) {
  // Sort jobs by profit in descending order
  jobs.sort((a, b) => b.profit - a.profit);

  // Find maximum deadline
  const maxDeadline = Math.max(...jobs.map(job => job.deadline));

  // Initialize slots
  const slots = new Array(maxDeadline).fill(null);
  const selectedJobs = [];
  let totalProfit = 0;

  // Schedule jobs
  for (let job of jobs) {
    // Find a free slot for this job (starting from last possible slot)
    for (let j = Math.min(maxDeadline, job.deadline) - 1; j >= 0; j--) {
      if (slots[j] === null) {
        slots[j] = job;
        selectedJobs.push(job);
        totalProfit += job.profit;
        break;
      }
    }
  }

  return { selectedJobs, totalProfit };
}

module.exports = jobSequencing;
