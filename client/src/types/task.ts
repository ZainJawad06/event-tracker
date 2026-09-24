export type Hall = 'Hall A' | 'Hall B' | 'Hall C';

export type StatusReason = 'on_time' | 'delayed' | 'postponed' | 'swapped' | 'not_started';

export interface Task {
  _id: string;
  taskTitle: string;
  teamLead: string;
  teamName: string;
  hall: Hall;
  idealTime: string;
  presentedTime: string | null;
  statusReason: StatusReason;
  comment: string;
  updatedAt: string | Date | null;
}
