import { Task } from '@/interfaces/Task'

export type TaskPayload = Omit<Task, 'id'>

export enum TASK_PROPERTY_KEY {
  DUE_DATE = 'dueDate',
  DESCRIPTION = 'description',
  COMMENT = 'comment',
  LABELS = 'labels',
}

export type TaskPropertyValue = Date | null | string | string[]
