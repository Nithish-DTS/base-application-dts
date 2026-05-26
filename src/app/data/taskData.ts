export interface Task {
  task_id: string;
  task_name: string;
  assignee: string;
  project: string;
  status: string;
  priority: string;
  due_date: string;
}

export const taskData: Task[] = [
  { task_id: 'TASK-0001', task_name: 'Data Validation', assignee: 'Arun Pillai', project: 'Data Warehouse', status: 'Completed', priority: 'Low', due_date: '2025-04-04' },
  { task_id: 'TASK-0002', task_name: 'Push Notifications', assignee: 'Priya Sharma', project: 'Mobile App v2', status: 'In Progress', priority: 'High', due_date: '2025-05-14' },
  { task_id: 'TASK-0003', task_name: 'Performance Tuning', assignee: 'Priya Sharma', project: 'CRM Redesign', status: 'Completed', priority: 'Medium', due_date: '2025-06-03' },
  { task_id: 'TASK-0004', task_name: 'BI Reporting', assignee: 'Vikram Nair', project: 'Data Warehouse', status: 'Not Started', priority: 'Medium', due_date: '2025-05-10' },
  { task_id: 'TASK-0005', task_name: 'API Endpoints', assignee: 'Karthik Rao', project: 'CRM Redesign', status: 'Review', priority: 'High', due_date: '2025-09-24' },
  { task_id: 'TASK-0006', task_name: 'Security Review', assignee: 'Kavitha Iyer', project: 'Data Warehouse', status: 'In Progress', priority: 'Critical', due_date: '2025-06-25' },
  { task_id: 'TASK-0007', task_name: 'Documentation', assignee: 'Karthik Rao', project: 'Data Warehouse', status: 'Review', priority: 'High', due_date: '2025-08-24' },
  { task_id: 'TASK-0008', task_name: 'API Integration', assignee: 'Sneha Reddy', project: 'Mobile App v2', status: 'In Progress', priority: 'High', due_date: '2025-06-11' },
  { task_id: 'TASK-0009', task_name: 'Load Testing', assignee: 'Priya Sharma', project: 'API Gateway', status: 'Not Started', priority: 'Medium', due_date: '2025-05-09' },
  { task_id: 'TASK-0010', task_name: 'Push Notifications', assignee: 'Meera Gupta', project: 'Mobile App v2', status: 'In Progress', priority: 'Medium', due_date: '2025-02-27' },
  { task_id: 'TASK-0011', task_name: 'Go-Live Planning', assignee: 'Priya Sharma', project: 'ERP Migration', status: 'On Hold', priority: 'Medium', due_date: '2025-03-12' },
  { task_id: 'TASK-0012', task_name: 'Module Configuration', assignee: 'Divya Menon', project: 'ERP Migration', status: 'In Progress', priority: 'Critical', due_date: '2025-03-17' },
  { task_id: 'TASK-0013', task_name: 'KPI Definition', assignee: 'Arun Pillai', project: 'Analytics Dashboard', status: 'In Progress', priority: 'Critical', due_date: '2025-05-24' },
  { task_id: 'TASK-0014', task_name: 'User Testing', assignee: 'Arjun Kumar', project: 'CRM Redesign', status: 'In Progress', priority: 'Low', due_date: '2025-07-04' },
  { task_id: 'TASK-0015', task_name: 'Rate Limiting', assignee: 'Karthik Rao', project: 'API Gateway', status: 'In Progress', priority: 'High', due_date: '2025-04-12' },
  { task_id: 'TASK-0016', task_name: 'ETL Pipeline', assignee: 'Arjun Kumar', project: 'Data Warehouse', status: 'In Progress', priority: 'High', due_date: '2025-09-07' },
  { task_id: 'TASK-0017', task_name: 'Access Review', assignee: 'Arjun Kumar', project: 'Security Audit', status: 'In Progress', priority: 'High', due_date: '2025-09-28' },
  { task_id: 'TASK-0018', task_name: 'Version Control', assignee: 'Kavitha Iyer', project: 'API Gateway', status: 'Completed', priority: 'Low', due_date: '2025-03-11' },
  { task_id: 'TASK-0019', task_name: 'Documentation', assignee: 'Divya Menon', project: 'API Gateway', status: 'Review', priority: 'Medium', due_date: '2025-08-06' },
  { task_id: 'TASK-0020', task_name: 'Beta Testing', assignee: 'Arun Pillai', project: 'Mobile App v2', status: 'Review', priority: 'Low', due_date: '2025-05-17' },
];
