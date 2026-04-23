export interface ScheduleItem {
  time: string;
  event: string;
  icon: 'heart' | 'calendar' | 'camera';
}

export interface RSVPFormData {
  name: string;
  guests: string;
  message?: string;
}
