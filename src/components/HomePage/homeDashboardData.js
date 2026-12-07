function dateOffset(date, offset) {
  const result = new Date(date);
  result.setDate(result.getDate() + offset);
  result.setHours(0, 0, 0, 0);
  return `${result.getFullYear()}-${String(result.getMonth() + 1).padStart(2, '0')}-${String(result.getDate()).padStart(2, '0')}`;
}

function timestampOffset(date, offset, hour) {
  const result = new Date(date);
  result.setDate(result.getDate() + offset);
  result.setHours(hour, 0, 0, 0);
  return result.toISOString();
}

function minutesAgo(date, minutes) {
  return new Date(date.getTime() - minutes * 60 * 1000).toISOString();
}

export const dashboardBlocks = [
  'stats',
  'recent',
  'tasks',
  'projects',
  'agenda',
  'activity',
];

export const projectSnapshots = [
  { progress: 68, tasks: 24, members: ['AS', 'MK', 'JV'] },
  { progress: 42, tasks: 18, members: ['MK', 'AL'] },
  { progress: 86, tasks: 31, members: ['JV', 'AS', 'AL'] },
];

export function createHomeDashboardData(now = new Date()) {
  return {
    tasks: [
      { id: 'task-sprint-review', title: 'Prepare sprint review', dueDate: dateOffset(now, 0), priority: 'high' },
      { id: 'task-dashboard-design', title: 'Review the new dashboard design', dueDate: dateOffset(now, 0), priority: 'medium' },
      { id: 'task-weekly-update', title: 'Share weekly project update', dueDate: dateOffset(now, 0), priority: 'low' },
      {
        id: 'task-accessibility-check',
        title: 'Check accessibility findings',
        dueDate: dateOffset(now, 0),
        priority: 'medium',
        completedAt: timestampOffset(now, 0, 9),
      },
      { id: 'task-onboarding-flow', title: 'Finalize onboarding flow', dueDate: dateOffset(now, -1), priority: 'high' },
      { id: 'task-release-checklist', title: 'Update release checklist', dueDate: dateOffset(now, 1), priority: 'medium' },
      {
        id: 'task-final-design',
        title: 'Approve final design',
        dueDate: dateOffset(now, -1),
        priority: 'high',
        completedAt: timestampOffset(now, -1, 15),
      },
      {
        id: 'task-sprint-metrics',
        title: 'Review sprint metrics',
        dueDate: dateOffset(now, -2),
        priority: 'low',
        completedAt: timestampOffset(now, -2, 12),
      },
      {
        id: 'task-client-recap',
        title: 'Send client recap',
        dueDate: dateOffset(now, -3),
        priority: 'medium',
        completedAt: timestampOffset(now, -3, 10),
      },
    ],
    recent: [
      { id: 'recent-onboarding', type: 'task', title: 'Finalize onboarding flow', openedAt: minutesAgo(now, 18) },
      { id: 'recent-product-brief', type: 'document', title: 'Product brief', openedAt: minutesAgo(now, 55) },
    ],
    events: [
      { id: 'event-standup', title: 'Team stand-up', date: dateOffset(now, 0), time: '10:30 AM', project: 'Product launch' },
      { id: 'event-design-review', title: 'Design review', date: dateOffset(now, 1), time: '1:00 PM', project: 'Mobile app' },
      { id: 'event-sprint-planning', title: 'Sprint planning', date: dateOffset(now, 3), time: '11:00 AM', project: 'Product launch' },
    ],
    activity: [
      { id: 'activity-1', initials: 'AS', person: 'Anna', action: 'completed', target: 'Design the onboarding flow', createdAt: minutesAgo(now, 12) },
      { id: 'activity-2', initials: 'IV', person: 'Ivan', action: 'commented on', target: 'Mobile app wireframes', createdAt: minutesAgo(now, 46) },
      { id: 'activity-3', initials: 'MK', person: 'Mila', action: 'created', target: 'Sprint planning notes', createdAt: minutesAgo(now, 130) },
    ],
  };
}
